import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { teacherService } from '../services/api'

export default function Teachers() {
  const [teachers, setTeachers] = useState([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')

  useEffect(() => {
    teacherService.getAll()
      .then(res => setTeachers(res.data))
      .catch(console.error)
      .finally(() => setLoading(false))
  }, [])

  const filtered = teachers.filter(t =>
    t.subject?.toLowerCase().includes(search.toLowerCase()) ||
    t.user?.name?.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-white border-b border-gray-100 px-12 py-4 flex items-center justify-between">
        <Link to="/" className="text-xl font-bold text-gray-900">Mësuesi<span className="text-yellow-500">IM</span></Link>
        <div className="flex gap-4">
          <Link to="/login" className="text-sm text-gray-500 hover:text-gray-900">Hyr</Link>
          <Link to="/register" className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm hover:bg-blue-700">Regjistrohu</Link>
        </div>
      </nav>

      <div className="max-w-6xl mx-auto px-6 py-12">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Mësuesit tanë</h1>
        <p className="text-gray-500 mb-8">Gjej mësuesin e duhur për nevojat tuaja</p>

        <input
          type="text"
          placeholder="Kërko lëndën ose mësuesin..."
          className="w-full max-w-md border border-gray-200 rounded-lg px-4 py-2.5 text-sm mb-8 focus:outline-none focus:ring-2 focus:ring-blue-500"
          value={search}
          onChange={e => setSearch(e.target.value)}
        />

        {loading ? (
          <p className="text-gray-400">Duke ngarkuar...</p>
        ) : filtered.length === 0 ? (
          <p className="text-gray-400">Nuk u gjet asnjë mësues.</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map(teacher => (
              <div key={teacher.id} className="bg-white border border-gray-100 rounded-2xl p-6 hover:shadow-md transition">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-bold text-lg">
                    {teacher.user?.name?.charAt(0)}
                  </div>
                  <div>
                    <div className="font-medium text-gray-900">{teacher.user?.name}</div>
                    <div className="text-sm text-gray-500">{teacher.subject}</div>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <div className="text-lg font-bold text-gray-900">{teacher.price_per_hour}L <span className="text-sm font-normal text-gray-400">/orë</span></div>
                  <Link to="/register" className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm hover:bg-blue-700">
                    Rezervo
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}