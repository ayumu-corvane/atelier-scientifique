import { useEffect, useState } from 'react';
import { createClient } from '@supabase/supabase-js';
import { Atom, BookOpen, FlaskConical, Orbit, Microscope, ArrowRight, Menu, X, LogIn, UserPlus, LogOut, LockKeyhole, Sparkles, ChevronRight } from 'lucide-react';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;
const supabase = supabaseUrl && supabaseAnonKey ? createClient(supabaseUrl, supabaseAnonKey) : null;

function BrandMark({ small = false }) {
  return <div className={`brand-mark ${small ? 'small' : ''}`} aria-label="Atelier Scientifique logo">
    <div className="brand-letters"><span>A</span><i>/</i><b>S</b></div>
    <div className="brand-name">ATELIER<br/>SCIENTIFIQUE</div>
    <span className="brand-orbit orbit-one"/><span className="brand-orbit orbit-two"/>
  </div>;
}

function AuthPanel({ mode, setMode, onClose, onAuthenticated }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState('');
  const isSignup = mode === 'signup';

  async function submit(e) {
    e.preventDefault();
    setMessage('');
    if (!supabase) {
      setMessage('La connexion sera activée dès que les clés Supabase seront ajoutées aux variables d’environnement Vercel.');
      return;
    }
    setBusy(true);
    const result = isSignup
      ? await supabase.auth.signUp({ email, password, options: { data: { full_name: name } } })
      : await supabase.auth.signInWithPassword({ email, password });
    setBusy(false);
    if (result.error) setMessage(result.error.message);
    else if (isSignup && !result.data.session) setMessage('Compte créé ! Vérifiez votre boîte mail pour confirmer votre adresse.');
    else { onAuthenticated(result.data.session?.user); onClose(); }
  }

  return <div className="modal-backdrop" onMouseDown={e => e.target === e.currentTarget && onClose()}>
    <section className="auth-card" role="dialog" aria-modal="true" aria-labelledby="auth-title">
      <button className="icon-button modal-close" onClick={onClose} aria-label="Fermer"><X size={19}/></button>
      <BrandMark small/>
      <p className="eyebrow centered">UN ESPACE POUR LES CURIEUX</p>
      <h2 id="auth-title">{isSignup ? 'Rejoindre l’atelier' : 'Ravi de vous revoir'}</h2>
      <p className="auth-sub">{isSignup ? 'Créez votre compte et commencez à explorer.' : 'Connectez-vous pour retrouver votre espace scientifique.'}</p>
      <form onSubmit={submit}>
        {isSignup && <label>Nom complet<input value={name} onChange={e=>setName(e.target.value)} placeholder="Votre nom" required /></label>}
        <label>Adresse e-mail<input type="email" value={email} onChange={e=>setEmail(e.target.value)} placeholder="vous@exemple.com" required /></label>
        <label>Mot de passe<input type="password" value={password} onChange={e=>setPassword(e.target.value)} placeholder="6 caractères minimum" minLength={6} required /></label>
        {message && <p className="form-message" role="status">{message}</p>}
        <button className="primary-button full" disabled={busy}>{busy ? 'Veuillez patienter…' : isSignup ? 'Créer mon compte' : 'Se connecter'} <ArrowRight size={17}/></button>
      </form>
      <p className="switch-auth">{isSignup ? 'Vous avez déjà un compte ?' : 'Pas encore de compte ?'} <button onClick={()=>{setMessage('');setMode(isSignup?'login':'signup')}}>{isSignup ? 'Se connecter' : 'Créer un compte'}</button></p>
      {!supabase && <p className="setup-note"><LockKeyhole size={14}/> Authentification sécurisée à configurer</p>}
    </section>
  </div>;
}

function Dashboard({ user, onLogout }) {
  return <main className="dashboard page-wrap">
    <div className="dashboard-top"><div><p className="eyebrow">VOTRE ESPACE</p><h1>Bienvenue à l’atelier{user?.user_metadata?.full_name ? `, ${user.user_metadata.full_name.split(' ')[0]}` : ''}.</h1><p className="muted">La curiosité est le début de toute découverte.</p></div><button className="outline-button" onClick={onLogout}><LogOut size={16}/> Déconnexion</button></div>
    <div className="dashboard-grid">
      <article className="dashboard-tile feature-tile"><div className="tile-icon"><Atom/></div><p className="eyebrow">COMMENCER ICI</p><h2>Votre carnet de découvertes</h2><p>Un espace pour suivre vos explorations, garder vos idées et faire grandir vos connaissances.</p><span className="coming-soon">Bientôt disponible</span></article>
      <article className="dashboard-tile"><div className="tile-icon burgundy"><BookOpen/></div><p className="eyebrow">BIBLIOTHÈQUE</p><h3>Ressources scientifiques</h3><p>Articles, fiches et lectures pour approfondir vos sujets favoris.</p><span className="coming-soon">En préparation</span></article>
      <article className="dashboard-tile"><div className="tile-icon blue"><FlaskConical/></div><p className="eyebrow">EXPÉRIMENTER</p><h3>Le laboratoire d’idées</h3><p>Des expériences et activités pour apprendre en pratiquant.</p><span className="coming-soon">En préparation</span></article>
    </div>
  </main>;
}

