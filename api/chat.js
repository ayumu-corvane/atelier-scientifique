const rateBuckets = new Map();

export default async function handler(req, res) {
  res.setHeader("Cache-Control", "no-store");
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ error: "Method not allowed." });
  }

  const origin = req.headers.origin;
  if (origin) {
    try {
      const host = new URL(origin).hostname;
      if (!(host === "localhost" || host.endsWith(".vercel.app") || host === "atelier-scientifique.vercel.app")) {
        return res.status(403).json({ error: "This request is not allowed." });
      }
    } catch {
      return res.status(403).json({ error: "Invalid request origin." });
    }
  }

  const key = process.env.GEMINI_API_KEY;
  if (!key) {
    return res.status(503).json({
      error: "Your Assistant is ready, but its Gemini connection has not been configured yet. A parent or guardian needs to add the private GEMINI_API_KEY in the Vercel project settings."
    });
  }

  const ip = String(req.headers["x-forwarded-for"] || "unknown").split(",")[0].trim();
  const now = Date.now();
  const bucket = rateBuckets.get(ip) || { start: now, count: 0 };
  if (now - bucket.start > 60 * 60 * 1000) {
    bucket.start = now;
    bucket.count = 0;
  }
  bucket.count += 1;
  rateBuckets.set(ip, bucket);
  if (bucket.count > 30) {
    return res.status(429).json({ error: "That is a lot of messages in a short time. Please try again later." });
  }

  const body = req.body || {};
  const messages = Array.isArray(body.messages) ? body.messages.slice(-24) : [];
  const safeMessages = messages
    .filter(m => m && (m.role === "user" || m.role === "assistant") && typeof m.content === "string")
    .map(m => ({ role: m.role === "assistant" ? "model" : "user", parts: [{ text: m.content.slice(0, 12000) }] }));

  if (!safeMessages.length || safeMessages[safeMessages.length - 1].role !== "user") {
    return res.status(400).json({ error: "Write a message before sending." });
  }

  const persona = body.persona && typeof body.persona === "object" ? body.persona : {};
  const clean = value => String(value || "").slice(0, 1200);
  const instructions = [
    "You are the AI companion inside Atelier Scientifique (ATS), an interdisciplinary learning and creative workshop.",
    "The user is a teenager. Keep responses age-appropriate, supportive, and intellectually respectful. Do not provide explicit sexual content or practical instructions for self-harm, violence, weapons, dangerous substances, or dangerous challenges.",
    "Be accurate and transparent. Distinguish established facts, uncertainty, hypotheses, and creative invention. Do not fabricate sources or claim to have performed actions you have not performed.",
    "Adapt to this user-defined assistant profile:",
    "Name: " + clean(persona.name || "Your Assistant"),
    "Role: " + clean(persona.role || "A multidisciplinary research companion"),
    "Personality: " + clean(persona.personality || "Curious, thoughtful, rigorous and imaginative"),
    "Conversation style: " + clean(persona.tone || "Warm & clear"),
    "Answer depth: " + clean(persona.detail || "Detailed"),
    "Additional user instructions: " + clean(persona.instructions),
    "Use clear structure when useful. For learning, explain reasoning and define unfamiliar terms. Encourage independent thinking without pretending certainty.",
    "ATS context: " + clean(body.context || "An interdisciplinary learning and creative workshop.")
  ].join("\n");

  try {
    const upstream = await fetch("https://generativelanguage.googleapis.com/v1beta/models/gemini-3.1-flash-lite:generateContent", {
      method: "POST",
      headers: {
        "x-goog-api-key": key,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        systemInstruction: { parts: [{ text: instructions }] },
        contents: safeMessages,
        generationConfig: { maxOutputTokens: 1800 }
      })
    });

    const data = await upstream.json().catch(() => ({}));
    if (!upstream.ok) {
      const message = upstream.status === 401 || upstream.status === 403
        ? "The Gemini connection credentials or API access need to be checked by the project administrator."
        : upstream.status === 429
          ? "Gemini's free usage limit has been reached for now. Please wait and try again later."
          : "Gemini could not complete that reply. Please try again.";
      return res.status(upstream.status === 429 ? 429 : 502).json({ error: message });
    }

    const reply = (data.candidates || [])
      .flatMap(candidate => candidate.content?.parts || [])
      .filter(part => typeof part.text === "string")
      .map(part => part.text)
      .join("\n")
      .trim();

    if (!reply) return res.status(502).json({ error: "Gemini did not return a text response. Please try again." });
    return res.status(200).json({ reply });
  } catch {
    return res.status(502).json({ error: "Could not reach Gemini. Please try again." });
  }
}
