import { useState } from "react"
import { useNavigate, Link } from "react-router-dom"
import { useAuth } from "../context/AuthContext"
import { motion } from "framer-motion"
import { ArrowRightOutlined } from "@ant-design/icons"

export default function Register() {
  const { register } = useAuth()
  const navigate = useNavigate()
  const [form, setForm] = useState({ name:"",email:"",password:"",password_confirmation:"",role:"student" })
  const [error, setError] = useState("")
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true); setError("")
    try { await register(form); navigate("/dashboard") }
    catch { setError("Gabim gjate regjistrimit. Kontrollo te dhenat.") }
    finally { setLoading(false) }
  }

  return (
    <div style={{fontFamily:"'Inter',sans-serif",background:"#F0EBE3",minHeight:"100vh",color:"#1A1A1A",display:"flex",flexDirection:"column"}}>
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
`}</style>
      <nav className="s-nav">
        <Link to="/" className="s-logo">
          <div className="s-logo-icon">📚</div>
          <div className="s-logo-text">Mesuesi<em style={{color:"#8B6914",fontStyle:"italic"}}>IM</em></div>
        </Link>
        <div className="s-nav-links">
          <Link to="/teachers" className="s-nav-link">Mesuesit</Link>
          <Link to="/how-it-works" className="s-nav-how">Si funksionon</Link>
          <Link to="/login" className="s-nav-link">Hyr</Link>
        </div>
      </nav>
      <div style={{flex:1,display:"flex",alignItems:"center",justifyContent:"center",padding:"60px 20px"}}>
        <motion.div className="s-card" initial={{opacity:0,y:30}} animate={{opacity:1,y:0}} transition={{duration:0.7}}>
          <div className="s-eyebrow">Bashkohu sot</div>
          <div className="s-title">Krijo<br/><em>llogarite</em></div>
          <div className="s-sub">MesuesiIM — Platforma e mesimit privat</div>
          {error && <div className="s-error">{error}</div>}
          <form onSubmit={handleSubmit}>
            <input className="s-input" type="text" placeholder="Emri i plote" required value={form.name} onChange={e=>setForm({...form,name:e.target.value})} />
            <input className="s-input" type="email" placeholder="Adresa email" required value={form.email} onChange={e=>setForm({...form,email:e.target.value})} />
            <input className="s-input" type="password" placeholder="Fjalekalimi" required value={form.password} onChange={e=>setForm({...form,password:e.target.value})} />
            <input className="s-input" type="password" placeholder="Konfirmo fjalekalimin" required value={form.password_confirmation} onChange={e=>setForm({...form,password_confirmation:e.target.value})} />
            <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:10,marginBottom:12}}>
              {[{val:"student",icon:"🎓",label:"Nxenes / Prind"},{val:"teacher",icon:"📖",label:"Mesues"}].map(r=>(
                <div key={r.val} onClick={()=>setForm({...form,role:r.val})} style={{border:"1px solid",borderColor:form.role===r.val?"#8B6914":"rgba(0,0,0,0.1)",borderRadius:8,padding:"14px",cursor:"pointer",textAlign:"center",background:form.role===r.val?"rgba(139,105,20,0.06)":"white",transition:"all 0.2s"}}>
                  <div style={{fontSize:20,marginBottom:6}}>{r.icon}</div>
                  <div style={{fontSize:12,color:form.role===r.val?"#8B6914":"rgba(26,26,26,0.5)"}}>{r.label}</div>
                </div>
              ))}
            </div>
            <button className="s-submit" type="submit" disabled={loading}>
              {loading ? "Duke u regjistruar..." : <><span>Krijo llogarite</span><ArrowRightOutlined /></>}
            </button>
          </form>
          <p style={{textAlign:"center",marginTop:24,fontSize:13,color:"rgba(26,26,26,0.35)"}}>
            Ke llogari? <Link to="/login" style={{color:"#8B6914"}}>Hyr</Link>
          </p>
        </motion.div>
      </div>
      <footer className="s-footer">
        <span style={{fontFamily:"'Cormorant Garamond',serif",fontSize:17}}>Mesuesi<em style={{color:"#8B6914",fontStyle:"italic"}}>IM</em></span>
        <span style={{fontSize:11,color:"rgba(26,26,26,0.22)"}}>2025 MesuesiIM</span>
      </footer>
    </div>
  )
}