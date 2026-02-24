import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import axios from 'axios'
import { useAdminAuth } from './AdminAuthContext'

export default function AdminBlogList() {
  const { token } = useAdminAuth()
  const [posts, setPosts]       = useState([])
  const [loading, setLoading]   = useState(true)
  const [busqueda, setBusqueda] = useState('')

  const headers = { Authorization: `Bearer ${token}` }

  useEffect(() => {
    axios.get('/api/admin/blog', { headers })
      .then(res => setPosts(res.data.posts || []))
      .finally(() => setLoading(false))
  }, [])

  const togglePublicado = async (id, publicado) => {
    await axios.patch(`/api/admin/blog/${id}/publicado`, { publicado: publicado ? 0 : 1 }, { headers })
    setPosts(prev => prev.map(p => p.id === id ? { ...p, publicado: publicado ? 0 : 1 } : p))
  }

  const eliminar = async (id) => {
    if (!window.confirm('¿Eliminar este post?')) return
    await axios.delete(`/api/admin/blog/${id}`, { headers })
    setPosts(prev => prev.filter(p => p.id !== id))
  }

  const filtrados = posts.filter(p =>
    p.titulo.toLowerCase().includes(busqueda.toLowerCase()) ||
    (p.categoria || '').toLowerCase().includes(busqueda.toLowerCase())
  )

  const publicados  = posts.filter(p => p.publicado).length
  const borradores  = posts.filter(p => !p.publicado).length

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="text-2xl font-bold text-accent-800">Blog</h2>
          <p className="text-accent-500 text-sm">
            {publicados} publicados · <span className="text-gray-500">{borradores} borradores</span>
          </p>
        </div>
        <div className="flex gap-2 flex-wrap">
          <div className="relative">
            <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            <input
              type="text"
              value={busqueda}
              onChange={e => setBusqueda(e.target.value)}
              placeholder="Buscar..."
              className="pl-9 input-field text-sm py-2 w-48"
            />
          </div>
          <Link
            to="/admin/blog/nuevo"
            className="flex items-center gap-2 bg-gradient-brand text-white text-sm font-medium px-4 py-2 rounded-lg hover:shadow-md transition-all"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
            Nuevo post
          </Link>
        </div>
      </div>

      {loading ? (
        <div className="flex justify-center py-20">
          <div className="w-10 h-10 border-4 border-brand-mid border-t-transparent rounded-full animate-spin" />
        </div>
      ) : filtrados.length === 0 ? (
        <div className="bg-white rounded-xl shadow-sm p-12 text-center text-accent-400">
          No hay posts todavía.{' '}
          <Link to="/admin/blog/nuevo" className="text-brand-dark hover:underline font-medium">
            Crea el primero
          </Link>
        </div>
      ) : (
        <div className="bg-white rounded-xl shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-gray-50 border-b border-gray-100">
                <tr>
                  {['Título', 'Categoría', 'Vistas', 'Estado', 'Fecha', 'Acciones'].map(h => (
                    <th key={h} className="text-left px-4 py-3 text-accent-600 font-medium text-xs uppercase tracking-wide">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {filtrados.map(p => (
                  <tr key={p.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-4 py-3 font-medium text-accent-800 max-w-xs">
                      <p className="truncate">{p.titulo}</p>
                      <p className="text-xs text-accent-400 truncate">/blog/{p.slug}</p>
                    </td>
                    <td className="px-4 py-3 text-accent-600 whitespace-nowrap">
                      {p.categoria ? (
                        <span className="text-xs px-2 py-1 bg-blue-50 text-blue-700 rounded-full font-medium">
                          {p.categoria}
                        </span>
                      ) : '—'}
                    </td>
                    <td className="px-4 py-3 text-accent-500 text-center">{p.vistas ?? 0}</td>
                    <td className="px-4 py-3">
                      <span className={`text-xs px-2 py-1 rounded-full font-medium ${p.publicado ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-500'}`}>
                        {p.publicado ? 'Publicado' : 'Borrador'}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-accent-500 whitespace-nowrap text-xs">
                      {new Date(p.fecha_publicacion || p.creado_en).toLocaleDateString('es-CO')}
                    </td>
                    <td className="px-4 py-3 whitespace-nowrap">
                      <div className="flex gap-1">
                        {/* Toggle publicado */}
                        <button
                          onClick={() => togglePublicado(p.id, p.publicado)}
                          title={p.publicado ? 'Despublicar' : 'Publicar'}
                          className={`p-1.5 rounded-lg transition-colors ${p.publicado ? 'text-yellow-600 hover:bg-yellow-50' : 'text-green-600 hover:bg-green-50'}`}
                        >
                          {p.publicado ? (
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21" />
                            </svg>
                          ) : (
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                            </svg>
                          )}
                        </button>
                        {/* Editar */}
                        <Link
                          to={`/admin/blog/editar/${p.id}`}
                          title="Editar"
                          className="p-1.5 text-brand-dark hover:bg-blue-50 rounded-lg transition-colors"
                        >
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                          </svg>
                        </Link>
                        {/* Eliminar */}
                        <button
                          onClick={() => eliminar(p.id)}
                          title="Eliminar"
                          className="p-1.5 text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                        >
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                          </svg>
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  )
}
