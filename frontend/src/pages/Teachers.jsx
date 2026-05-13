import { useState, useEffect } from "react"
import { Link } from "react-router-dom"
import { teacherService } from "../services/api"
import { motion } from "framer-motion"
import { SearchOutlined, StarFilled, VideoCameraOutlined, EnvironmentOutlined, ArrowRightOutlined } from "@ant-design/icons"

export default function Teachers() {
  const [teachers, setTeachers] = useState([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState("")

  useEffect(() => {
    teacherService.getAll().then(r=>setTeachers(r.data)).catch(console.error).finally(()=>setLoading(false))
  }, [])

  const filtered = teachers.filter(t =>
    t.subject?.toLowerCase().includes(search.toLowerCase()) ||
    t.user?.name?.toLowerCase().includes(search.toLowerCase())
  )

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

        .t-grid { display:grid; grid-template-columns:repeat(3,1fr); gap:16px; }
        .t-card { background:white; border:1px solid rgba(0,0,0,0.07); border-radius:14px; padding:24px; transition:all 0.3s; }
        .t-card:hover { border-color:rgba(139,105,20,0.3); transform:translateY(-3px); box-shadow:0 12px 32px rgba(0,0,0,0.08); }
        .t-avatar { width:48px; height:48px; border-radius:50%; background:#1A1A1A; display:flex; align-items:center; justify-content:center; font-family:'Cormorant Garamond',serif; font-size:20px; color:#F0EBE3; font-weight:500; flex-shrink:0; }
        .t-btn { background:#1A1A1A; color:#F0EBE3; padding:8px 18px; border-radius:6px; font-size:12px; font-weight:500; transition:all 0.2s; }
        .t-btn:hover { background:#333; }
        .t-tag { background:rgba(0,0,0,0.05); color:rgba(26,26,26,0.5); font-size:11px; padding:3px 10px; border-radius:20px; display:inline-flex; align-items:center; gap:4px; }
        .search-wrap { position:relative; max-width:480px; margin-bottom:48px; }
        .search-icon { position:absolute; left:16px; top:50%; transform:translateY(-50%); color:rgba(26,26,26,0.3); }
        .search-inp { width:100%; background:white; border:1px solid rgba(0,0,0,0.1); border-radius:8px; padding:13px 16px 13px 44px; font-size:14px; color:#1A1A1A; font-family:'Inter',sans-serif; outline:none; }
        .search-inp:focus { border-color:#8B6914; }
        .search-inp::placeholder { color:rgba(26,26,26,0.3); }
      `}</style>

      <nav className="s-nav">
        <Link to="/" className="s-logo">
          <div className="s-logo-icon">📚</div>
          <div className="s-logo-text">Mesuesi<em style={{color:"#8B6914",fontStyle:"italic"}}>IM</em></div>
        </Link>
        <div className="s-nav-links">
          <Link to="/how-it-works" className="s-nav-how">Si funksionon</Link>
          <Link to="/login" className="s-nav-link">Hyr</Link>
          <Link to="/register" className="s-nav-btn">Regjistrohu</Link>
        </div>
      </nav>

      <div style={{maxWidth:1200,margin:"0 auto",padding:"60px 56px"}}>
        <motion.div initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} transition={{duration:0.7}}>
          <div className="s-eyebrow">Eksploroni</div>
          <div style={{fontFamily:"'Cormorant Garamond',serif",fontSize:52,fontWeight:300,letterSpacing:-1,marginBottom:8}}>
            Mesuesit <em style={{fontStyle:"italic",color:"#8B6914"}}>tane</em>
          </div>
          <p style={{color:"rgba(26,26,26,0.4)",fontSize:14,marginBottom:40}}>Gjej mesuesin e duhur per nevojat tuaja</p>
          <div className="search-wrap">
            <SearchOutlined className="search-icon" />
            <input className="search-inp" placeholder="Kerko lenden ose mesuesin..." value={search} onChange={e=>setSearch(e.target.value)} />
          </div>
        </motion.div>

        {loading ? (
          <p style={{color:"rgba(26,26,26,0.3)"}}>Duke ngarkuar...</p>
        ) : filtered.length === 0 ? (
          <p style={{color:"rgba(26,26,26,0.3)"}}>Nuk u gjet asnje mesues.</p>
        ) : (
          <div className="t-grid">
            {filtered.map((t,i)=>(
              <motion.div key={t.id} initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} transition={{duration:0.5,delay:i*0.07}}>
                <div className="t-card">
                  <div style={{display:"flex",alignItems:"center",gap:14,marginBottom:16}}>
                    <div className="t-avatar">{t.user?.name?.charAt(0)}</div>
                    <div>
                      <div style={{fontSize:15,fontWeight:500,color:"#1A1A1A",marginBottom:2}}>{t.user?.name}</div>
                      <div style={{fontSize:12,color:"rgba(26,26,26,0.4)"}}>{t.subject}</div>
                    </div>
                  </div>
                  <div style={{display:"flex",alignItems:"center",gap:4,fontSize:12,color:"#8B6914",marginBottom:12}}>
                    <StarFilled /> {t.rating||"4.9"} vleresim
                  </div>
                  <div style={{display:"flex",gap:6,flexWrap:"wrap",marginBottom:16}}>
                    {t.online&&<span className="t-tag"><VideoCameraOutlined/>Online</span>}
                    {t.location&&<span className="t-tag"><EnvironmentOutlined/>{t.location}</span>}
                  </div>
                  <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",paddingTop:16,borderTop:"1px solid rgba(0,0,0,0.06)"}}>
                    <div style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 20, fontWeight: 500 }}>{t.price_per_hour}L <small style={{ fontFamily: "Inter", fontSize: 11, fontWeight: 400, color: "rgba(26,26,26,0.4)" }}>/ore</small></div>
                    <Link to="/register" className="t-btn">Rezervo</Link>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
      <footer className="s-footer">
        <span style={{fontFamily:"'Cormorant Garamond',serif",fontSize:17}}>Mesuesi<em style={{color:"#8B6914",fontStyle:"italic"}}>IM</em></span>
        <span style={{fontSize:11,color:"rgba(26,26,26,0.22)"}}>2025 MesuesiIM</span>
      </footer>
    </div>
  )
}