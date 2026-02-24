import { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import axios from 'axios'

export default function BlogPost() {
  const { slug } = useParams()
  const [post, setPost]     = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError]   = useState(false)

  useEffect(() => {
    setLoading(true)
    setError(false)
    axios.get(`/api/blog/${slug}`)
      .then(res => setPost(res.data?.post || null))
      .catch(() => setError(true))
      .finally(() => setLoading(false))
  }, [slug])

  if (loading) {
    return (
      <div className="pt-16 md:pt-20 min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-brand-mid border-t-transparent rounded-full animate-spin mx-auto mb-4" />
          <p className="text-accent-600">Cargando artículo...</p>
        </div>
      </div>
    )
  }

  if (error || !post) {
    return (
      <div className="pt-16 md:pt-20 min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center max-w-md px-4">
          <div className="text-6xl mb-4">😕</div>
          <h1 className="text-2xl font-bold text-accent-800 mb-2">Artículo no encontrado</h1>
          <p className="text-accent-600 mb-6">El artículo que buscas no existe o ha sido eliminado.</p>
          <Link to="/blog" className="btn-primary inline-block">
            Volver al Blog
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="pt-16 md:pt-20">
      {/* Breadcrumb */}
      <div className="bg-white border-b border-gray-100">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex items-center gap-2 text-sm text-accent-600">
          <Link to="/" className="hover:text-brand-dark transition-colors">Inicio</Link>
          <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
          <Link to="/blog" className="hover:text-brand-dark transition-colors">Blog</Link>
          <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
          <span className="text-accent-800 font-medium truncate max-w-xs">{post.titulo}</span>
        </div>
      </div>

      <article className="py-16 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <header className="bg-white rounded-2xl shadow-sm p-8 mb-8">
            {post.categoria && (
              <span className="inline-block bg-blue-50 text-brand-dark text-xs font-semibold px-3 py-1 rounded-full mb-4">
                {post.categoria}
              </span>
            )}
            <h1 className="text-3xl md:text-4xl font-bold text-accent-900 mb-4 leading-tight">
              {post.titulo}
            </h1>
            <div className="flex flex-wrap items-center gap-4 text-sm text-accent-600 border-t border-gray-100 pt-4 mt-4">
              <div className="flex items-center gap-2">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
                <span>{post.autor || 'Equipo Asiste ING'}</span>
              </div>
              <div className="flex items-center gap-2">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
                <span>
                  {new Date(post.fecha_publicacion).toLocaleDateString('es-CO', {
                    year: 'numeric', month: 'long', day: 'numeric'
                  })}
                </span>
              </div>
            </div>
          </header>

          {/* Featured image */}
          {post.imagen && (
            <div className="rounded-2xl overflow-hidden shadow-lg mb-8">
              <img
                src={post.imagen}
                alt={post.titulo}
                className="w-full h-64 md:h-96 object-cover"
                onError={(e) => { e.target.parentElement.style.display = 'none' }}
              />
            </div>
          )}

          {/* Content */}
          <div className="bg-white rounded-2xl shadow-sm p-8 mb-8">
            <div
              className="prose prose-lg max-w-none text-accent-700 leading-relaxed"
              style={{ lineHeight: 1.8 }}
              dangerouslySetInnerHTML={{ __html: post.contenido }}
            />
          </div>

          {/* Back */}
          <div className="flex justify-between items-center">
            <Link
              to="/blog"
              className="flex items-center gap-2 text-brand-dark font-semibold hover:-translate-x-1 transition-transform duration-200"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
              Volver al Blog
            </Link>
            <div className="flex gap-3">
              <span className="text-sm text-accent-600">Compartir:</span>
              <a
                href={`https://wa.me/?text=${encodeURIComponent(post.titulo + ' - ' + window.location.href)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-green-600 hover:text-green-700 transition-colors"
                aria-label="Compartir por WhatsApp"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                </svg>
              </a>
            </div>
          </div>
        </div>
      </article>
    </div>
  )
}
