import { Link } from "react-router-dom"

export default function Home() {
  return (
    <div style={{fontFamily: "'DM Sans', sans-serif", background: "#fff", minHeight: "100vh"}}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,700;1,700&family=DM+Sans:wght@300;400;500&display=swap');
        * { margin: 0; padding: 0; box-sizing: border-box; }
        .nav { display: flex; align-items: center; justify-content: space-between; padding: 1.5rem 4rem; border-bottom: 1px solid #f0f0f0; position: sticky; top: 0; background: white; z-index: 100; }
        .logo { font-family: 'Playfair Display', serif; font-size: 22px; color: #1a1a2e; font-weight: 700; }
        .logo span { color: #1e3a8a; }
        .nav-links { display: flex; gap: 2rem; align-items: center; }
        .nav-link { color: #555; font-size: 14px; text-decoration: none; transition: color 0.2s; }
        .nav-link:hover { color: #1e3a8a; }
        .btn-primary { background: #1e3a8a; color: white; padding: 10px 24px; border-radius: 8px; font-size: 14px; font-weight: 500; text-decoration: none; transition: all 0.2s; }
        .btn-primary:hover { background: #1e40af; transform: translateY(-1px); }
        .hero { padding: 6rem 4rem; max-width: 1200px; margin: 0 auto; display: grid; grid-template-columns: 1fr 1fr; gap: 4rem; align-items: center; }
        .hero-badge { display: inline-block; background: #eff6ff; color: #1e3a8a; font-size: 12px; font-weight: 500; padding: 6px 16px; border-radius: 20px; margin-bottom: 1.5rem; }
        .hero-title { font-family: 'Playfair Display', serif; font-size: 52px; color: #0f172a; line-height: 1.15; margin-bottom: 1.5rem; font-weight: 700; }
        .hero-title em { color: #1e3a8a; font-style: italic; }
        .hero-desc { color: #64748b; font-size: 17px; line-height: 1.75; margin-bottom: 2.5rem; }
        .hero-btns { display: flex; gap: 1rem; }
        .btn-outline { border: 1.5px solid #1e3a8a; color: #1e3a8a; padding: 10px 24px; border-radius: 8px; font-size: 14px; text-decoration: none; transition: all 0.2s; }
        .btn-outline:hover { background: #eff6ff; }
        .hero-img img { width: 100%; height: 480px; object-fit: cover; border-radius: 20px; }
        .stats { display: flex; gap: 2rem; margin-top: 3rem; padding-top: 2rem; border-top: 1px solid #f1f5f9; }
        .stat-num { font-family: 'Playfair Display', serif; font-size: 28px; color: #0f172a; font-weight: 700; }
        .stat-num span { color: #1e3a8a; }
        .stat-label { font-size: 12px; color: #94a3b8; margin-top: 2px; }
        .features { background: #f8fafc; padding: 5rem 4rem; }
        .features-inner { max-width: 1200px; margin: 0 auto; }
        .section-label { font-size: 11px; font-weight: 600; letter-spacing: 2px; color: #1e3a8a; text-transform: uppercase; margin-bottom: 0.75rem; }
        .section-title { font-family: 'Playfair Display', serif; font-size: 36px; color: #0f172a; margin-bottom: 1rem; }
        .cards { display: grid; grid-template-columns: repeat(3, 1fr); gap: 1.5rem; margin-top: 3rem; }
        .card { background: white; border-radius: 16px; padding: 2rem; border: 1px solid #e2e8f0; transition: all 0.3s; }
        .card:hover { transform: translateY(-4px); box-shadow: 0 20px 40px rgba(0,0,0,0.08); border-color: #bfdbfe; }
        .card-icon { width: 48px; height: 48px; background: #eff6ff; border-radius: 12px; display: flex; align-items: center; justify-content: center; font-size: 22px; margin-bottom: 1.25rem; }
        .card h3 { font-size: 16px; font-weight: 600; color: #0f172a; margin-bottom: 0.5rem; }
        .card p { font-size: 14px; color: #64748b; line-height: 1.65; }
        .cta-section { background: #1e3a8a; padding: 5rem 4rem; text-align: center; }
        .cta-section h2 { font-family: 'Playfair Display', serif; font-size: 40px; color: white; margin-bottom: 1rem; }
        .cta-section p { color: rgba(255,255,255,0.7); font-size: 16px; margin-bottom: 2.5rem; }
        .btn-white { background: white; color: #1e3a8a; padding: 14px 32px; border-radius: 8px; font-size: 15px; font-weight: 500; text-decoration: none; transition: all 0.2s; display: inline-block; }
        .btn-white:hover { transform: translateY(-2px); box-shadow: 0 8px 20px rgba(0,0,0,0.15); }
        footer { padding: 2rem 4rem; border-top: 1px solid #f1f5f9; display: flex; justify-content: space-between; align-items: center; }
        .footer-logo { font-family: 'Playfair Display', serif; font-size: 18px; color: #0f172a; }
        .footer-logo span { color: #1e3a8a; }
        .footer-copy { font-size: 13px; color: #94a3b8; }
      `}</style>

      <nav className="nav">
        <div className="logo">Mesuesi<span>IM</span></div>
        <div className="nav-links">
          <Link to="/teachers" className="nav-link">Mesuesit</Link>
          <Link to="/login" className="nav-link">Hyr</Link>
          <Link to="/register" className="btn-primary">Regjistrohu</Link>
        </div>
      </nav>

      <div className="hero">
        <div>
          <div className="hero-badge">✦ Platforma #1 e mesimit privat ne Shqiperi</div>
          <h1 className="hero-title">Gjej mesuesin e <em>duhur</em> per femijen tend</h1>
          <p className="hero-desc">MesuesiIM lidh nxenesit me mesues privat te verifikuar. Rezervo, paguaj dhe meso fizikisht ose online me nje klikim.</p>
          <div className="hero-btns">
            <Link to="/register" className="btn-primary">Fillo tani</Link>
            <Link to="/teachers" className="btn-outline">Shiko mesuesit</Link>
          </div>
          <div className="stats">
            <div><div className="stat-num">800<span>+</span></div><div className="stat-label">Mesues te verifikuar</div></div>
            <div><div className="stat-num">4.2<span>K</span></div><div className="stat-label">Nxenes aktive</div></div>
            <div><div className="stat-num">98<span>%</span></div><div className="stat-label">Shkalle kenaqesie</div></div>
          </div>
        </div>
        <div className="hero-img">
          <img src="https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=800&q=80" alt="Mesues" />
        </div>
      </div>

      <div className="features">
        <div className="features-inner">
          <div className="section-label">Si funksionon</div>
          <div className="section-title">E thjeshte, e shpejte, e sigurt</div>
          <div className="cards">
            <div className="card">
              <div className="card-icon">📝</div>
              <h3>Regjistrohu</h3>
              <p>Krijo llogarite tende dhe ploteso preferencat e te nxenit ne pak minuta.</p>
            </div>
            <div className="card">
              <div className="card-icon">🤖</div>
              <h3>AI rekomandon</h3>
              <p>Inteligjenca artificiale sugjeron mesuesin me te pershtatshme per nevojat tuaja.</p>
            </div>
            <div className="card">
              <div className="card-icon">📅</div>
              <h3>Rezervo online</h3>
              <p>Zgjidh orarin, konfirmo rezervimin dhe paguaj me siguri nepermjet platformes.</p>
            </div>
          </div>
        </div>
      </div>

      <div className="cta-section">
        <h2>Gati te fillosh?</h2>
        <p>Bashkohu me mijera nxenes dhe prinder qe jane duke mesuar me MesuesiIM</p>
        <Link to="/register" className="btn-white">Regjistrohu falas</Link>
      </div>

      <footer>
        <div className="footer-logo">Mesuesi<span>IM</span></div>
        <div className="footer-copy">2025 MesuesiIM. Te gjitha te drejtat e rezervuara.</div>
      </footer>
    </div>
  )
}