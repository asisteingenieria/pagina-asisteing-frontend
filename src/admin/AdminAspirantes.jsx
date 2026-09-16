import { useEffect, useState } from 'react'
import axios from 'axios'
import { useAdminAuth } from './AdminAuthContext'

const estados = ['pendiente', 'en_revision', 'entrevista', 'seleccionado', 'descartado']

const estadoBadge = {
  pendiente:    'bg-yellow-100 text-yellow-800',
  en_revision:  'bg-blue-100 text-blue-800',
  entrevista:   'bg-purple-100 text-purple-800',
  seleccionado: 'bg-green-100 text-green-800',
  descartado:   'bg-red-100 text-red-800',
}

const estadoLabel = {
  pendiente:    'Pendiente',
  en_revision:  'En revisión',
  entrevista:   'Entrevista',
  seleccionado: 'Seleccionado',
  descartado:   'Descartado',
}

export default function AdminAspirantes() {
  const { token } = useAdminAuth()
  const [aspirantes, setAspirantes] = useState([])
  const [loading, setLoading]       = useState(true)
  const [busqueda, setBusqueda]     = useState('')
  const [filtroEstado, setFiltro]   = useState('todos')

  const headers = { Authorization: `Bearer ${token}` }

  useEffect(() => {
    axios.get('/api/admin/aspirantes', { headers })
      .then(res => setAspirantes(res.data.aspirantes || []))
      .finally(() => setLoading(false))
  }, [])

  const cambiarEstado = async (id, estado) => {
    await axios.patch(`/api/admin/aspirantes/${id}/estado`, { estado }, { headers })
    setAspirantes(prev => prev.map(a => a.id === id ? { ...a, estado } : a))
  }

  const eliminar = async (id) => {
    if (!window.confirm('¿Eliminar este aspirante?')) return
    await axios.delete(`/api/admin/aspirantes/${id}`, { headers })
    setAspirantes(prev => prev.filter(a => a.id !== id))
  }

  const filtrados = aspirantes.filter(a => {
    const textoOk = a.nombre.toLowerCase().includes(busqueda.toLowerCase()) ||
                    a.cedula.includes(busqueda)
    const estadoOk = filtroEstado === 'todos' || a.estado === filtroEstado
    return textoOk && estadoOk
  })

  const exportar = async () => {
    const res = await axios.get('/api/admin/aspirantes/exportar', { headers, responseType: 'blob' })
    const url = window.URL.createObjectURL(new Blob([res.data]))
    const a = document.createElement('a')
    a.href = url
    a.download = 'aspirantes.xlsx'
    document.body.appendChild(a)
    a.click()
    a.remove()
    window.URL.revokeObjectURL(url)
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="text-2xl font-bold text-accent-800">Aspirantes</h2>
          <p className="text-accent-500 text-sm">{aspirantes.length} postulaciones recibidas</p>
        </div>
        <div className="flex gap-2 flex-wrap">
          <div className="relative">
            <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            <input type="text" value={busqueda} onChange={e => setBusqueda(e.target.value)}
              placeholder="Buscar..." className="pl-9 input-field text-sm py-2 w-48" />
          </div>
          <select value={filtroEstado} onChange={e => setFiltro(e.target.value)}
            className="input-field text-sm py-2 w-40">
            <option value="todos">Todos</option>
            {estados.map(e => <option key={e} value={e}>{estadoLabel[e]}</option>)}
          </select>
          <button
            onClick={exportar}
            className="flex items-center gap-2 px-4 py-2 rounded-lg bg-green-600 text-white text-sm font-medium hover:bg-green-700 transition-colors whitespace-nowrap"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3M3 17V7a2 2 0 012-2h6l2 2h6a2 2 0 012 2v8a2 2 0 01-2 2H5a2 2 0 01-2-2z" />
            </svg>
            Exportar Excel
          </button>
        </div>
      </div>

      {loading ? (
        <div className="flex justify-center py-20">
          <div className="w-10 h-10 border-4 border-brand-mid border-t-transparent rounded-full animate-spin" />
        </div>
      ) : filtrados.length === 0 ? (
        <div className="bg-white rounded-xl shadow-sm p-12 text-center text-accent-400">
          No hay aspirantes registrados.
        </div>
      ) : (
        <div className="bg-white rounded-xl shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-gray-50 border-b border-gray-100">
                <tr>
                  {['Nombre', 'Cédula', 'Edad', 'Teléfono 1', 'Teléfono 2', 'Experiencia', 'Fecha', 'Estado', 'Acciones'].map(h => (
                    <th key={h} className="text-left px-4 py-3 text-accent-600 font-medium text-xs uppercase tracking-wide">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {filtrados.map(a => (
                  <tr key={a.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-4 py-3 font-medium text-accent-800 whitespace-nowrap">{a.nombre}</td>
                    <td className="px-4 py-3 text-accent-600 whitespace-nowrap">{a.cedula}</td>
                    <td className="px-4 py-3 text-accent-600 text-center">{a.edad}</td>
                    <td className="px-4 py-3 text-accent-600 whitespace-nowrap">{a.telefono1}</td>
                    <td className="px-4 py-3 text-accent-600 whitespace-nowrap">{a.telefono2 || '—'}</td>
                    <td className="px-4 py-3 text-center">
                      <span className={`text-xs px-2 py-1 rounded-full font-medium ${a.experiencia === 'si' ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-600'}`}>
                        {a.experiencia === 'si' ? 'Sí' : 'No'}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-accent-500 whitespace-nowrap text-xs">
                      {new Date(a.fecha_postulacion).toLocaleDateString('es-CO')}
                    </td>
                    <td className="px-4 py-3">
                      <select
                        value={a.estado}
                        onChange={e => cambiarEstado(a.id, e.target.value)}
                        className={`text-xs px-2 py-1 rounded-full font-medium border-0 cursor-pointer ${estadoBadge[a.estado]}`}
                      >
                        {estados.map(e => <option key={e} value={e}>{estadoLabel[e]}</option>)}
                      </select>
                    </td>
                    <td className="px-4 py-3">
                      <button onClick={() => eliminar(a.id)} title="Eliminar"
                        className="p-1.5 text-red-500 hover:bg-red-50 rounded-lg transition-colors">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                        </svg>
                      </button>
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
