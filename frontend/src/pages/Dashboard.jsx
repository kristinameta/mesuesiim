import { useAuth } from "../context/AuthContext"
import { useNavigate, Link } from "react-router-dom"
import { motion } from "framer-motion"
import { BookOutlined, CalendarOutlined, HeartOutlined, LogoutOutlined, ArrowRightOutlined } from "@ant-design/icons"

export default function Dashboard() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()
  const handleLogout = async () => { await logout(); navigate("/") }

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

        .d-stat { background:white; border:1px solid rgba(0,0,0,0.07); border-radius:14px; padding:28px; transition:all 0.3s; }
        .d-stat:hover { border-color:rgba(139,105,20,0.3); transform:translateY(-2px); }
        .d-icon { width:40px; height:40px; background:#1A1A1A; border-radius:10px; display:flex; align-items:center; justify-content:center; color:#F0EBE3; font-size:16px; margin-bottom:16px; }
        .d-num { font-family:'Cormorant Garamond',serif; font-size:40px; color:#1A1A1A; font-weight:500; margin-bottom:4px; }
        .d-label { font-size:12px; color:rgba(26,26,26,0.35); }
      `}</style>

      <nav className="s-nav">
        <Link to="/" className="s-logo">
          <div className="s-logo-icon">📚</div>
          <div className="s-logo-text">Mesuesi<em style={{color:"#8B6914",fontStyle:"italic"}}>IM</em></div>
        </Link>
        <div className="s-nav-links">
          <Link to="/teachers" className="s-nav-link">Mesuesit</Link>
          <Link to="/how-it-works" className="s-nav-how">Si funksionon</Link>
          <button onClick={handleLogout} style={{background:"none",border:"none",cursor:"pointer",color:"rgba(26,26,26,0.4)",fontSize:13,display:"flex",alignItems:"center",gap:6,fontFamily:"Inter"}}>
            <LogoutOutlined /> Dil
          </button>
        </div>
      </nav>

      <div style={{maxWidth:1100,margin:"0 auto",padding:"60px 56px"}}>
        <motion.div initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} transition={{duration:0.7}}>
          <div className="s-eyebrow">Dashboard</div>
          <div style={{fontFamily:"'Cormorant Garamond',serif",fontSize:52,fontWeight:300,letterSpacing:-1,marginBottom:8}}>
            Mire se erdhe,<br/><em style={{fontStyle:"italic",color:"#8B6914"}}>{user?.name}</em>
          </div>
          <p style={{color:"rgba(26,26,26,0.35)",fontSize:14,marginBottom:48}}>
            Roli: {user?.role==="student"?"Nxenes / Prind":"Mesues"}
          </p>
        </motion.div>

        <motion.div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:16,marginBottom:48}} initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} transition={{duration:0.7,delay:0.2}}>
          <div className="d-stat"><div className="d-icon"><CalendarOutlined /></div><div className="d-num">0</div><div className="d-label">Rezervime aktive</div></div>
          <div className="d-stat"><div className="d-icon"><BookOutlined /></div><div className="d-num">0</div><div className="d-label">Ore te mesuara</div></div>
          <div className="d-stat"><div className="d-icon"><HeartOutlined /></div><div className="d-num">0</div><div className="d-label">Mesues te preferuar</div></div>
        </motion.div>

        <motion.div initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} transition={{duration:0.7,delay:0.35}}>
          <div style={{fontFamily:"'Cormorant Garamond',serif",fontSize:28,fontWeight:300,marginBottom:20}}>
            Rezervimet <em style={{fontStyle:"italic",color:"#8B6914"}}>tuaja</em>
          </div>
          <div style={{background:"white",border:"1px solid rgba(0,0,0,0.07)",borderRadius:14,padding:48,textAlign:"center"}}>
            <p style={{color:"rgba(26,26,26,0.3)",fontSize:14,marginBottom:20}}>Nuk ke asnje rezervim ende.</p>
            <Link to="/teachers" className="s-btn-dark">Gjej nje mesues <ArrowRightOutlined /></Link>
          </div>
        </motion.div>
      </div>

      <footer className="s-footer">
        <span style={{fontFamily:"'Cormorant Garamond',serif",fontSize:17}}>Mesuesi<em style={{color:"#8B6914",fontStyle:"italic"}}>IM</em></span>
        <span style={{fontSize:11,color:"rgba(26,26,26,0.22)"}}>2025 MesuesiIM</span>
      </footer>
    </div>
  )
}