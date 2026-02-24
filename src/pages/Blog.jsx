import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import axios from 'axios'

function PostCard({ post }) {
  return (
    <article className="card group overflow-hidden p-0">
      {post.imagen && (
        <div className="overflow-hidden h-48">
          <img
            src={post.imagen}
            alt={post.titulo}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            onError={(e) => { e.target.parentElement.style.display = 'none' }}
          />
        </div>
      )}
      <div className="p-6">
        <div className="flex items-center gap-3 mb-3">
          {post.categoria && (
            <span className="bg-blue-50 text-brand-dark text-xs font-semibold px-3 py-1 rounded-full">
              {post.categoria}
            </span>
          )}
          <span className="text-accent-600 text-xs">
            {new Date(post.fecha_publicacion).toLocaleDateString('es-CO', { year: 'numeric', month: 'long', day: 'numeric' })}
          </span>
        </div>
        <h2 className="font-bold text-xl text-accent-800 mb-2 group-hover:text-brand-dark transition-colors line-clamp-2">
          {post.titulo}
        </h2>
        <p className="text-accent-600 text-sm leading-relaxed mb-4 line-clamp-3">
          {post.resumen}
        </p>
        <Link
          to={`/blog/${post.slug}`}
          className="inline-flex items-center gap-2 text-brand-dark font-semibold text-sm hover:gap-3 transition-all duration-200"
        >
          Leer artículo
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </Link>
      </div>
    </article>
  )
}

const categorias = ['Todos', 'Contact Center', 'Ventas', 'Soporte Técnico', 'Talento Humano', 'BPO', 'Tendencias']

export default function Blog() {
  const [posts, setPosts]               = useState([])
  const [loading, setLoading]           = useState(true)
  const [categoriaActiva, setCatActiva] = useState('Todos')
  const [busqueda, setBusqueda]         = useState('')

  useEffect(() => {
    axios.get('/api/blog')
      .then(res => setPosts(res.data?.posts || []))
      .catch(() => setPosts([]))
      .finally(() => setLoading(false))
  }, [])

  const postsFiltrados = posts.filter(p => {
    const catOk   = categoriaActiva === 'Todos' || p.categoria === categoriaActiva
    const textOk  = p.titulo.toLowerCase().includes(busqueda.toLowerCase()) ||
                    p.resumen?.toLowerCase().includes(busqueda.toLowerCase())
    return catOk && textOk
  })

  return (
    <div className="pt-16 md:pt-20">

      {/* Hero */}
      <section
        className="relative py-24"
        style={{ background: 'linear-gradient(135deg, #1B4899 0%, #00AED2 50%, #00A6F4 100%)' }}
      >
        <div className="absolute inset-0 opacity-5">
          <div className="absolute inset-0" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '32px 32px' }} />
        </div>
        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="inline-block bg-white/20 text-white text-sm font-medium px-4 py-1.5 rounded-full mb-4">
            Conocimiento
          </span>
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">Blog</h1>
          <p className="text-white/90 text-lg max-w-2xl mx-auto">
            Tendencias, consejos y noticias del sector BPO, Contact Center y Talento Humano.
          </p>
        </div>
      </section>

      {/* Filtros */}
      <section className="bg-white border-b border-gray-100 sticky top-16 md:top-20 z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col sm:flex-row gap-4">
          {/* Búsqueda */}
          <div className="relative flex-grow max-w-sm">
            <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            <input
              type="text"
              value={busqueda}
              onChange={e => setBusqueda(e.target.value)}
              placeholder="Buscar artículos..."
              className="pl-9 input-field text-sm py-2"
            />
          </div>
          {/* Categorías */}
          <div className="flex gap-2 overflow-x-auto pb-1">
            {categorias.map(cat => (
              <button
                key={cat}
                onClick={() => setCatActiva(cat)}
                className={`flex-shrink-0 px-4 py-1.5 rounded-full text-sm font-medium transition-all duration-200 ${
                  categoriaActiva === cat
                    ? 'bg-gradient-brand text-white'
                    : 'bg-gray-100 text-accent-700 hover:bg-gray-200'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Posts */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[1, 2, 3, 4, 5, 6].map(i => (
                <div key={i} className="bg-white rounded-xl overflow-hidden shadow-md animate-pulse">
                  <div className="h-48 bg-gray-200" />
                  <div className="p-6 space-y-3">
                    <div className="h-3 bg-gray-200 rounded w-1/3" />
                    <div className="h-5 bg-gray-200 rounded" />
                    <div className="h-4 bg-gray-200 rounded w-5/6" />
                    <div className="h-4 bg-gray-200 rounded w-4/6" />
                  </div>
                </div>
              ))}
            </div>
          ) : postsFiltrados.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {postsFiltrados.map(post => (
                <PostCard key={post.id} post={post} />
              ))}
            </div>
          ) : (
            <div className="text-center py-20">
              <div className="text-6xl mb-4">📝</div>
              <h3 className="text-xl font-bold text-accent-800 mb-2">No hay artículos disponibles</h3>
              <p className="text-accent-600">
                {busqueda || categoriaActiva !== 'Todos'
                  ? 'Prueba con otros filtros de búsqueda.'
                  : 'Pronto publicaremos contenido relevante para ti.'}
              </p>
              {(busqueda || categoriaActiva !== 'Todos') && (
                <button
                  onClick={() => { setBusqueda(''); setCatActiva('Todos') }}
                  className="mt-4 text-brand-dark font-semibold hover:underline"
                >
                  Limpiar filtros
                </button>
              )}
            </div>
          )}
        </div>
      </section>
    </div>
  )
}
