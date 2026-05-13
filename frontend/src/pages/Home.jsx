import { Link } from "react-router-dom"
import { motion, useInView, useScroll, useTransform } from "framer-motion"
import { useRef } from "react"
import { ArrowRightOutlined } from "@ant-design/icons"

function FadeUp({ children, delay = 0 }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: "-80px" })
  return (
    <motion.div ref={ref}
      initial={{ opacity: 0, y: 70 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 1.1, delay, ease: [0.16, 1, 0.3, 1] }}
    >{children}</motion.div>
  )
}

export default function Home() {
  const heroRef = useRef(null)
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] })
  const imgScale = useTransform(scrollYProgress, [0, 1], [1, 1.08])
  const imgY = useTransform(scrollYProgress, [0, 1], [0, 40])

  return (
    <div style={{fontFamily:"'Inter',sans-serif", background:"#EEE9E1", minHeight:"100vh", color:"#1A1A1A", overflowX:"hidden"}}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500&family=Cormorant+Garamond:ital,wght@0,300;0,500;1,300;1,500&display=swap');
        * { margin:0; padding:0; box-sizing:border-box; }
        a { text-decoration:none; color:inherit; }
        html { scroll-behavior:smooth; }

        /* NAV */
        .nav { display:flex; align-items:center; justify-content:space-between; padding:20px 52px; position:fixed; top:0; left:0; right:0; background:rgba(238,233,225,0.92); backdrop-filter:blur(20px); z-index:100; border-bottom:1px solid rgba(0,0,0,0.05); }
        .logo { display:flex; align-items:center; gap:10px; }
        .logo-box { width:36px; height:36px; background:#1A1A1A; border-radius:8px; display:flex; align-items:center; justify-content:center; font-size:15px; }
        .logo-txt { font-family:'Cormorant Garamond',serif; font-size:21px; color:#1A1A1A; font-weight:500; }
        .logo-txt em { color:#8B6914; font-style:italic; }
        .nav-r { display:flex; gap:28px; align-items:center; }
        .nav-link { color:rgba(26,26,26,0.42); font-size:13px; transition:color 0.2s; }
        .nav-link:hover { color:#1A1A1A; }
        .nav-how { border:1px solid rgba(26,26,26,0.15); color:rgba(26,26,26,0.5); font-size:13px; padding:7px 16px; border-radius:5px; transition:all 0.2s; }
        .nav-how:hover { border-color:#1A1A1A; color:#1A1A1A; }
        .nav-btn { background:#1A1A1A; color:#EEE9E1; padding:8px 20px; border-radius:5px; font-size:13px; font-weight:500; transition:all 0.2s; }
        .nav-btn:hover { background:#333; }

        /* HERO SECTION */
        .hero { padding-top:80px; min-height:100vh; display:flex; flex-direction:column; justify-content:center; position:relative; overflow:hidden; }

        /* BIG TEXT TOP */
        .hero-top-text { padding:40px 52px 0; }
        .big-eyebrow { font-size:11px; color:rgba(26,26,26,0.35); letter-spacing:4px; text-transform:uppercase; margin-bottom:16px; }
        .big-title { font-family:'Cormorant Garamond',serif; font-size:clamp(60px,9vw,120px); font-weight:300; line-height:0.92; letter-spacing:-3px; color:#1A1A1A; }
        .big-title em { font-style:italic; color:#8B6914; }

        /* PHOTO IN MIDDLE */
        .hero-img-wrap { position:relative; margin:0 52px; height:420px; border-radius:16px; overflow:hidden; }
        .hero-img-wrap img { width:100%; height:100%; object-fit:cover; }
        .img-overlay { position:absolute; inset:0; background:linear-gradient(to bottom, transparent 40%, rgba(238,233,225,0.3)); }

        /* BOTTOM TEXT overlapping photo */
        .hero-bottom { display:flex; align-items:flex-end; justify-content:space-between; padding:0 52px 52px; margin-top:-60px; position:relative; z-index:2; }
        .hero-desc { max-width:380px; }
        .hero-desc p { color:rgba(26,26,26,0.5); font-size:15px; line-height:1.8; font-weight:300; margin-bottom:24px; }
        .hero-btns { display:flex; gap:10px; flex-wrap:wrap; }
        .btn-dark { background:#1A1A1A; color:#EEE9E1; padding:13px 28px; border-radius:7px; font-size:13px; font-weight:500; display:inline-flex; align-items:center; gap:7px; transition:all 0.25s; }
        .btn-dark:hover { background:#333; transform:translateY(-2px); box-shadow:0 10px 28px rgba(0,0,0,0.12); }
        .btn-ol { border:1px solid rgba(26,26,26,0.18); color:rgba(26,26,26,0.55); padding:13px 28px; border-radius:7px; font-size:13px; transition:all 0.25s; display:inline-flex; align-items:center; gap:6px; }
        .btn-ol:hover { border-color:#1A1A1A; color:#1A1A1A; }

        /* SCROLL INDICATOR */
        .scroll-hint { display:flex; flex-direction:column; align-items:center; gap:6px; }
        .scroll-line { width:1px; height:48px; background:rgba(26,26,26,0.2); animation:scrollAnim 2s ease infinite; }
        @keyframes scrollAnim { 0%,100%{transform:scaleY(1);opacity:0.5} 50%{transform:scaleY(0.5);opacity:1} }
        .scroll-txt { font-size:9px; color:rgba(26,26,26,0.3); letter-spacing:3px; text-transform:uppercase; writing-mode:vertical-lr; }

        /* MARQUEE */
        .marquee { background:#1A1A1A; padding:14px 0; overflow:hidden; }
        .marquee-inner { display:flex; gap:52px; animation:marq 22s linear infinite; white-space:nowrap; width:max-content; }
        @keyframes marq { from{transform:translateX(0)} to{transform:translateX(-50%)} }
        .m-item { color:rgba(240,235,227,0.3); font-size:12px; display:flex; align-items:center; gap:12px; }
        .m-dot { width:4px; height:4px; background:#8B6914; border-radius:50%; }

        /* SECTION 2 — full width photo + text side by side */
        .s2 { display:grid; grid-template-columns:1fr 1fr; min-height:600px; }
        .s2-img { overflow:hidden; }
        .s2-img img { width:100%; height:100%; object-fit:cover; transition:transform 0.6s ease; }
        .s2-img:hover img { transform:scale(1.03); }
        .s2-text { padding:80px 56px; display:flex; flex-direction:column; justify-content:center; background:#1A1A1A; }
        .s2-eyebrow { font-size:10px; color:rgba(240,235,227,0.3); letter-spacing:4px; text-transform:uppercase; margin-bottom:16px; }
        .s2-title { font-family:'Cormorant Garamond',serif; font-size:52px; font-weight:300; letter-spacing:-1px; line-height:1.1; color:white; margin-bottom:28px; }
        .s2-title em { font-style:italic; color:#C4A35A; }
        .s2-steps { display:flex; flex-direction:column; gap:0; }
        .s2-step { display:flex; gap:24px; padding:24px 0; border-bottom:1px solid rgba(255,255,255,0.07); }
        .s2-step:last-child { border-bottom:none; }
        .s2-num { font-family:'Cormorant Garamond',serif; font-size:36px; color:rgba(196,163,90,0.25); font-weight:500; line-height:1; flex-shrink:0; width:40px; }
        .s2-step h3 { font-size:15px; font-weight:500; color:white; margin-bottom:6px; }
        .s2-step p { font-size:13px; color:rgba(255,255,255,0.35); line-height:1.75; }

        /* SECTION 3 — features grid */
        .s3 { padding:100px 52px; background:#EEE9E1; }
        .s3-header { display:flex; justify-content:space-between; align-items:flex-end; margin-bottom:64px; }
        .s3-eyebrow { font-size:10px; color:rgba(26,26,26,0.28); letter-spacing:4px; text-transform:uppercase; margin-bottom:14px; }
        .s3-title { font-family:'Cormorant Garamond',serif; font-size:52px; font-weight:300; letter-spacing:-1px; line-height:1.1; }
        .s3-title em { font-style:italic; color:#8B6914; }
        .s3-grid { display:grid; grid-template-columns:repeat(3,1fr); gap:1px; background:rgba(0,0,0,0.07); border:1px solid rgba(0,0,0,0.07); border-radius:16px; overflow:hidden; }
        .s3-card { background:#EEE9E1; padding:44px 36px; transition:background 0.3s; position:relative; overflow:hidden; cursor:default; }
        .s3-card:hover { background:#E7E1D8; }
        .s3-card-num { font-family:'Cormorant Garamond',serif; font-size:72px; color:rgba(0,0,0,0.04); font-weight:500; position:absolute; top:-8px; right:18px; line-height:1; }
        .s3-icon { width:44px; height:44px; background:#1A1A1A; border-radius:11px; display:flex; align-items:center; justify-content:center; font-size:17px; margin-bottom:20px; transition:transform 0.3s; }
        .s3-card:hover .s3-icon { transform:rotate(6deg) scale(1.06); }
        .s3-card h3 { font-size:16px; font-weight:500; color:#1A1A1A; margin-bottom:8px; }
        .s3-card p { font-size:13px; color:rgba(26,26,26,0.42); line-height:1.8; }

        /* CTA */
        .cta { background:#1A1A1A; padding:100px 52px; overflow:hidden; position:relative; }
        .cta-inner { display:flex; align-items:center; justify-content:space-between; gap:40px; position:relative; z-index:2; }
        .cta h2 { font-family:'Cormorant Garamond',serif; font-size:64px; font-weight:300; letter-spacing:-2px; line-height:1.0; color:white; }
        .cta h2 em { font-style:italic; color:#C4A35A; }
        .cta p { color:rgba(255,255,255,0.28); font-size:14px; margin-top:14px; max-width:360px; line-height:1.7; }
        .btn-cream { background:#EEE9E1; color:#1A1A1A; padding:14px 32px; border-radius:7px; font-size:14px; font-weight:500; display:inline-flex; align-items:center; gap:8px; white-space:nowrap; transition:all 0.25s; }
        .btn-cream:hover { background:#fff; transform:translateY(-2px); box-shadow:0 10px 30px rgba(0,0,0,0.25); }
        .cta-bg-text { position:absolute; bottom:-40px; right:-20px; font-family:'Cormorant Garamond',serif; font-size:200px; font-weight:300; color:rgba(255,255,255,0.03); line-height:1; pointer-events:none; }

        footer { padding:22px 52px; border-top:1px solid rgba(0,0,0,0.06); display:flex; justify-content:space-between; align-items:center; background:#EEE9E1; }
        .f-logo { font-family:'Cormorant Garamond',serif; font-size:17px; }
        .f-logo em { color:#8B6914; font-style:italic; }
        .f-copy { font-size:11px; color:rgba(26,26,26,0.22); }
        .f-links { display:flex; gap:24px; }
        .f-link { font-size:12px; color:rgba(26,26,26,0.35); }
      `}</style>

      {/* NAV */}
      <motion.nav className="nav" initial={{opacity:0,y:-20}} animate={{opacity:1,y:0}} transition={{duration:0.7}}>
        <Link to="/" className="logo">
          <div className="logo-box">📚</div>
          <div className="logo-txt">Mesuesi<em>IM</em></div>
        </Link>
        <div className="nav-r">
          <Link to="/teachers" className="nav-link">Mesuesit</Link>
          <Link to="/how-it-works" className="nav-how">Si funksionon</Link>
          <Link to="/login" className="nav-link">Hyr</Link>
          <Link to="/register" className="nav-btn">Regjistrohu</Link>
        </div>
      </motion.nav>

      {/* HERO */}
      <section className="hero" ref={heroRef}>
        {/* TOP BIG TEXT */}
        <div className="hero-top-text">
          <motion.div className="big-eyebrow" initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} transition={{duration:0.7,delay:0.2}}>
            Platforma #1 e Mesimit Privat ne Shqiperi
          </motion.div>
          <motion.div className="big-title" initial={{opacity:0,y:50}} animate={{opacity:1,y:0}} transition={{duration:1.1,delay:0.3,ease:[0.16,1,0.3,1]}}>
            Gjej<br/>Mesuesin<br/><em>e Duhur</em>
          </motion.div>
        </div>

        {/* PHOTO */}
        <motion.div className="hero-img-wrap" style={{scale:imgScale,y:imgY}} initial={{opacity:0,y:40}} animate={{opacity:1,y:0}} transition={{duration:1,delay:0.5}}>
          <img src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=1400&q=80" alt="Mesim online" />
          <div className="img-overlay"></div>
        </motion.div>

        {/* BOTTOM TEXT + BUTTONS */}
        <div className="hero-bottom">
          <motion.div className="hero-desc" initial={{opacity:0,y:30}} animate={{opacity:1,y:0}} transition={{duration:0.8,delay:0.75}}>
            <p>Lidhu me mesues privat te verifikuar ne Shqiperi. Rezervo online, meso kudo — me rekomandimet e inteligjences artificiale.</p>
            <div className="hero-btns">
              <Link to="/register" className="btn-dark">Fillo tani <ArrowRightOutlined /></Link>
              <Link to="/teachers" className="btn-ol">Shiko mesuesit</Link>
              <Link to="/how-it-works" className="btn-ol">Si funksionon ↗</Link>
            </div>
          </motion.div>
          <motion.div className="scroll-hint" initial={{opacity:0}} animate={{opacity:1}} transition={{duration:0.8,delay:1.2}}>
            <div className="scroll-txt">scroll</div>
            <div className="scroll-line"></div>
          </motion.div>
        </div>
      </section>

      {/* MARQUEE */}
      <div className="marquee">
        <div className="marquee-inner">
          {["Mesues te verifikuar","Pagese e sigurt","Online dhe fizikisht","Rekomandim me AI","Vleresime transparente","Paketa javore dhe mujore",
            "Mesues te verifikuar","Pagese e sigurt","Online dhe fizikisht","Rekomandim me AI","Vleresime transparente","Paketa javore dhe mujore"].map((t,i)=>(
            <div className="m-item" key={i}><div className="m-dot"></div>{t}</div>
          ))}
        </div>
      </div>

      {/* SECTION 2 — photo + steps */}
      <section className="s2">
        <FadeUp>
          <div className="s2-img">
            <img src="https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=800&q=80" alt="Mesues" />
          </div>
        </FadeUp>
        <FadeUp delay={0.15}>
          <div className="s2-text">
            <div className="s2-eyebrow">Si funksionon</div>
            <div className="s2-title">Tre hapa deri te<br/><em>mesuesi ideal</em></div>
            <div className="s2-steps">
              {[
                {n:"01",t:"Regjistrohu",d:"Krijo llogarite dhe ploteso preferencat e te nxenit ne pak minuta."},
                {n:"02",t:"AI rekomandon",d:"Merr sugjerime te personalizuara per mesuesin me te pershtatshme."},
                {n:"03",t:"Rezervo dhe meso",d:"Zgjidh orarin, paguaj online dhe fillo te mesosh menjehere."}
              ].map((s,i)=>(
                <div className="s2-step" key={i}>
                  <div className="s2-num">{s.n}</div>
                  <div><h3>{s.t}</h3><p>{s.d}</p></div>
                </div>
              ))}
            </div>
          </div>
        </FadeUp>
      </section>

      {/* SECTION 3 — feature cards */}
      <section className="s3">
        <FadeUp>
          <div className="s3-header">
            <div>
              <div className="s3-eyebrow">Cfare ofrojme</div>
              <div className="s3-title">Platforma<br/>e <em>kompletuar</em></div>
            </div>
            <Link to="/how-it-works" className="btn-ol">Shiko te gjitha <ArrowRightOutlined /></Link>
          </div>
        </FadeUp>
        <div className="s3-grid">
          {[
            {n:"01",icon:"🔒",t:"Mesues te verifikuar",d:"Cdo mesues kalon verifikimin e kualifikimeve para se te listen."},
            {n:"02",icon:"🤖",t:"Rekomandim me AI",d:"Sistemi analizon preferencat dhe sugjeron mesuesin ideal per ty."},
            {n:"03",icon:"📅",t:"Kalendar real-time",d:"Shiko disponueshmerine dhe rezervo orën me nje klikim."},
            {n:"04",icon:"💳",t:"Pagese e sigurt",d:"Pagesat mbrohen nepermjet sistemit tone te enkriptimit te plote."},
            {n:"05",icon:"🎥",t:"Online & fizikisht",d:"Meso nga shtepiae ose fizikisht — ti zgjedh."},
            {n:"06",icon:"⭐",t:"Vleresime reale",d:"Komente te verteta nga nxenesit pas cdo sesioni mesimi."}
          ].map((f,i)=>(
            <FadeUp key={i} delay={i*0.07}>
              <div className="s3-card">
                <div className="s3-card-num">{f.n}</div>
                <div className="s3-icon">{f.icon}</div>
                <h3>{f.t}</h3>
                <p>{f.d}</p>
              </div>
            </FadeUp>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="cta">
        <div className="cta-inner">
          <FadeUp>
            <div>
              <h2>Gati te<br/><em>fillosh?</em></h2>
              <p>Platforma me e besuar e mesimit privat ne Shqiperi. Regjistrohu falas sot.</p>
            </div>
          </FadeUp>
          <FadeUp delay={0.2}>
            <Link to="/register" className="btn-cream">Regjistrohu falas <ArrowRightOutlined /></Link>
          </FadeUp>
        </div>
        <div className="cta-bg-text">IM</div>
      </section>

      {/* FOOTER */}
      <footer>
        <div className="f-logo">Mesuesi<em>IM</em></div>
        <div className="f-links">
          <Link to="/teachers" className="f-link">Mesuesit</Link>
          <Link to="/how-it-works" className="f-link">Si funksionon</Link>
          <Link to="/login" className="f-link">Hyr</Link>
        </div>
        <div className="f-copy">2025 MesuesiIM. Te gjitha te drejtat e rezervuara.</div>
      </footer>
    </div>
  )
}