export default function App() {
  const [authMode, setAuthMode] = useState(null);
  const [user, setUser] = useState(null);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (!supabase) return;
    supabase.auth.getSession().then(({ data }) => setUser(data.session?.user ?? null));
    const { data: listener } = supabase.auth.onAuthStateChange((_event, session) => setUser(session?.user ?? null));
    return () => listener.subscription.unsubscribe();
  }, []);

  async function logout() { if (supabase) await supabase.auth.signOut(); setUser(null); }

  return <div className="site-shell">
    <header className="site-header">
      <a href="#home" className="identity" onClick={()=>setMenuOpen(false)}><BrandMark small/><span className="identity-caption">GROUPE SCOLAIRE AL ASSIMA</span></a>
      <button className="mobile-menu icon-button" onClick={()=>setMenuOpen(!menuOpen)} aria-label="Menu">{menuOpen?<X/>:<Menu/>}</button>
      <nav className={menuOpen?'nav open':'nav'}>
        <a href="#home" onClick={()=>setMenuOpen(false)}>Accueil</a><a href="#mission" onClick={()=>setMenuOpen(false)}>Notre démarche</a><a href="#explore" onClick={()=>setMenuOpen(false)}>Explorer</a>
        <button className="nav-login" onClick={()=>{setAuthMode(user?'login':'login');setMenuOpen(false)}}><LogIn size={16}/> Connexion</button>
        <button className="primary-button nav-join" onClick={()=>{setAuthMode('signup');setMenuOpen(false)}}>Rejoindre <ArrowRight size={16}/></button>
      </nav>
    </header>

    {user ? <Dashboard user={user} onLogout={logout}/> : <>
      <main id="home">
        <section className="hero page-wrap">
          <div className="hero-copy"><p className="eyebrow"><span className="eyebrow-dot"/> LA SCIENCE, AVEC CURIOSITÉ</p><h1>Comprendre le monde.<br/><em>Oser explorer.</em></h1><p className="hero-description">Un atelier où les questions deviennent des découvertes, où l’imagination rencontre la méthode, et où chaque esprit curieux trouve sa place.</p><div className="hero-actions"><button className="primary-button" onClick={()=>setAuthMode('signup')}>Entrer dans l’atelier <ArrowRight size={17}/></button><a className="text-link" href="#mission">Découvrir notre démarche <ChevronRight size={16}/></a></div><div className="hero-footnote"><span className="tiny-star">✳</span> OBSERVER · QUESTIONNER · EXPÉRIMENTER</div></div>
          <div className="hero-art" aria-label="Illustration scientifique"><div className="art-halo"/><div className="art-ring ring-a"/><div className="art-ring ring-b"/><div className="art-core"><Atom size={92} strokeWidth={1.05}/></div><div className="floating-card card-top"><Microscope size={20}/><span>Observer</span></div><div className="floating-card card-bottom"><FlaskConical size={20}/><span>Expérimenter</span></div><span className="art-caption">FIG. 01 — L’ESPRIT DE RECHERCHE</span><span className="art-number">A/S</span></div>
        </section>
        <section className="ticker"><div>SCIENCE <span>✳</span> CURIOSITÉ <span>✳</span> CRÉATIVITÉ <span>✳</span> DÉCOUVERTE <span>✳</span> SCIENCE <span>✳</span> CURIOSITÉ <span>✳</span> CRÉATIVITÉ <span>✳</span> DÉCOUVERTE <span>✳</span></div></section>
        <section id="mission" className="mission page-wrap"><div className="section-heading"><p className="eyebrow">01 — NOTRE DÉMARCHE</p><h2>La connaissance commence<br/>par une <em>bonne question.</em></h2></div><div className="mission-copy"><p>Atelier Scientifique est un espace dédié à l’éveil de la curiosité et au plaisir d’apprendre. Nous croyons qu’une idée mérite d’être explorée, qu’une question ouvre des portes et que la science appartient à toutes celles et ceux qui souhaitent comprendre.</p><p>Notre approche relie observation, réflexion et expérimentation — avec rigueur, créativité et esprit de partage.</p><button className="text-link" onClick={()=>setAuthMode('signup')}>Découvrir l’espace membre <ArrowRight size={16}/></button></div></section>
        <section id="explore" className="explore-section"><div className="page-wrap"><div className="explore-heading"><div><p className="eyebrow">02 — LES TERRITOIRES À EXPLORER</p><h2>Un monde de <em>possibilités.</em></h2></div><span className="explore-note">L’atelier est en construction.<br/>De nouvelles ressources arrivent.</span></div><div className="topic-grid"><article className="topic-card"><div className="topic-icon"><Orbit/></div><span className="topic-index">01 / UNIVERS</span><h3>Physique & astronomie</h3><p>Des lois fondamentales aux mystères du cosmos.</p></article><article className="topic-card"><div className="topic-icon burgundy"><FlaskConical/></div><span className="topic-index">02 / MATIÈRE</span><h3>Chimie & expériences</h3><p>Explorer la matière et ses transformations.</p></article><article className="topic-card"><div className="topic-icon blue"><Microscope/></div><span className="topic-index">03 / VIVANT</span><h3>Biologie & nature</h3><p>Comprendre le vivant dans toute sa diversité.</p></article></div></div></section>
        <section className="join-band page-wrap"><div><p className="eyebrow">VOTRE CURIOSITÉ A SA PLACE ICI</p><h2>La prochaine découverte<br/>pourrait être <em>la vôtre.</em></h2></div><button className="light-button" onClick={()=>setAuthMode('signup')}>Créer mon espace <ArrowRight size={17}/></button></section>
      </main>
      <footer className="footer page-wrap"><a href="#home" className="footer-brand"><BrandMark small/></a><span>ATELIER SCIENTIFIQUE · GROUPE SCOLAIRE AL ASSIMA</span><span>APPRENDRE SANS CESSE.</span></footer>
    </>}
    {authMode && <AuthPanel mode={authMode} setMode={setAuthMode} onClose={()=>setAuthMode(null)} onAuthenticated={setUser}/>}
  </div>;
}