import { useEffect, useState } from 'react'
import axios from 'axios'
import { useAdminAuth } from './AdminAuthContext'

export default function AdminContactos() {
  const { token } = useAdminAuth()
  const [contactos, setContactos] = useState([])
  const [loading, setLoading]     = useState(true)
  const [busqueda, setBusqueda]   = useState('')

  const headers = { Authorization: `Bearer ${token}` }

  const cargar = () => {
    axios.get('/api/admin/contactos', { headers })
      .then(res => setContactos(res.data.contactos || []))
      .finally(() => setLoading(false))
  }

  useEffect(() => { cargar() }, [])

  const marcarLeido = async (id) => {
    await axios.patch(`/api/admin/contactos/${id}/leido`, {}, { headers })
    setContactos(prev => prev.map(c => c.id === id ? { ...c, leido: 1 } : c))
  }

  const eliminar = async (id) => {
    if (!window.confirm('¿Eliminar este contacto?')) return
    await axios.delete(`/api/admin/contactos/${id}`, { headers })
    setContactos(prev => prev.filter(c => c.id !== id))
  }

  const filtrados = contactos.filter(c =>
    c.nombre.toLowerCase().includes(busqueda.toLowerCase()) ||
    c.email.toLowerCase().includes(busqueda.toLowerCase())
  )

  const noLeidos = contactos.filter(c => !c.leido).length

  const exportar = async () => {
    const res = await axios.get('/api/admin/contactos/exportar', { headers, responseType: 'blob' })
    const url = window.URL.createObjectURL(new Blob([res.data]))
    const a = document.createElement('a')
    a.href = url
    a.download = 'contactos.xlsx'
    document.body.appendChild(a)
    a.click()
    a.remove()
    window.URL.revokeObjectURL(url)
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="text-2xl font-bold text-accent-800">Contactos</h2>
          <p className="text-accent-500 text-sm">
            {contactos.length} total · <span className="text-brand-dark font-medium">{noLeidos} sin leer</span>
          </p>
        </div>
        <div className="flex gap-2">
          <div className="relative">
            <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            <input
              type="text"
              value={busqueda}
              onChange={e => setBusqueda(e.target.value)}
              placeholder="Buscar por nombre o email..."
              className="pl-9 input-field text-sm py-2 w-64"
            />
          </div>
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
          No hay contactos registrados.
        </div>
      ) : (
        <div className="bg-white rounded-xl shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-gray-50 border-b border-gray-100">
                <tr>
                  {['Nombre', 'Teléfono', 'Email', 'Cód. Postal', 'Mensaje', 'Fecha', 'Estado', 'Acciones'].map(h => (
                    <th key={h} className="text-left px-4 py-3 text-accent-600 font-medium text-xs uppercase tracking-wide">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {filtrados.map(c => (
                  <tr key={c.id} className={`hover:bg-gray-50 transition-colors ${!c.leido ? 'bg-blue-50/40' : ''}`}>
                    <td className="px-4 py-3 font-medium text-accent-800 whitespace-nowrap">
                      {!c.leido && <span className="inline-block w-2 h-2 bg-brand-mid rounded-full mr-2 align-middle" />}
                      {c.nombre}
                    </td>
                    <td className="px-4 py-3 text-accent-600 whitespace-nowrap">{c.telefono}</td>
                    <td className="px-4 py-3 text-accent-600">{c.email}</td>
                    <td className="px-4 py-3 text-accent-600 whitespace-nowrap">{c.codigo_postal}</td>
                    <td className="px-4 py-3 text-accent-500 max-w-xs">
                      <p className="truncate">{c.mensaje || '—'}</p>
                    </td>
                    <td className="px-4 py-3 text-accent-500 whitespace-nowrap text-xs">
                      {new Date(c.fecha_creacion).toLocaleDateString('es-CO')}
                    </td>
                    <td className="px-4 py-3">
                      <span className={`text-xs px-2 py-1 rounded-full font-medium ${c.leido ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'}`}>
                        {c.leido ? 'Leído' : 'Nuevo'}
                      </span>
                    </td>
                    <td className="px-4 py-3 whitespace-nowrap">
                      <div className="flex gap-2">
                        {!c.leido && (
                          <button onClick={() => marcarLeido(c.id)}
                            title="Marcar como leído"
                            className="p-1.5 text-brand-dark hover:bg-blue-50 rounded-lg transition-colors">
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                            </svg>
                          </button>
                        )}
                        <button onClick={() => eliminar(c.id)}
                          title="Eliminar"
                          className="p-1.5 text-red-500 hover:bg-red-50 rounded-lg transition-colors">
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
