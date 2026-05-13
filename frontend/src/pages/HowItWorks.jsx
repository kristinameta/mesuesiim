import { motion, useInView } from "framer-motion"
import { Link } from "react-router-dom"
import { useRef } from "react"
import { ArrowRightOutlined, CheckCircleOutlined, SafetyCertificateOutlined, RobotOutlined, CalendarOutlined, CreditCardOutlined, StarOutlined, VideoCameraOutlined, TeamOutlined, BookOutlined, BellOutlined } from "@ant-design/icons"

function FadeUp({ children, delay = 0 }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: "-60px" })
  return (
    <motion.div ref={ref} initial={{opacity:0,y:40}} animate={inView?{opacity:1,y:0}:{}} transition={{duration:0.9,delay,ease:[0.16,1,0.3,1]}}>
      {children}
    </motion.div>
  )
}

const features = [
  {icon:<SafetyCertificateOutlined/>,title:"Mesues te verifikuar",desc:"Cdo mesues kalon nje proces verifikimi te kualifikimeve dhe eksperiences para se te listen ne platforme."},
  {icon:<RobotOutlined/>,title:"Rekomandim me AI",desc:"Inteligjenca artificiale analizon preferencat dhe stilin e te nxenit per te gjetur mesuesin me te pershtatshme."},
  {icon:<CalendarOutlined/>,title:"Kalendar i disponueshmerise",desc:"Shiko oraret e lira te cdo mesuesi ne kohe reale dhe rezervo orën qe te pershtatet me orar tuaj."},
  {icon:<VideoCameraOutlined/>,title:"Online dhe fizikisht",desc:"Zgjidh si deshiron te mesosh — nga shtepiae nepermjet video-call, ose fizikisht tek vendi i zgjedhur."},
  {icon:<CreditCardOutlined/>,title:"Pagese e sigurt online",desc:"Te gjitha pagesat behet nepermjet platformes me enkriptim te plote. Parate ruhen deri sa sesioni te konfirmohet."},
  {icon:<StarOutlined/>,title:"Vleresime transparente",desc:"Pas cdo sesioni, nxenesit lene vleresime te verteta. Shumica e mesuesve kane mbi 4.8 yje."},
  {icon:<TeamOutlined/>,title:"Paketa javore dhe mujore",desc:"Perfito zbritje deri 20% duke zgjedhur paketa afatgjata. Sa me shume meson, aq me pak paguan per ore."},
  {icon:<BellOutlined/>,title:"Njoftime dhe kujtesa",desc:"Merr njoftime per seancen e ardhshme, nderrimet e orarit dhe mesazhe nga mesuesi jot drejtperdrejt."},
]

const steps_student = [
  {num:"01",title:"Regjistrohu si Nxenes",desc:"Krijo llogarite tende falas dhe ploteso nje profil te shkurter — lenda, niveli, oraret e lira dhe preferencat e te nxenit."},
  {num:"02",title:"Merr rekomandimet e AI",desc:"Sistemi analizon profilin tend dhe sugjeron mesuesit me te pershtatshme. Ti shikon profilet, vleresimet dhe cmimin."},
  {num:"03",title:"Rezervo oren e deshiruar",desc:"Kliko ne kalendarin e mesuesit, zgjidh oren qe te pershtatet dhe konfirmo rezervimin me nje klikim."},
  {num:"04",title:"Paguaj me siguri",desc:"Pagesa behet online para sesionit. Parate mbrohen deri sa sesioni te perfundoje me sukses."},
  {num:"05",title:"Meso dhe vlereso",desc:"Pas sesionit, le nje vleresim te sinqerte. Komentet ndihmojne mesuesit te rriten dhe nxenesit e tjere te zgjedhin me mire."},
]

