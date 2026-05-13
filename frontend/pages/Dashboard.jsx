import { useAuth } from '../context/AuthContext'
import { useNavigate } from 'react-router-dom'

export default function Dashboard() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  const handleLogout = async () => {
    await logout()
    navigate('/')
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-white border-b border-gray-100 px-12 py-4 flex items-center justify-between">
        <div className="text-xl font-bold text-gray-900">Mësuesi<span className="text-yellow-500">IM</span></div>
        <button onClick={handleLogout} className="text-sm text-gray-500 hover:text-gray-900">Dil</button>
      </nav>

      <div className="max-w-4xl mx-auto px-6 py-12">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">
          Mirë se erdhe, {user?.name}! 👋
        </h1>
        <p className="text-gray-500 mb-8">Roli yt: <span className="font-medium capitalize">{user?.role}</span></p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white border border-gray-100 rounded-2xl p-6">
            <div className="text-sm text-gray-400 mb-1">Rezervimet</div>
            <div className="text-3xl font-bold text-gray-900">0</div>
          </div>
          <div className="bg-white border border-gray-100 rounded-2xl p-6">
            <div className="text-sm text-gray-400 mb-1">Orët e mësuara</div>
            <div className="text-3xl font-bold text-gray-900">0</div>
          </div>
          <div className="bg-white border border-gray-100 rounded-2xl p-6">
            <div className="text-sm text-gray-400 mb-1">Mësuesit e preferuar</div>
            <div className="text-3xl font-bold text-gray-900">0</div>
          </div>
        </div>
      </div>
    </div>
  )
}