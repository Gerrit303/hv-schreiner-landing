import { useState, useEffect, useRef } from 'react';
import {
  Building2, Shield, Users, Phone, Mail, MapPin, CheckCircle, Award,
  Star, Clock, Sparkles, ArrowRight, Quote, FileText,
  HardHat, Send, Printer, Calculator, Key, MessagesSquare
} from 'lucide-react';

function useInView(threshold = 0.15) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    if (!ref.current) return;
    const obs = new IntersectionObserver(([e]) => e.isIntersecting && setInView(true), { threshold });
    obs.observe(ref.current);
    return () => obs.disconnect();
  }, [threshold]);
  return [ref, inView];
}

function useCountUp(end, duration = 1800, start = false) {
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!start) return;
    let s, raf;
    const tick = (t) => {
      if (!s) s = t;
      const p = Math.min((t - s) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      setN(Math.floor(eased * end));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [end, duration, start]);
  return n;
}

function useMousePos() {
  const [pos, setPos] = useState({ x: 0.5, y: 0.5 });
  useEffect(() => {
    const h = (e) => setPos({ x: e.clientX / window.innerWidth, y: e.clientY / window.innerHeight });
    window.addEventListener('mousemove', h);
    return () => window.removeEventListener('mousemove', h);
  }, []);
  return pos;
}

function TiltCard({ children, className = '', style = {}, intensity = 10 }) {
  const ref = useRef(null);
  const onMove = (e) => {
    const el = ref.current; if (!el) return;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    el.style.transform = `perspective(1100px) rotateY(${x * intensity}deg) rotateX(${-y * intensity}deg) translateZ(20px)`;
    el.style.setProperty('--mx', `${(x + 0.5) * 100}%`);
    el.style.setProperty('--my', `${(y + 0.5) * 100}%`);
  };
  const onLeave = () => {
    if (ref.current) ref.current.style.transform = 'perspective(1100px) rotateY(0) rotateX(0) translateZ(0)';
  };
  return (
    <div ref={ref} className={className} style={{ ...style, transition: 'transform 0.25s cubic-bezier(0.22,1,0.36,1)', willChange: 'transform' }}
      onMouseMove={onMove} onMouseLeave={onLeave}>
      {children}
    </div>
  );
}

function Reveal({ children, delay = 0, className = '' }) {
  const [ref, inView] = useInView(0.15);
  return (
    <div ref={ref} className={className} style={{
      opacity: inView ? 1 : 0,
      transform: inView ? 'translateY(0)' : 'translateY(40px)',
      transition: `opacity 0.9s cubic-bezier(0.22,1,0.36,1) ${delay}ms, transform 0.9s cubic-bezier(0.22,1,0.36,1) ${delay}ms`,
    }}>
      {children}
    </div>
  );
}

function StatCard({ icon: Icon, end, suffix, label, color, delay }) {
  const [ref, inView] = useInView(0.4);
  const n = useCountUp(end, 1800, inView);
  return (
    <div ref={ref} className="stat-card" style={{
      opacity: inView ? 1 : 0, transform: inView ? 'translateY(0)' : 'translateY(30px)',
      transition: `opacity 0.7s ease ${delay}ms, transform 0.7s ease ${delay}ms`,
    }}>
      <div className="stat-icon" style={{ '--c': color }}>
        <Icon style={{ width: 26, height: 26, color }} />
      </div>
      <div className="display-font" style={{ fontSize: 44, fontWeight: 800, color: '#fff', letterSpacing: '-0.04em', lineHeight: 1 }}>
        {n}{suffix}
      </div>
      <div style={{ fontSize: 13, color: 'rgba(255,255,255,0.55)', fontWeight: 500, letterSpacing: '0.04em', marginTop: 8, textTransform: 'uppercase' }}>{label}</div>
    </div>
  );
}

