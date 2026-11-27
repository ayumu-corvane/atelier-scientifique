# Atelier Scientifique

A responsive French-language website for Atelier Scientifique, with a public landing page, member dashboard, and Supabase email/password authentication.

## Run locally
```bash
npm install
cp .env.example .env.local
npm run dev
```

## Enable authentication
1. Create a Supabase project at https://supabase.com/dashboard.
2. In Project Settings > API, copy the Project URL and anon/public key.
3. In Vercel, open this project's Settings > Environment Variables.
4. Add `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` for Preview and Production.
5. In Supabase Authentication > URL Configuration, add the deployed Vercel URL to the allowed redirect URLs.
6. Redeploy the project.

Passwords are handled by Supabase Auth; the app does not store passwords itself. Never put a Supabase service-role key in browser environment variables.

## Logo
The current mark is a temporary vector interpretation of the supplied AS identity. Replace it with the original high-resolution logo asset when it is added to `public/`.