const steps_teacher = [
  {num:"01",title:"Regjistrohu si Mesues",desc:"Krijo llogarite dhe ploteso profilin profesional — kualifikimet, lenda, metodologjia dhe cmimi per ore."},
  {num:"02",title:"Kalon verifikimin",desc:"Ekipi yne kontrollon dokumentet dhe kualifikimet. Procesi zgjat 24-48 ore. Pas aprovimit, profili jot behet i dukshem."},
  {num:"03",title:"Vendos oraret e lira",desc:"Konfiguro kalendarin tend te disponueshmerise. Nxenesit mund te shohin vetem oret qe ti ke vendosur si te lira."},
  {num:"04",title:"Prit konfirmimin",desc:"Merr njoftime kur nje nxenes rezervon nje ore. Mund te konfirmosh ose te refuzosh rezervimin."},
  {num:"05",title:"Jep mesim dhe merr pagesen",desc:"Pas sesionit te suksesshem, pagesa te derdhet automatikisht ne llogarine tende brenda 24 oreve."},
]

export default function HowItWorks() {
  const [tab, setTab] = require("react").useState("student")

  return (
    <div style={{fontFamily:"'Inter',sans-serif",background:"#F0EBE3",minHeight:"100vh",color:"#1A1A1A"}}>
      <style>{`
        
  @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500&family=Cormorant+Garamond:ital,wght@0,300;0,500;1,300;1,500&display=swap');
  * { margin:0; padding:0; box-sizing:border-box; }
  a { text-decoration:none; color:inherit; }
  .s-nav { display:flex; align-items:center; justify-content:space-between; padding:22px 56px; position:sticky; top:0; background:rgba(240,235,227,0.94); backdrop-filter:blur(20px); z-index:100; border-bottom:1px solid rgba(0,0,0,0.06); }
  .s-logo { display:flex; align-items:center; gap:10px; }
  .s-logo-icon { width:38px; height:38px; background:#1A1A1A; border-radius:10px; display:flex; align-items:center; justify-content:center; font-size:16px; }
  .s-logo-text { font-family:'Cormorant Garamond',serif; font-size:22px; color:#1A1A1A; font-weight:500; }
  .s-nav-links { display:flex; gap:32px; align-items:center; }
  .s-nav-link { color:rgba(26,26,26,0.45); font-size:13px; transition:color 0.2s; }
  .s-nav-link:hover { color:#1A1A1A; }
  .s-nav-how { color:rgba(26,26,26,0.5); font-size:13px; border:1px solid rgba(26,26,26,0.18); padding:8px 18px; border-radius:6px; transition:all 0.2s; }
  .s-nav-btn { background:#1A1A1A; color:#F0EBE3; padding:9px 22px; border-radius:6px; font-size:13px; font-weight:500; transition:all 0.25s; }
  .s-footer { padding:22px 56px; border-top:1px solid rgba(0,0,0,0.07); display:flex; justify-content:space-between; align-items:center; }
  .s-btn-dark { background:#1A1A1A; color:#F0EBE3; padding:13px 28px; border-radius:7px; font-size:13px; font-weight:500; display:inline-flex; align-items:center; gap:8px; transition:all 0.25s; }
  .s-btn-dark:hover { background:#333; transform:translateY(-2px); }
  .s-btn-outline { border:1px solid rgba(26,26,26,0.18); color:rgba(26,26,26,0.55); padding:13px 28px; border-radius:7px; font-size:13px; transition:all 0.25s; display:inline-flex; align-items:center; gap:6px; }
  .s-btn-outline:hover { border-color:#1A1A1A; color:#1A1A1A; }
  .s-input { width:100%; background:white; border:1px solid rgba(0,0,0,0.1); border-radius:8px; padding:12px 16px; font-size:13px; color:#1A1A1A; font-family:'Inter',sans-serif; outline:none; transition:border-color 0.2s; margin-bottom:12px; }
  .s-input:focus { border-color:#8B6914; }
  .s-input::placeholder { color:rgba(26,26,26,0.3); }
  .s-select { width:100%; background:white; border:1px solid rgba(0,0,0,0.1); border-radius:8px; padding:12px 16px; font-size:13px; color:rgba(26,26,26,0.6); font-family:'Inter',sans-serif; outline:none; margin-bottom:12px; }
  .s-card { background:white; border:1px solid rgba(0,0,0,0.07); border-radius:16px; padding:44px 40px; width:100%; max-width:440px; box-shadow:0 4px 24px rgba(0,0,0,0.06); }
  .s-eyebrow { font-size:10px; color:rgba(26,26,26,0.3); letter-spacing:4px; text-transform:uppercase; margin-bottom:14px; }
  .s-title { font-family:'Cormorant Garamond',serif; font-size:40px; font-weight:300; color:#1A1A1A; margin-bottom:6px; line-height:1.1; }
  .s-title em { font-style:italic; color:#8B6914; }
  .s-sub { font-size:13px; color:rgba(26,26,26,0.35); margin-bottom:32px; }
  .s-submit { width:100%; background:#1A1A1A; color:#F0EBE3; padding:13px; border-radius:8px; font-size:14px; font-weight:500; border:none; cursor:pointer; display:flex; align-items:center; justify-content:center; gap:8px; font-family:'Inter',sans-serif; transition:all 0.25s; margin-top:6px; }
  .s-submit:hover { background:#333; transform:translateY(-1px); }
  .s-error { background:#fef2f2; border:1px solid #fecaca; color:#dc2626; padding:10px 14px; border-radius:8px; margin-bottom:16px; font-size:13px; }

        .h-feat-grid { display:grid; grid-template-columns:repeat(4,1fr); gap:16px; }
        .h-feat-card { background:white; border:1px solid rgba(0,0,0,0.07); border-radius:14px; padding:24px; transition:all 0.3s; }
        .h-feat-card:hover { border-color:rgba(139,105,20,0.3); transform:translateY(-2px); }
        .h-feat-icon { width:44px; height:44px; background:#1A1A1A; border-radius:11px; display:flex; align-items:center; justify-content:center; color:#F0EBE3; font-size:17px; margin-bottom:16px; }
        .h-step { display:grid; grid-template-columns:80px 1fr; gap:24px; padding:32px 0; border-bottom:1px solid rgba(0,0,0,0.06); align-items:start; }
        .h-step:last-child { border-bottom:none; }
        .h-step-num { font-family:'Cormorant Garamond',serif; font-size:52px; color:rgba(139,105,20,0.15); font-weight:500; line-height:1; }
        .h-tabs { display:flex; gap:0; background:white; border:1px solid rgba(0,0,0,0.08); border-radius:10px; padding:4px; width:fit-content; margin-bottom:48px; }
        .h-tab { padding:10px 28px; border-radius:7px; font-size:13px; cursor:pointer; transition:all 0.2s; color:rgba(26,26,26,0.4); }
        .h-tab.active { background:#1A1A1A; color:#F0EBE3; font-weight:500; }
      `}</style>

      <nav className="s-nav">
        <Link to="/" className="s-logo">
          <div className="s-logo-icon">📚</div>
          <div className="s-logo-text">Mesuesi<em style={{color:"#8B6914",fontStyle:"italic"}}>IM</em></div>
        </Link>
        <div className="s-nav-links">
          <Link to="/teachers" className="s-nav-link">Mesuesit</Link>
          <Link to="/login" className="s-nav-link">Hyr</Link>
          <Link to="/register" className="s-nav-btn">Regjistrohu</Link>
        </div>
      </nav>

      <motion.div style={{maxWidth:900,margin:"0 auto",padding:"80px 56px 60px",textAlign:"center"}} initial={{opacity:0,y:30}} animate={{opacity:1,y:0}} transition={{duration:0.7}}>
        <div className="s-eyebrow">Informacion i plote</div>
        <div style={{fontFamily:"'Cormorant Garamond',serif",fontSize:64,fontWeight:300,lineHeight:1.1,marginBottom:20,letterSpacing:-2}}>
          Si funksionon<br/><em style={{fontStyle:"italic",color:"#8B6914"}}>MesuesiIM</em>
        </div>
        <p style={{color:"rgba(26,26,26,0.4)",fontSize:15,lineHeight:1.85,maxWidth:560,margin:"0 auto"}}>
          Gjithcka qe duhet te dish per te filluar — nga regjistrimi deri te sesioni i pare, per nxenes dhe mesues.
        </p>
      </motion.div>

      <div style={{borderTop:"1px solid rgba(0,0,0,0.06)"}}>
        <div style={{maxWidth:1200,margin:"0 auto",padding:"80px 56px"}}>
          <FadeUp>
            <div className="s-eyebrow">Cfare ofrojme</div>
            <div style={{fontFamily:"'Cormorant Garamond',serif",fontSize:46,fontWeight:300,letterSpacing:-1,marginBottom:48}}>
              Vecorite e <em style={{fontStyle:"italic",color:"#8B6914"}}>platformes</em>
            </div>
          </FadeUp>
          <div className="h-feat-grid">
            {features.map((f,i)=>(
              <FadeUp key={i} delay={i*0.06}>
                <div className="h-feat-card">
                  <div className="h-feat-icon">{f.icon}</div>
                  <h3 style={{fontSize:14,fontWeight:500,color:"#1A1A1A",marginBottom:8}}>{f.title}</h3>
                  <p style={{fontSize:13,color:"rgba(26,26,26,0.4)",lineHeight:1.75}}>{f.desc}</p>
                </div>
              </FadeUp>
            ))}
          </div>
        </div>

        <div style={{maxWidth:1200,margin:"0 auto",padding:"0 56px 80px",borderTop:"1px solid rgba(0,0,0,0.06)"}}>
          <FadeUp>
            <div style={{paddingTop:80}}>
              <div className="s-eyebrow">Hap pas hapi</div>
              <div style={{fontFamily:"'Cormorant Garamond',serif",fontSize:46,fontWeight:300,letterSpacing:-1,marginBottom:48}}>
                Si funksionon per <em style={{fontStyle:"italic",color:"#8B6914"}}>ty</em>
              </div>
              <div className="h-tabs">
                <div className={"h-tab"+(tab==="student"?" active":"")} onClick={()=>setTab("student")}>Per Nxenesit</div>
                <div className={"h-tab"+(tab==="teacher"?" active":"")} onClick={()=>setTab("teacher")}>Per Mesuesit</div>
              </div>
            </div>
          </FadeUp>

          <div>
            {(tab==="student"?steps_student:steps_teacher).map((s,i)=>(
              <FadeUp key={i} delay={i*0.08}>
                <div className="h-step">
                  <div className="h-step-num">{s.num}</div>
                  <div>
                    <h3 style={{fontSize:17,fontWeight:500,color:"#1A1A1A",marginBottom:8}}>{s.title}</h3>
                    <p style={{fontSize:14,color:"rgba(26,26,26,0.4)",lineHeight:1.8}}>{s.desc}</p>
                    <div style={{display:"inline-flex",alignItems:"center",gap:6,color:"#8B6914",fontSize:12,marginTop:10}}>
                      <CheckCircleOutlined /> E kompletuar
                    </div>
                  </div>
                </div>
              </FadeUp>
            ))}
          </div>
        </div>
      </div>

      <div style={{background:"#1A1A1A",padding:"80px 56px",textAlign:"center"}}>
        <FadeUp>
          <div style={{fontFamily:"'Cormorant Garamond',serif",fontSize:52,fontWeight:300,color:"white",letterSpacing:-1,marginBottom:14}}>
            Gati te <em style={{fontStyle:"italic",color:"#C4A35A"}}>fillosh?</em>
          </div>
          <p style={{color:"rgba(255,255,255,0.3)",fontSize:14,marginBottom:32}}>Regjistrimi eshte falas dhe zgjat vetem 2 minuta</p>
          <div style={{display:"flex",gap:12,justifyContent:"center"}}>
            <Link to="/register" style={{background:"#F0EBE3",color:"#1A1A1A",padding:"14px 32px",borderRadius:7,fontSize:14,fontWeight:500,display:"inline-flex",alignItems:"center",gap:8}}>
              Regjistrohu falas <ArrowRightOutlined />
            </Link>
            <Link to="/teachers" style={{border:"1px solid rgba(255,255,255,0.15)",color:"rgba(255,255,255,0.6)",padding:"14px 32px",borderRadius:7,fontSize:14,display:"inline-block"}}>
              Shiko mesuesit
            </Link>
          </div>
        </FadeUp>
      </div>

      <footer className="s-footer">
        <span style={{fontFamily:"'Cormorant Garamond',serif",fontSize:17}}>Mesuesi<em style={{color:"#8B6914",fontStyle:"italic"}}>IM</em></span>
        <span style={{fontSize:11,color:"rgba(26,26,26,0.22)"}}>2025 MesuesiIM</span>
      </footer>
    </div>
  )
}