export default function App() {
  const [navScrolled, setNavScrolled] = useState(false);
  const mouse = useMousePos();

  useEffect(() => {
    const h = () => { setNavScrolled(window.scrollY > 50); };
    window.addEventListener('scroll', h, { passive: true });
    return () => window.removeEventListener('scroll', h);
  }, []);

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,500;9..144,600;9..144,700;9..144,800&family=Inter:wght@300;400;500;600;700&display=swap');

        :root {
          --navy: #0a1f44; --navy-2: #0f2954;
          --blue: #1e4ed8; --blue-2: #3b6df0;
          --orange: #f97316; --orange-2: #fb923c;
          --amber: #fbbf24;
          --bg: #f5f7fc; --surface: #ffffff;
        }

        * { box-sizing: border-box; }
        html, body, #root { margin: 0; padding: 0; }
        body { font-family: 'Inter', system-ui, sans-serif; background: var(--bg); color: #0a1f44; -webkit-font-smoothing: antialiased; }
        .display-font { font-family: 'Fraunces', Georgia, serif; }

        @keyframes float       { 0%,100%{transform:translateY(0) rotate(0)} 50%{transform:translateY(-18px) rotate(2deg)} }
        @keyframes float-slow  { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-10px)} }
        @keyframes pulse-ring  { 0%{transform:scale(1);opacity:0.6} 100%{transform:scale(2.4);opacity:0} }
        @keyframes orb-glow    { 0%,100%{box-shadow:0 0 60px rgba(249,115,22,0.5),0 0 120px rgba(249,115,22,0.25)} 50%{box-shadow:0 0 80px rgba(249,115,22,0.7),0 0 160px rgba(249,115,22,0.35)} }
        @keyframes blob        { 0%,100%{transform:translate(0,0) scale(1)} 33%{transform:translate(40px,-30px) scale(1.1)} 66%{transform:translate(-30px,40px) scale(0.95)} }
        @keyframes gradient-x  { 0%,100%{background-position:0% 50%} 50%{background-position:100% 50%} }

        .nav { position: fixed; top: 0; left: 0; right: 0; z-index: 100; padding: 20px 0; transition: all 0.4s cubic-bezier(0.22,1,0.36,1); background: rgba(255,255,255,0); backdrop-filter: blur(0px); }
        .nav.scrolled { padding: 12px 0; background: rgba(255,255,255,0.85); backdrop-filter: blur(20px) saturate(180%); -webkit-backdrop-filter: blur(20px) saturate(180%); border-bottom: 1px solid rgba(10,31,68,0.08); box-shadow: 0 2px 24px rgba(10,31,68,0.06); }
        .nav-link { color: rgba(255,255,255,0.85); transition: color 0.2s ease; text-decoration: none; }
        .nav.scrolled .nav-link { color: rgba(10,31,68,0.7); }
        .nav-link:hover { color: var(--orange); }
        .nav.scrolled .nav-link:hover { color: var(--blue); }
        .nav-logo-text-light { color: #fff; }
        .nav.scrolled .nav-logo-text-light { color: var(--navy); }
        .nav-logo-sub-light { color: rgba(255,255,255,0.7); }
        .nav.scrolled .nav-logo-sub-light { color: var(--orange); }

        .hero { position: relative; min-height: 100vh; overflow: hidden; background: radial-gradient(ellipse at top right, #1e4ed8 0%, #0a1f44 45%, #050d22 100%); color: #fff; }
        .hero-blob { position: absolute; border-radius: 50%; filter: blur(80px); mix-blend-mode: screen; pointer-events: none; animation: blob 22s ease-in-out infinite; }
        .hero-grid { position: absolute; inset: 0; background-image: linear-gradient(rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.04) 1px, transparent 1px); background-size: 80px 80px; mask-image: radial-gradient(ellipse at center, black 30%, transparent 75%); -webkit-mask-image: radial-gradient(ellipse at center, black 30%, transparent 75%); }
        .hero-noise { position: absolute; inset: 0; opacity: 0.04; pointer-events: none; background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='200'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E"); }

        .logo-3d-wrap { position: relative; width: 100%; max-width: 460px; margin: 0 auto; animation: float 7s ease-in-out infinite; filter: drop-shadow(0 50px 80px rgba(0,0,0,0.5)) drop-shadow(0 20px 40px rgba(30,78,216,0.3)); }
        .logo-3d-glow { position: absolute; inset: -20% -10%; pointer-events: none; background: radial-gradient(circle, rgba(249,115,22,0.4) 0%, rgba(249,115,22,0) 60%); filter: blur(30px); animation: orb-glow 4s ease-in-out infinite; }

        .badge-glass { background: rgba(255,255,255,0.08); border: 1px solid rgba(255,255,255,0.18); backdrop-filter: blur(20px) saturate(180%); -webkit-backdrop-filter: blur(20px) saturate(180%); box-shadow: 0 20px 50px rgba(0,0,0,0.4), inset 0 1px 0 rgba(255,255,255,0.2); }
        .gold-line { display: inline-block; width: 56px; height: 3px; background: linear-gradient(90deg, var(--orange), var(--amber)); border-radius: 2px; }

        .btn-primary { position: relative; padding: 16px 36px; border-radius: 14px; font-weight: 600; font-size: 15px; color: #fff; text-decoration: none; display: inline-flex; align-items: center; gap: 10px; background: linear-gradient(135deg, var(--orange) 0%, var(--orange-2) 100%); box-shadow: 0 10px 30px rgba(249,115,22,0.45), inset 0 1px 0 rgba(255,255,255,0.3); transition: all 0.3s cubic-bezier(0.22,1,0.36,1); overflow: hidden; cursor: pointer; border: none; }
        .btn-primary::before { content: ''; position: absolute; inset: 0; background: linear-gradient(135deg, #fff 0%, rgba(255,255,255,0) 50%); opacity: 0; transition: opacity 0.3s ease; }
        .btn-primary:hover { transform: translateY(-3px); box-shadow: 0 20px 50px rgba(249,115,22,0.6), inset 0 1px 0 rgba(255,255,255,0.4); }
        .btn-primary:hover::before { opacity: 0.15; }
        .btn-glass { padding: 16px 36px; border-radius: 14px; font-weight: 600; font-size: 15px; color: #fff; text-decoration: none; display: inline-flex; align-items: center; gap: 10px; background: rgba(255,255,255,0.08); border: 1px solid rgba(255,255,255,0.2); backdrop-filter: blur(10px); transition: all 0.3s ease; cursor: pointer; }
        .btn-glass:hover { background: rgba(255,255,255,0.15); transform: translateY(-3px); border-color: rgba(255,255,255,0.35); }
        .btn-nav { padding: 11px 24px; border-radius: 10px; font-weight: 600; font-size: 14px; background: linear-gradient(135deg, var(--orange), var(--orange-2)); color: #fff; text-decoration: none; box-shadow: 0 6px 18px rgba(249,115,22,0.4); transition: all 0.3s ease; display: inline-flex; align-items: center; gap: 8px; }
        .btn-nav:hover { transform: translateY(-2px); box-shadow: 0 10px 28px rgba(249,115,22,0.55); }

        .stats { background: linear-gradient(180deg, #0a1f44 0%, #0f2954 100%); padding: 80px 0; position: relative; overflow: hidden; }
        .stat-card { background: rgba(255,255,255,0.05); border: 1px solid rgba(255,255,255,0.1); border-radius: 24px; padding: 36px 28px; text-align: center; backdrop-filter: blur(10px); box-shadow: 0 20px 50px rgba(0,0,0,0.2), inset 0 1px 0 rgba(255,255,255,0.06); transition: transform 0.4s ease, box-shadow 0.4s ease; }
        .stat-card:hover { transform: translateY(-6px); box-shadow: 0 30px 60px rgba(0,0,0,0.3), inset 0 1px 0 rgba(255,255,255,0.1); }
        .stat-icon { width: 60px; height: 60px; margin: 0 auto 18px; background: linear-gradient(135deg, var(--c) 0%, transparent 100%); border: 1px solid rgba(255,255,255,0.15); border-radius: 18px; display: flex; align-items: center; justify-content: center; box-shadow: 0 10px 30px rgba(0,0,0,0.3), inset 0 1px 0 rgba(255,255,255,0.15); transform: perspective(300px) rotateX(15deg); }

        .service-card { position: relative; background: #fff; border-radius: 28px; padding: 44px 36px; border: 1px solid rgba(10,31,68,0.06); box-shadow: 0 4px 20px rgba(10,31,68,0.04), 0 30px 60px rgba(10,31,68,0.06); overflow: hidden; transform-style: preserve-3d; }
        .service-card::before { content: ''; position: absolute; inset: 0; pointer-events: none; background: radial-gradient(circle at var(--mx,50%) var(--my,50%), rgba(249,115,22,0.08) 0%, transparent 35%); opacity: 0; transition: opacity 0.3s ease; }
        .service-card:hover::before { opacity: 1; }
        .service-icon { position: relative; width: 76px; height: 76px; margin-bottom: 28px; background: linear-gradient(135deg, var(--svc-1), var(--svc-2)); border-radius: 22px; display: flex; align-items: center; justify-content: center; box-shadow: 0 16px 40px var(--svc-shadow), inset 0 2px 0 rgba(255,255,255,0.4), inset 0 -2px 0 rgba(0,0,0,0.1); transform: perspective(400px) rotateX(15deg) rotateY(-8deg); }
        .service-icon::after { content: ''; position: absolute; top: 12%; left: 18%; width: 40%; height: 30%; background: radial-gradient(ellipse, rgba(255,255,255,0.45), transparent); border-radius: 50%; filter: blur(2px); }

        .process-step { position: relative; padding: 36px 28px; border-radius: 24px; background: linear-gradient(180deg, #fff 0%, rgba(245,247,252,0.5) 100%); border: 1px solid rgba(10,31,68,0.06); box-shadow: 0 12px 40px rgba(10,31,68,0.04); transition: transform 0.4s ease, box-shadow 0.4s ease; }
        .process-step:hover { transform: translateY(-8px); box-shadow: 0 30px 60px rgba(10,31,68,0.1); }
        .step-number { position: absolute; top: -22px; left: 28px; width: 50px; height: 50px; border-radius: 16px; background: linear-gradient(135deg, var(--blue), var(--navy)); color: #fff; font-family: 'Fraunces',serif; font-weight: 700; font-size: 22px; display: flex; align-items: center; justify-content: center; box-shadow: 0 12px 28px rgba(30,78,216,0.4), inset 0 1px 0 rgba(255,255,255,0.3); transform: perspective(300px) rotateX(-12deg); }

        .ceo-card { position: relative; background: linear-gradient(135deg, #fff 0%, #f5f7fc 100%); border-radius: 32px; padding: 48px; border: 1px solid rgba(10,31,68,0.06); box-shadow: 0 30px 80px rgba(10,31,68,0.08); overflow: hidden; }
        .ceo-portrait { width: 200px; height: 200px; border-radius: 50%; background: linear-gradient(135deg, var(--navy), var(--blue)); display: flex; align-items: center; justify-content: center; color: #fff; font-family: 'Fraunces',serif; font-size: 84px; font-weight: 700; box-shadow: 0 30px 60px rgba(10,31,68,0.3), inset 0 4px 0 rgba(255,255,255,0.2), inset 0 -4px 0 rgba(0,0,0,0.15); position: relative; flex-shrink: 0; }
        .ceo-portrait::after { content: ''; position: absolute; top: 12%; left: 18%; width: 40%; height: 25%; background: radial-gradient(ellipse, rgba(255,255,255,0.4), transparent); border-radius: 50%; filter: blur(4px); }

        .contact-section { background: radial-gradient(ellipse at top right, #1e4ed8 0%, #0a1f44 50%, #050d22 100%); color: #fff; position: relative; overflow: hidden; }
        .contact-card { background: rgba(255,255,255,0.06); border: 1px solid rgba(255,255,255,0.12); border-radius: 28px; padding: 36px 28px; backdrop-filter: blur(20px); transition: all 0.4s ease; }
        .contact-card:hover { background: rgba(255,255,255,0.1); transform: translateY(-8px); border-color: rgba(255,255,255,0.25); }

        .orb { position: relative; width: 88px; height: 88px; margin: 0 auto 24px; border-radius: 50%; background: radial-gradient(circle at 30% 30%, var(--c), color-mix(in srgb, var(--c) 60%, #000) 50%, color-mix(in srgb, var(--c) 30%, #000) 100%); display: flex; align-items: center; justify-content: center; box-shadow: 0 0 40px var(--c)55, 0 0 80px var(--c)33, inset 0 4px 8px rgba(255,255,255,0.3), inset 0 -8px 12px rgba(0,0,0,0.3); }
        .orb::after { content: ''; position: absolute; top: 14%; left: 22%; width: 36%; height: 28%; background: radial-gradient(ellipse, rgba(255,255,255,0.7), transparent); border-radius: 50%; filter: blur(3px); }
        .orb-pulse { position: absolute; inset: 0; border-radius: 50%; border: 2px solid var(--c); animation: pulse-ring 2.5s ease-out infinite; }

        .form-input { width: 100%; padding: 16px 20px; border-radius: 14px; background: rgba(255,255,255,0.06); border: 1px solid rgba(255,255,255,0.15); color: #fff; font-size: 15px; font-family: inherit; transition: all 0.3s ease; outline: none; }
        .form-input::placeholder { color: rgba(255,255,255,0.4); }
        .form-input:focus { background: rgba(255,255,255,0.1); border-color: var(--orange); box-shadow: 0 0 0 3px rgba(249,115,22,0.15); }

        @media (max-width: 768px) {
          .hero-content { text-align: center; }
          .hero-grid-2 { grid-template-columns: 1fr; gap: 48px; }
          .nav-links-desktop { display: none !important; }
        }
        @media (prefers-reduced-motion: reduce) {
          *, *::before, *::after { animation-duration: 0.01ms !important; transition-duration: 0.01ms !important; }
        }

        .container { max-width: 1280px; margin: 0 auto; padding: 0 24px; }
        .grid-3 { display: grid; grid-template-columns: repeat(3, 1fr); gap: 32px; }
        .grid-4 { display: grid; grid-template-columns: repeat(4, 1fr); gap: 24px; }
        .grid-2 { display: grid; grid-template-columns: 1fr 1fr; gap: 64px; align-items: center; }
        @media (max-width: 900px) { .grid-3, .grid-4 { grid-template-columns: 1fr 1fr; } .grid-2 { grid-template-columns: 1fr; gap: 40px; } }
        @media (max-width: 600px) { .grid-3, .grid-4 { grid-template-columns: 1fr; } }
      `}</style>

      <nav className={`nav ${navScrolled ? 'scrolled' : ''}`}>
        <div className="container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <a href="#" style={{ display: 'flex', alignItems: 'center', gap: 14, textDecoration: 'none' }}>
            <img src="/logo.svg" alt="Hausverwaltungen Schreiner" style={{ width: 48, height: 48, objectFit: 'contain', filter: 'drop-shadow(0 4px 12px rgba(0,0,0,0.2))' }} />
            <div>
              <div className="display-font nav-logo-text-light" style={{ fontWeight: 700, fontSize: 17, letterSpacing: '-0.02em', lineHeight: 1.1 }}>Hausverwaltungen Schreiner</div>
              <div className="nav-logo-sub-light" style={{ fontSize: 10, fontWeight: 600, letterSpacing: '0.18em', textTransform: 'uppercase', marginTop: 2 }}>Bergneustadt</div>
            </div>
          </a>
          <div style={{ display: 'flex', alignItems: 'center', gap: 32 }}>
            <div className="nav-links-desktop" style={{ display: 'flex', gap: 28, fontSize: 14, fontWeight: 500 }}>
              <a href="#leistungen" className="nav-link">Leistungen</a>
              <a href="#prozess" className="nav-link">So arbeiten wir</a>
              <a href="#ueber" className="nav-link">Über uns</a>
              <a href="#kontakt" className="nav-link">Kontakt</a>
            </div>
            <a href="tel:022619490000" className="btn-nav">
              <Phone style={{ width: 14, height: 14 }} /><span>02261-949000</span>
            </a>
          </div>
        </div>
      </nav>

      <section className="hero">
        <div className="hero-grid" />
        <div className="hero-noise" />
        <div className="hero-blob" style={{ width: 600, height: 600, top: '-15%', right: '-10%', background: 'radial-gradient(circle, rgba(30,78,216,0.6), transparent 60%)' }} />
        <div className="hero-blob" style={{ width: 500, height: 500, bottom: '-15%', left: '-10%', background: 'radial-gradient(circle, rgba(249,115,22,0.4), transparent 60%)', animationDelay: '-7s' }} />
        <div className="hero-blob" style={{ width: 400, height: 400, top: '40%', left: '50%', background: 'radial-gradient(circle, rgba(251,191,36,0.25), transparent 60%)', animationDelay: '-14s' }} />
        <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none', background: `radial-gradient(circle 600px at ${mouse.x * 100}% ${mouse.y * 100}%, rgba(249,115,22,0.08), transparent 60%)`, transition: 'background 0.3s ease' }} />

        <div className="container" style={{ position: 'relative', zIndex: 10, paddingTop: 140, paddingBottom: 80 }}>
          <div className="grid-2 hero-grid-2">
            <div className="hero-content">
              <Reveal>
                <div className="badge-glass" style={{ display: 'inline-flex', alignItems: 'center', gap: 10, padding: '10px 18px', borderRadius: 100, marginBottom: 28 }}>
                  <span style={{ width: 8, height: 8, borderRadius: '50%', background: '#10b981', boxShadow: '0 0 10px #10b981', animation: 'float-slow 2s ease-in-out infinite' }} />
                  <span style={{ fontSize: 12, fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.85)' }}>Hausverwaltung Bergneustadt</span>
                </div>
              </Reveal>
              <Reveal delay={120}>
                <h1 className="display-font" style={{ fontSize: 'clamp(2.5rem, 6vw, 4.5rem)', fontWeight: 700, lineHeight: 1.05, letterSpacing: '-0.03em', margin: '0 0 28px 0' }}>
                  Ihre Immobilie<br />
                  <span style={{ background: 'linear-gradient(135deg, #fb923c 0%, #fbbf24 50%, #fb923c 100%)', backgroundSize: '200% 100%', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', animation: 'gradient-x 6s ease infinite' }}>in besten Händen.</span>
                </h1>
              </Reveal>
              <Reveal delay={240}>
                <p style={{ fontSize: 19, lineHeight: 1.7, color: 'rgba(255,255,255,0.78)', maxWidth: 560, margin: '0 0 40px 0', fontWeight: 300 }}>
                  Professionelle WEG-, Miet- und Sondereigentums­verwaltung — persönlich, transparent und mit lokalem Know-how aus Bergneustadt und dem Oberbergischen Kreis.
                </p>
              </Reveal>
              <Reveal delay={360}>
                <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap' }}>
                  <a href="#kontakt" className="btn-primary">Jetzt Beratung anfragen<ArrowRight style={{ width: 18, height: 18 }} /></a>
                  <a href="#leistungen" className="btn-glass">Leistungen entdecken</a>
                </div>
              </Reveal>
              <Reveal delay={480}>
                <div style={{ display: 'flex', gap: 32, marginTop: 56, flexWrap: 'wrap' }}>
                  {[{ icon: Award, label: 'Geprüfte Qualität' }, { icon: Shield, label: 'Versichert & Zertifiziert' }, { icon: MapPin, label: 'Regional verwurzelt' }].map(({ icon: Ic, label }, i) => (
                    <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 10, color: 'rgba(255,255,255,0.7)' }}>
                      <Ic style={{ width: 16, height: 16, color: 'var(--orange-2)' }} />
                      <span style={{ fontSize: 13, fontWeight: 500 }}>{label}</span>
                    </div>
                  ))}
                </div>
              </Reveal>
            </div>

            <Reveal delay={300}>
              <div style={{ position: 'relative', display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: 500 }}>
                <div className="logo-3d-glow" />
                <div className="logo-3d-wrap">
                  <img src="/logo.svg" alt="Schreiner Hausverwaltung Logo" style={{ width: '100%', height: 'auto', display: 'block', transform: `perspective(1200px) rotateY(${(mouse.x - 0.5) * 12}deg) rotateX(${(mouse.y - 0.5) * -8}deg)`, transition: 'transform 0.4s cubic-bezier(0.22,1,0.36,1)' }} />
                </div>
                <div className="badge-glass" style={{ position: 'absolute', top: '8%', right: '0%', padding: '14px 20px', borderRadius: 16, animation: 'float 6s ease-in-out infinite', animationDelay: '-2s' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    <Sparkles style={{ width: 18, height: 18, color: 'var(--amber)' }} />
                    <div>
                      <div style={{ fontSize: 11, opacity: 0.7, letterSpacing: '0.06em', textTransform: 'uppercase' }}>Inhaber-geführt</div>
                      <div style={{ fontSize: 14, fontWeight: 700 }}>Gerrit Schreiner</div>
                    </div>
                  </div>
                </div>
                <div className="badge-glass" style={{ position: 'absolute', bottom: '12%', left: '-5%', padding: '14px 20px', borderRadius: 16, animation: 'float 7s ease-in-out infinite', animationDelay: '-4s' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    <Star style={{ width: 18, height: 18, color: 'var(--amber)', fill: 'var(--amber)' }} />
                    <div>
                      <div style={{ fontSize: 22, fontWeight: 800, fontFamily: "'Fraunces',serif", letterSpacing: '-0.03em' }}>5.0</div>
                      <div style={{ fontSize: 10, opacity: 0.6, letterSpacing: '0.08em', textTransform: 'uppercase' }}>Eigentümer-Bewertung</div>
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>

        <div style={{ position: 'absolute', bottom: 32, left: '50%', transform: 'translateX(-50%)', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8, color: 'rgba(255,255,255,0.5)', fontSize: 11, letterSpacing: '0.15em', textTransform: 'uppercase', animation: 'float-slow 2.5s ease-in-out infinite' }}>
          Scrollen
          <div style={{ width: 1, height: 32, background: 'linear-gradient(180deg, rgba(255,255,255,0.5), transparent)' }} />
        </div>
      </section>

      <section className="stats">
        <div className="container">
          <Reveal>
            <div style={{ textAlign: 'center', marginBottom: 56 }}>
              <span className="gold-line" />
              <h2 className="display-font" style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: 700, color: '#fff', marginTop: 16, letterSpacing: '-0.02em' }}>Vertrauen in Zahlen</h2>
            </div>
          </Reveal>
          <div className="grid-4">
            <StatCard icon={Clock}      end={15}  suffix="+"  label="Jahre Erfahrung"        color="#fb923c" delay={0} />
            <StatCard icon={Building2}  end={200} suffix="+"  label="Verwaltete Einheiten"   color="#3b6df0" delay={120} />
            <StatCard icon={Users}      end={500} suffix="+"  label="Zufriedene Eigentümer"  color="#10b981" delay={240} />
            <StatCard icon={Star}       end={98}  suffix="%"  label="Kundenzufriedenheit"    color="#fbbf24" delay={360} />
          </div>
        </div>
      </section>

      <section id="leistungen" style={{ padding: '120px 0', background: '#fff', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', width: 500, height: 500, top: -150, right: -150, borderRadius: '50%', background: 'radial-gradient(circle, rgba(30,78,216,0.07) 0%, transparent 70%)', filter: 'blur(60px)' }} />
        <div style={{ position: 'absolute', width: 400, height: 400, bottom: -100, left: -100, borderRadius: '50%', background: 'radial-gradient(circle, rgba(249,115,22,0.06) 0%, transparent 70%)', filter: 'blur(60px)' }} />
        <div className="container" style={{ position: 'relative' }}>
          <Reveal>
            <div style={{ textAlign: 'center', marginBottom: 80 }}>
              <span className="gold-line" />
              <h2 className="display-font" style={{ fontSize: 'clamp(2.2rem, 4.5vw, 3.4rem)', fontWeight: 700, color: 'var(--navy)', marginTop: 16, letterSpacing: '-0.025em' }}>Unsere Leistungen</h2>
              <p style={{ fontSize: 19, color: '#64748b', marginTop: 16, maxWidth: 560, margin: '16px auto 0', lineHeight: 1.7 }}>Drei Säulen — eine Verwaltung. Vollumfänglich, transparent, ohne versteckte Kosten.</p>
            </div>
          </Reveal>
          <div className="grid-3">
            {[
              { icon: Building2, title: 'WEG-Verwaltung', desc: 'Wohnungseigentümer­gemeinschaften kompetent geführt — von der Versammlung bis zur Jahresabrechnung.', color1: '#1e4ed8', color2: '#3b6df0', shadow: 'rgba(30,78,216,0.4)', items: ['Eigentümerversammlungen vorbereiten & leiten', 'Wirtschaftspläne und Jahresabrechnungen', 'Verwaltung der Instandhaltungsrücklage', 'Beschluss-Sammlung & Umsetzung'] },
              { icon: Key, title: 'Mietverwaltung', desc: 'Persönliche Betreuung für Vermieter — wir kümmern uns um alles, Sie haben die Ruhe.', color1: '#f97316', color2: '#fb923c', shadow: 'rgba(249,115,22,0.4)', items: ['Mieterkommunikation & Korrespondenz', 'Mietinkasso & Nebenkostenabrechnung', 'Wohnungsabnahme & -übergabe', 'Vermarktung freier Einheiten'] },
              { icon: HardHat, title: 'Technische Verwaltung', desc: 'Werterhaltung und Modernisierung — wir kennen die Handwerker, Sie sehen das Ergebnis.', color1: '#0a1f44', color2: '#1e4ed8', shadow: 'rgba(10,31,68,0.35)', items: ['Reparatur- & Wartungs­koordination', 'Überwachung gesetzlicher Prüffristen', 'Modernisierungs- & Sanierungs­begleitung', 'Notdienst-Organisation 24/7'] },
            ].map((s, i) => (
              <Reveal key={i} delay={i * 150}>
                <TiltCard className="service-card" style={{ '--svc-1': s.color1, '--svc-2': s.color2, '--svc-shadow': s.shadow }}>
                  <div className="service-icon"><s.icon style={{ width: 36, height: 36, color: '#fff' }} /></div>
                  <h3 className="display-font" style={{ fontSize: 26, fontWeight: 700, color: 'var(--navy)', margin: '0 0 14px 0', letterSpacing: '-0.02em' }}>{s.title}</h3>
                  <p style={{ fontSize: 15, color: '#64748b', lineHeight: 1.7, marginBottom: 24 }}>{s.desc}</p>
                  <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 12 }}>
                    {s.items.map((it, j) => (
                      <li key={j} style={{ display: 'flex', alignItems: 'flex-start', gap: 10, fontSize: 14, color: 'var(--navy)' }}>
                        <CheckCircle style={{ width: 18, height: 18, color: s.color1, flexShrink: 0, marginTop: 1 }} />
                        <span>{it}</span>
                      </li>
                    ))}
                  </ul>
                </TiltCard>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section id="prozess" style={{ padding: '120px 0', background: 'linear-gradient(180deg, #f5f7fc 0%, #fff 100%)' }}>
        <div className="container">
          <Reveal>
            <div style={{ textAlign: 'center', marginBottom: 80 }}>
              <span className="gold-line" />
              <h2 className="display-font" style={{ fontSize: 'clamp(2.2rem, 4.5vw, 3.4rem)', fontWeight: 700, color: 'var(--navy)', marginTop: 16, letterSpacing: '-0.025em' }}>So arbeiten wir</h2>
              <p style={{ fontSize: 19, color: '#64748b', marginTop: 16, maxWidth: 560, margin: '16px auto 0', lineHeight: 1.7 }}>Vier Schritte vom Erstkontakt zur entspannten Zusammenarbeit.</p>
            </div>
          </Reveal>
          <div className="grid-4">
            {[
              { n: '01', icon: MessagesSquare, title: 'Erstgespräch', desc: 'Kostenfreies Kennenlernen — telefonisch oder bei Ihnen vor Ort.' },
              { n: '02', icon: FileText, title: 'Analyse', desc: 'Wir prüfen Ihre Unterlagen und erstellen ein individuelles Angebot.' },
              { n: '03', icon: Calculator, title: 'Übergabe', desc: 'Wir übernehmen reibungslos — Sie bekommen alle Zugänge transparent.' },
              { n: '04', icon: Sparkles, title: 'Verwaltung', desc: 'Sie lehnen sich zurück — wir kümmern uns um den Rest.' },
            ].map((p, i) => (
              <Reveal key={i} delay={i * 120}>
                <div className="process-step">
                  <div className="step-number">{p.n}</div>
                  <p.icon style={{ width: 28, height: 28, color: 'var(--blue)', marginTop: 16, marginBottom: 16 }} />
                  <h3 className="display-font" style={{ fontSize: 20, fontWeight: 700, color: 'var(--navy)', marginBottom: 10, letterSpacing: '-0.01em' }}>{p.title}</h3>
                  <p style={{ fontSize: 14, color: '#64748b', lineHeight: 1.65, margin: 0 }}>{p.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section id="ueber" style={{ padding: '120px 0', background: '#fff' }}>
        <div className="container">
          <Reveal>
            <div className="ceo-card">
              <div style={{ position: 'absolute', width: 300, height: 300, top: -100, right: -100, borderRadius: '50%', background: 'radial-gradient(circle, rgba(249,115,22,0.1) 0%, transparent 70%)', filter: 'blur(40px)' }} />
              <div className="grid-2" style={{ gap: 56 }}>
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 24 }}>
                  <div className="ceo-portrait">GS</div>
                  <div style={{ textAlign: 'center' }}>
                    <div className="display-font" style={{ fontSize: 26, fontWeight: 700, color: 'var(--navy)', letterSpacing: '-0.02em' }}>Gerrit Schreiner</div>
                    <div style={{ fontSize: 13, color: 'var(--orange)', fontWeight: 600, letterSpacing: '0.12em', textTransform: 'uppercase', marginTop: 4 }}>Geschäftsführer & Inhaber</div>
                  </div>
                </div>
                <div>
                  <span className="gold-line" />
                  <h2 className="display-font" style={{ fontSize: 'clamp(1.8rem, 3.5vw, 2.6rem)', fontWeight: 700, color: 'var(--navy)', marginTop: 16, letterSpacing: '-0.025em', lineHeight: 1.15 }}>
                    Persönlich. Verlässlich.<br />Aus Bergneustadt.
                  </h2>
                  <p style={{ fontSize: 16, color: '#64748b', lineHeight: 1.8, marginTop: 20 }}>
                    Hausverwaltung ist Vertrauenssache — und Vertrauen entsteht durch persönlichen Kontakt. Bei der Hausverwaltungen Schreiner UG haben Sie einen festen Ansprechpartner: mich. Keine Hotline, keine wechselnden Sachbearbeiter. Mit lokalem Know-how aus dem Oberbergischen und einem belastbaren Handwerker-Netzwerk vor Ort kümmere ich mich gemeinsam mit meinem Team um Ihre Immobilie — so, als wäre sie meine eigene.
                  </p>
                  <div style={{ display: 'flex', gap: 16, marginTop: 28, flexWrap: 'wrap' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '10px 18px', background: '#f5f7fc', borderRadius: 100, border: '1px solid rgba(10,31,68,0.06)' }}>
                      <Quote style={{ width: 14, height: 14, color: 'var(--orange)' }} />
                      <span style={{ fontSize: 13, fontStyle: 'italic', color: 'var(--navy)' }}>„Ihre Immobilie. Mein Anspruch."</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section id="kontakt" className="contact-section" style={{ padding: '120px 0' }}>
        <div className="hero-grid" />
        <div className="hero-blob" style={{ width: 500, height: 500, top: '-15%', right: '-15%', background: 'radial-gradient(circle, rgba(249,115,22,0.4), transparent 60%)' }} />
        <div className="hero-blob" style={{ width: 400, height: 400, bottom: '-15%', left: '-10%', background: 'radial-gradient(circle, rgba(30,78,216,0.5), transparent 60%)', animationDelay: '-7s' }} />
        <div className="container" style={{ position: 'relative', zIndex: 10 }}>
          <Reveal>
            <div style={{ textAlign: 'center', marginBottom: 64 }}>
              <span className="gold-line" />
              <h2 className="display-font" style={{ fontSize: 'clamp(2.2rem, 5vw, 3.6rem)', fontWeight: 700, color: '#fff', marginTop: 16, letterSpacing: '-0.025em' }}>Lassen Sie uns sprechen.</h2>
              <p style={{ fontSize: 18, color: 'rgba(255,255,255,0.7)', marginTop: 16, maxWidth: 540, margin: '16px auto 0', lineHeight: 1.7 }}>Erstgespräch unverbindlich und kostenfrei. Wir freuen uns auf Sie.</p>
            </div>
          </Reveal>
          <div className="grid-4" style={{ marginBottom: 56 }}>
            {[
              { icon: Phone, label: 'Telefon', value: '02261-949000', href: 'tel:022619490000', color: '#3b6df0' },
              { icon: Printer, label: 'Fax', value: '02261-949001', href: null, color: '#fb923c' },
              { icon: Mail, label: 'E-Mail', value: 'info@hv-schreiner.de', href: 'mailto:info@hv-schreiner.de', color: '#10b981' },
              { icon: MapPin, label: 'Adresse', value: 'Löhstr. 8a\n51702 Bergneustadt', href: 'https://maps.google.com/?q=Löhstr.+8a+51702+Bergneustadt', color: '#fbbf24' },
            ].map(({ icon: Ic, label, value, href, color }, i) => (
              <Reveal key={i} delay={i * 100}>
                <a href={href || undefined} target={href?.startsWith('http') ? '_blank' : undefined} rel="noreferrer" className="contact-card" style={{ display: 'block', textAlign: 'center', textDecoration: 'none', color: 'inherit' }}>
                  <div className="orb" style={{ '--c': color }}>
                    <div className="orb-pulse" style={{ '--c': color }} />
                    <Ic style={{ width: 32, height: 32, color: '#fff', position: 'relative', zIndex: 2 }} />
                  </div>
                  <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.5)', letterSpacing: '0.15em', textTransform: 'uppercase', marginBottom: 8, fontWeight: 600 }}>{label}</div>
                  <div style={{ fontSize: 16, color: '#fff', fontWeight: 600, lineHeight: 1.4, whiteSpace: 'pre-line' }}>{value}</div>
                </a>
              </Reveal>
            ))}
          </div>
          <Reveal delay={400}>
            <div className="badge-glass" style={{ borderRadius: 32, padding: '48px', maxWidth: 720, margin: '0 auto' }}>
              <h3 className="display-font" style={{ fontSize: 28, fontWeight: 700, color: '#fff', marginBottom: 8, letterSpacing: '-0.02em' }}>Direktanfrage</h3>
              <p style={{ fontSize: 14, color: 'rgba(255,255,255,0.65)', marginBottom: 28 }}>Wir melden uns innerhalb von 24 Stunden bei Ihnen.</p>
              <form onSubmit={(e) => { e.preventDefault(); alert('Vielen Dank! Wir melden uns zeitnah bei Ihnen.'); }} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
                  <input className="form-input" placeholder="Ihr Name" required />
                  <input className="form-input" type="email" placeholder="Ihre E-Mail" required />
                </div>
                <input className="form-input" placeholder="Telefon (optional)" />
                <textarea className="form-input" rows={4} placeholder="Wie können wir Ihnen helfen?" required style={{ resize: 'vertical', minHeight: 120 }} />
                <button type="submit" className="btn-primary" style={{ alignSelf: 'flex-start', marginTop: 8 }}>
                  Anfrage senden<Send style={{ width: 16, height: 16 }} />
                </button>
              </form>
            </div>
          </Reveal>
        </div>
      </section>

      <footer style={{ background: '#050d22', color: 'rgba(255,255,255,0.5)', padding: '64px 0 32px' }}>
        <div className="container">
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 48, justifyContent: 'space-between', marginBottom: 48 }}>
            <div style={{ maxWidth: 320 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 16 }}>
                <img src="/logo.svg" alt="" style={{ width: 40, height: 40, objectFit: 'contain' }} />
                <div className="display-font" style={{ color: '#fff', fontWeight: 700, fontSize: 16, letterSpacing: '-0.02em' }}>Hausverwaltungen Schreiner</div>
              </div>
              <p style={{ fontSize: 13, lineHeight: 1.7 }}>Inhabergeführte Hausverwaltung aus Bergneustadt. Persönlich, transparent, regional.</p>
            </div>
            <div>
              <div style={{ color: '#fff', fontSize: 13, fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: 16 }}>Kontakt</div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8, fontSize: 13 }}>
                <div>Löhstr. 8a, 51702 Bergneustadt</div>
                <a href="tel:022619490000" style={{ color: 'inherit', textDecoration: 'none' }}>Tel: 02261-949000</a>
                <div>Fax: 02261-949001</div>
                <a href="mailto:info@hv-schreiner.de" style={{ color: 'inherit', textDecoration: 'none' }}>info@hv-schreiner.de</a>
              </div>
            </div>
            <div>
              <div style={{ color: '#fff', fontSize: 13, fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: 16 }}>Rechtliches</div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8, fontSize: 13 }}>
                <a href="#" style={{ color: 'inherit', textDecoration: 'none' }}>Impressum</a>
                <a href="#" style={{ color: 'inherit', textDecoration: 'none' }}>Datenschutz</a>
                <a href="#" style={{ color: 'inherit', textDecoration: 'none' }}>AGB</a>
              </div>
            </div>
          </div>
          <div style={{ borderTop: '1px solid rgba(255,255,255,0.08)', paddingTop: 24, fontSize: 12, textAlign: 'center' }}>
            © {new Date().getFullYear()} Hausverwaltungen Schreiner UG (haftungsbeschränkt) · Geschäftsführer: Gerrit Schreiner · Bergneustadt
          </div>
        </div>
      </footer>
    </>
  );
}
