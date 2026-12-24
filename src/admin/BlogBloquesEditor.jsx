import { useRef, useState } from 'react'
import axios from 'axios'
import { bloqueVacio, nuevoBloque } from './blogBloques'

const TIPOS = [
  { tipo: 'parrafo',   nombre: 'Párrafo' },
  { tipo: 'imagenes',  nombre: 'Imágenes' },
  { tipo: 'subtitulo', nombre: 'Subtítulo' },
  { tipo: 'lista',     nombre: 'Lista' },
]
const nombreDe = tipo => TIPOS.find(t => t.tipo === tipo).nombre

const POSICIONES = [
  { valor: 'completa',  nombre: 'Ancho completo' },
  { valor: 'izquierda', nombre: 'Izquierda, con texto al lado' },
  { valor: 'derecha',   nombre: 'Derecha, con texto al lado' },
]

const btnMini = 'px-2 py-1 rounded-md text-xs font-medium text-accent-600 hover:bg-gray-100 disabled:opacity-30 disabled:hover:bg-transparent transition-colors'

function mover(lista, desde, hasta) {
  const copia = [...lista]
  copia.splice(hasta, 0, ...copia.splice(desde, 1))
  return copia
}

function Insertar({ onInsertar }) {
  return (
    <div className="flex flex-wrap items-center gap-2 py-2">
      <span className="text-xs text-accent-600">Agregar aquí:</span>
      {TIPOS.map(t => (
        <button
          key={t.tipo}
          type="button"
          onClick={() => onInsertar(t.tipo)}
          className="px-3 py-1 rounded-full border border-dashed border-gray-300 text-xs font-medium text-brand-dark hover:border-brand-mid hover:bg-blue-50 transition-colors"
        >
          + {t.nombre}
        </button>
      ))}
    </div>
  )
}

function BloqueImagenes({ bloque, onCambio, token, onSubiendo }) {
  const inputRef = useRef(null)
  const [subiendo, setSubiendo] = useState(false)
  const [error, setError]       = useState('')

  const subir = async (e) => {
    const archivos = [...(e.target.files || [])]
    e.target.value = ''
    if (!archivos.length) return
    setError('')
    setSubiendo(true)
    onSubiendo(1)
    const fallos = []
    for (const archivo of archivos) {
      try {
        const data = new FormData()
        data.append('imagen', archivo)
        const res = await axios.post('/api/admin/upload', data, {
          headers: { Authorization: `Bearer ${token}` },
        })
        onCambio(b => ({ ...b, imagenes: [...b.imagenes, { url: res.data.url, alt: '', pie: '' }] }))
      } catch (err) {
        fallos.push(`${archivo.name}: ${err.response?.data?.mensaje || 'error al subir'}`)
      }
    }
    setError(fallos.join(' · '))
    setSubiendo(false)
    onSubiendo(-1)
  }

  const editar = (i, campo, valor) => onCambio(b => ({
    ...b, imagenes: b.imagenes.map((img, j) => (j === i ? { ...img, [campo]: valor } : img)),
  }))

  return (
    <div className="space-y-3">
      {bloque.imagenes.map((img, i) => (
        <div key={`${img.url}-${i}`} className="flex flex-col sm:flex-row gap-3 border border-gray-200 rounded-lg p-3">
          <img src={img.url} alt={img.alt} className="w-full sm:w-40 h-28 object-cover rounded-md bg-gray-100" />
          <div className="flex-1 space-y-2">
            <input
              type="text"
              value={img.pie}
              onChange={e => editar(i, 'pie', e.target.value)}
              placeholder="Pie de foto (opcional, se ve debajo de la imagen)"
              aria-label="Pie de foto"
              className="input-field text-sm py-2"
            />
            <input
              type="text"
              value={img.alt}
              onChange={e => editar(i, 'alt', e.target.value)}
              placeholder="Descripción para buscadores y accesibilidad"
              aria-label="Descripción de la imagen"
              className="input-field text-sm py-2"
            />
            <div className="flex gap-1">
              {bloque.imagenes.length > 1 && (
                <>
                  <button type="button" className={btnMini} disabled={i === 0}
                    onClick={() => onCambio(b => ({ ...b, imagenes: mover(b.imagenes, i, i - 1) }))}>
                    ← Antes
                  </button>
                  <button type="button" className={btnMini} disabled={i === bloque.imagenes.length - 1}
                    onClick={() => onCambio(b => ({ ...b, imagenes: mover(b.imagenes, i, i + 1) }))}>
                    Después →
                  </button>
                </>
              )}
              <button type="button" className={`${btnMini} text-red-600`}
                onClick={() => onCambio(b => ({ ...b, imagenes: b.imagenes.filter((_, j) => j !== i) }))}>
                Quitar
              </button>
            </div>
          </div>
        </div>
      ))}

      <input
        ref={inputRef}
        type="file"
        multiple
        accept="image/jpeg,image/png,image/webp,image/gif"
        onChange={subir}
        className="hidden"
      />
      <button
        type="button"
        disabled={subiendo}
        onClick={() => inputRef.current.click()}
        className="w-full border-2 border-dashed border-gray-300 rounded-lg py-4 text-sm font-medium text-brand-dark hover:border-brand-mid hover:bg-blue-50 disabled:opacity-60 transition-colors"
      >
        {subiendo ? 'Subiendo...' : bloque.imagenes.length ? 'Agregar más imágenes' : 'Elegir una o varias imágenes'}
      </button>
      {error && <p role="alert" className="text-red-600 text-xs">{error}</p>}

      {bloque.imagenes.length === 1 && (
        <label className="flex flex-wrap items-center gap-2 text-sm text-accent-700">
          Posición
          <select
            value={bloque.posicion}
            onChange={e => onCambio(b => ({ ...b, posicion: e.target.value }))}
            className="border border-gray-300 rounded-lg px-3 py-1.5 text-sm"
          >
            {POSICIONES.map(p => <option key={p.valor} value={p.valor}>{p.nombre}</option>)}
          </select>
        </label>
      )}
      {bloque.imagenes.length > 1 && (
        <p className="text-xs text-accent-600">Varias imágenes se muestran juntas como galería.</p>
      )}
    </div>
  )
}

