import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import axios from 'axios'
import { useAdminAuth } from './AdminAuthContext'
import BlogBloquesEditor from './BlogBloquesEditor'
import { bloquesParaApi, htmlABloques, nuevoBloque } from './blogBloques'

const categorias = ['BPO', 'Soporte Técnico', 'Ventas', 'Tendencias', 'Recursos Humanos', 'Noticias']

function slugify(text) {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9\s-]/g, '')
    .trim()
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
}

const EMPTY = {
  titulo:    '',
  slug:      '',
  categoria: '',
  resumen:   '',
  imagen:    '',
  publicado: false,
}

export default function AdminBlogEditor() {
  const { token } = useAdminAuth()
  const navigate  = useNavigate()
  const { id }    = useParams()
  const esNuevo   = !id

  const [form, setForm]             = useState(EMPTY)
  const [bloques, setBloques]       = useState(() => [nuevoBloque('parrafo')])
  const [subidas, setSubidas]       = useState(0) // subidas de imágenes en curso dentro de los bloques
  const [slugManual, setSlugManual] = useState(false)
  const [loading, setLoading]       = useState(!esNuevo)
  const [saving, setSaving]         = useState(false)
  const [error, setError]           = useState('')
  const [uploading, setUploading]   = useState(false)
  const [uploadError, setUploadError] = useState('')

  const headers = { Authorization: `Bearer ${token}` }

  const handleImagenFile = async (e) => {
    const file = e.target.files?.[0]
    if (!file) return
    setUploadError('')
    setUploading(true)
    try {
      const data = new FormData()
      data.append('imagen', file)
      const res = await axios.post('/api/admin/upload', data, {
        headers: { ...headers, 'Content-Type': 'multipart/form-data' },
      })
      set('imagen', res.data.url)
    } catch (err) {
      setUploadError(err.response?.data?.mensaje || 'Error al subir la imagen')
    } finally {
      setUploading(false)
      e.target.value = ''
    }
  }

  useEffect(() => {
    if (!esNuevo) {
      axios.get(`/api/admin/blog/${id}`, { headers })
        .then(res => {
          const p = res.data.post
          setForm({
            titulo:    p.titulo      || '',
            slug:      p.slug        || '',
            categoria: p.categoria   || '',
            resumen:   p.resumen     || '',
            imagen:    p.imagen      || '',
            publicado: Boolean(p.publicado),
          })
          setBloques(htmlABloques(p.contenido))
          setSlugManual(true)
        })
        .catch(() => navigate('/admin/blog'))
        .finally(() => setLoading(false))
    }
  }, [id])

  const set = (field, value) => {
    setForm(prev => {
      const next = { ...prev, [field]: value }
      if (field === 'titulo' && !slugManual) {
        next.slug = slugify(value)
      }
      return next
    })
  }

  const handleSlugChange = (value) => {
    setSlugManual(true)
    setForm(prev => ({ ...prev, slug: slugify(value) }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    if (!form.titulo.trim())    { setError('El título es obligatorio');    return }
    if (!form.slug.trim())      { setError('El slug es obligatorio');      return }
    const bloquesFinales = bloquesParaApi(bloques)
    if (!bloquesFinales.length) { setError('El contenido es obligatorio'); return }
    if (uploading || subidas)   { setError('Espera a que terminen de subir las imágenes'); return }

    setSaving(true)
    try {
      const payload = {
        titulo:    form.titulo,
        slug:      form.slug,
        categoria: form.categoria,
        resumen:   form.resumen,
        bloques:   bloquesFinales,
        imagen:    form.imagen,
        publicado: form.publicado ? 1 : 0,
      }

      if (esNuevo) {
        await axios.post('/api/admin/blog', payload, { headers })
      } else {
        await axios.put(`/api/admin/blog/${id}`, payload, { headers })
      }
      navigate('/admin/blog')
    } catch (err) {
      setError(err.response?.data?.mensaje || 'Error al guardar')
    } finally {
      setSaving(false)
    }
  }

  if (loading) return (
    <div className="flex justify-center py-20">
      <div className="w-10 h-10 border-4 border-brand-mid border-t-transparent rounded-full animate-spin" />
    </div>
  )

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-center gap-3">
        <button
          onClick={() => navigate('/admin/blog')}
          className="p-2 rounded-lg text-accent-500 hover:bg-gray-100 transition-colors"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
        </button>
        <div>
          <h2 className="text-2xl font-bold text-accent-800">
            {esNuevo ? 'Nuevo post' : 'Editar post'}
          </h2>
          <p className="text-accent-500 text-sm">
            {esNuevo ? 'Crea un nuevo artículo para el blog' : 'Modifica el artículo'}
          </p>
        </div>
      </div>

      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 rounded-lg p-3 text-sm flex items-center gap-2">
          <svg className="w-4 h-4 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-5">
        <div className="bg-white rounded-xl shadow-sm p-6 space-y-5">

          {/* Título */}
          <div>
            <label className="block text-sm font-medium text-accent-700 mb-1">
              Título <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              value={form.titulo}
              onChange={e => set('titulo', e.target.value)}
              placeholder="Título del artículo"
              className="input-field"
            />
          </div>

          {/* Slug */}
          <div>
            <label className="block text-sm font-medium text-accent-700 mb-1">
              Slug (URL) <span className="text-red-500">*</span>
            </label>
            <div className="flex items-center gap-2">
              <span className="text-accent-400 text-sm shrink-0">/blog/</span>
              <input
                type="text"
                value={form.slug}
                onChange={e => handleSlugChange(e.target.value)}
                placeholder="mi-articulo"
                className="input-field flex-1"
              />
            </div>
          </div>

          {/* Categoría */}
          <div>
            <label className="block text-sm font-medium text-accent-700 mb-1">Categoría</label>
            <select
              value={form.categoria}
              onChange={e => set('categoria', e.target.value)}
              className="input-field"
            >
              <option value="">Sin categoría</option>
              {categorias.map(c => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>

          {/* Resumen */}
          <div>
            <label className="block text-sm font-medium text-accent-700 mb-1">Resumen</label>
            <textarea
              value={form.resumen}
              onChange={e => set('resumen', e.target.value)}
              rows={2}
              placeholder="Breve descripción (aparece en la lista del blog)"
              className="input-field resize-none"
            />
          </div>

          {/* Imagen */}
          <div>
            <label className="block text-sm font-medium text-accent-700 mb-1">Imagen de portada</label>

            {form.imagen && (
              <div className="relative mb-2">
                <img
                  src={form.imagen}
                  alt="Preview"
                  className="h-36 w-full object-cover rounded-lg border border-gray-200"
                  onError={e => e.target.style.display = 'none'}
                />
                <button
                  type="button"
                  onClick={() => set('imagen', '')}
                  className="absolute top-2 right-2 bg-white/90 text-red-600 text-xs font-medium px-2 py-1 rounded-md shadow hover:bg-white"
                >
                  Quitar
                </button>
              </div>
            )}

            <input
              type="file"
              accept="image/jpeg,image/png,image/webp,image/gif"
              onChange={handleImagenFile}
              disabled={uploading}
              className="input-field"
            />
            {uploading && <p className="text-accent-500 text-xs mt-1">Subiendo imagen...</p>}
            {uploadError && <p className="text-red-500 text-xs mt-1">{uploadError}</p>}
            <p className="text-xs text-accent-400 mt-1">JPG, PNG, WEBP o GIF. Máximo 100MB.</p>
          </div>
        </div>

        {/* Contenido */}
        <div className="bg-white rounded-xl shadow-sm p-6">
          <h3 className="text-sm font-medium text-accent-700 mb-1">
            Contenido <span className="text-red-500">*</span>
          </h3>
          <p className="text-xs text-accent-600 mb-3">
            Arma el artículo por bloques, en el orden en que se leerá. Usa **texto** para negrita
            y [texto](https://...) para enlaces.
          </p>
          <BlogBloquesEditor
            bloques={bloques}
            setBloques={setBloques}
            token={token}
            onSubiendo={n => setSubidas(prev => prev + n)}
          />
        </div>

        {/* Footer: publicar + guardar */}
        <div className="bg-white rounded-xl shadow-sm p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <label className="flex items-center gap-3 cursor-pointer select-none">
            <div className="relative">
              <input
                type="checkbox"
                className="sr-only peer"
                checked={form.publicado}
                onChange={e => set('publicado', e.target.checked)}
              />
              <div className="w-11 h-6 bg-gray-200 peer-checked:bg-brand-mid rounded-full transition-colors" />
              <div className="absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full shadow peer-checked:translate-x-5 transition-transform" />
            </div>
            <span className="text-sm font-medium text-accent-700">
              {form.publicado ? 'Publicado' : 'Guardar como borrador'}
            </span>
          </label>

          <div className="flex gap-3 w-full sm:w-auto">
            <button
              type="button"
              onClick={() => navigate('/admin/blog')}
              className="flex-1 sm:flex-none px-5 py-2.5 rounded-lg border border-gray-200 text-accent-600 text-sm font-medium hover:bg-gray-50 transition-colors"
            >
              Cancelar
            </button>
            <button
              type="submit"
              disabled={saving || uploading || subidas > 0}
              className="flex-1 sm:flex-none px-6 py-2.5 rounded-lg bg-gradient-brand text-white text-sm font-semibold hover:shadow-md transition-all disabled:opacity-60"
            >
              {saving ? 'Guardando...' : uploading || subidas > 0 ? 'Subiendo imágenes...' : esNuevo ? 'Crear post' : 'Guardar cambios'}
            </button>
          </div>
        </div>
      </form>
    </div>
  )
}