function CuerpoBloque({ bloque, onCambio, token, onSubiendo }) {
  const set = cambios => onCambio(b => ({ ...b, ...cambios }))

  if (bloque.tipo === 'imagenes') {
    return <BloqueImagenes bloque={bloque} onCambio={onCambio} token={token} onSubiendo={onSubiendo} />
  }
  if (bloque.tipo === 'subtitulo') {
    return (
      <div className="flex flex-col sm:flex-row gap-2">
        <input
          type="text"
          value={bloque.texto}
          onChange={e => set({ texto: e.target.value })}
          placeholder="Subtítulo de la sección"
          aria-label="Subtítulo"
          className="input-field font-semibold flex-1"
        />
        <select
          value={bloque.nivel}
          onChange={e => set({ nivel: Number(e.target.value) })}
          aria-label="Tamaño del subtítulo"
          className="border border-gray-300 rounded-lg px-3 py-2 text-sm"
        >
          <option value={2}>Grande</option>
          <option value={3}>Pequeño</option>
        </select>
      </div>
    )
  }
  if (bloque.tipo === 'lista') {
    return (
      <div className="space-y-2">
        <textarea
          value={bloque.items.join('\n')}
          onChange={e => set({ items: e.target.value.split('\n') })}
          rows={Math.max(3, bloque.items.length + 1)}
          placeholder="Un elemento por línea"
          aria-label="Elementos de la lista"
          className="input-field resize-y text-sm leading-relaxed"
        />
        <label className="flex items-center gap-2 text-sm text-accent-700">
          <input type="checkbox" checked={bloque.ordenada} onChange={e => set({ ordenada: e.target.checked })} />
          Lista numerada
        </label>
      </div>
    )
  }
  return (
    <textarea
      value={bloque.texto}
      onChange={e => set({ texto: e.target.value })}
      rows={Math.min(14, Math.max(4, Math.ceil(bloque.texto.length / 85) + 1))}
      placeholder="Escribe el párrafo..."
      aria-label="Párrafo"
      className="input-field resize-y text-sm leading-relaxed"
    />
  )
}

// setBloques recibe siempre una función (prev => next): las subidas de
// imágenes terminan después y no deben pisar lo escrito mientras tanto.
export default function BlogBloquesEditor({ bloques, setBloques, token, onSubiendo }) {
  const insertar = (i, tipo) => setBloques(prev => [...prev.slice(0, i), nuevoBloque(tipo), ...prev.slice(i)])

  const eliminar = (bloque) => {
    if (!bloqueVacio(bloque) && !window.confirm('¿Eliminar este bloque y su contenido?')) return
    setBloques(prev => prev.filter(b => b.id !== bloque.id))
  }

  return (
    <div>
      <Insertar onInsertar={tipo => insertar(0, tipo)} />
      {bloques.map((bloque, i) => (
        <div key={bloque.id}>
          <section aria-label={`Bloque ${i + 1}: ${nombreDe(bloque.tipo)}`} className="border border-gray-200 rounded-xl p-4">
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-semibold text-accent-600">{i + 1}. {nombreDe(bloque.tipo)}</span>
              <div className="flex gap-1">
                <button type="button" className={btnMini} disabled={i === 0}
                  onClick={() => setBloques(prev => mover(prev, i, i - 1))}>↑ Subir</button>
                <button type="button" className={btnMini} disabled={i === bloques.length - 1}
                  onClick={() => setBloques(prev => mover(prev, i, i + 1))}>↓ Bajar</button>
                <button type="button" className={`${btnMini} text-red-600`} onClick={() => eliminar(bloque)}>
                  Eliminar
                </button>
              </div>
            </div>
            <CuerpoBloque
              bloque={bloque}
              token={token}
              onSubiendo={onSubiendo}
              onCambio={fn => setBloques(prev => prev.map(b => (b.id === bloque.id ? fn(b) : b)))}
            />
          </section>
          <Insertar onInsertar={tipo => insertar(i + 1, tipo)} />
        </div>
      ))}
    </div>
  )
}
