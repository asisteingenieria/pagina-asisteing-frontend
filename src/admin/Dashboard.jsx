import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import axios from 'axios'
import { useAdminAuth } from './AdminAuthContext'

function StatCard({ label, value, icon, color }) {
  return (
    <div className="bg-white rounded-xl shadow-sm p-6 flex items-center gap-4">
      <div className={`w-14 h-14 rounded-xl flex items-center justify-center text-white flex-shrink-0 ${color}`}>
        {icon}
      </div>
      <div>
        <p className="text-3xl font-bold text-accent-800">{value ?? '—'}</p>
        <p className="text-accent-500 text-sm">{label}</p>
      </div>
    </div>
  )
}

const estadoBadge = {
  pendiente:   'bg-yellow-100 text-yellow-800',
  en_revision: 'bg-blue-100 text-blue-800',
  entrevista:  'bg-purple-100 text-purple-800',
  seleccionado:'bg-green-100 text-green-800',
  descartado:  'bg-red-100 text-red-800',
}

export default function Dashboard() {
  const { token } = useAdminAuth()
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    axios.get('/api/admin/stats', { headers: { Authorization: `Bearer ${token}` } })
      .then(res => setData(res.data))
      .catch(() => {})
      .finally(() => setLoading(false))
  }, [token])

  if (loading) return (
    <div className="flex items-center justify-center h-64">
      <div className="w-10 h-10 border-4 border-brand-mid border-t-transparent rounded-full animate-spin" />
    </div>
  )

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-accent-800">Dashboard</h2>
        <p className="text-accent-500 text-sm">Resumen general de Asiste ING</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <StatCard label="Contactos recibidos" value={data?.stats.contactos}
          color="bg-gradient-brand"
          icon={<svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/></svg>}
        />
        <StatCard label="Aspirantes" value={data?.stats.aspirantes}
          color="bg-purple-500"
          icon={<svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z"/></svg>}
        />
        <StatCard label="Posts publicados" value={data?.stats.posts}
          color="bg-green-500"
          icon={<svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/></svg>}
        />
        <StatCard label="Borradores" value={data?.stats.borradores}
          color="bg-gray-400"
          icon={<svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"/></svg>}
        />
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        {/* Últimos contactos */}
        <div className="bg-white rounded-xl shadow-sm p-6">
          <div className="flex justify-between items-center mb-4">
            <h3 className="font-bold text-accent-800">Últimos contactos</h3>
            <Link to="/admin/contactos" className="text-brand-dark text-sm hover:underline">Ver todos</Link>
          </div>
          <div className="space-y-3">
            {data?.ultimosContactos?.length ? data.ultimosContactos.map(c => (
              <div key={c.id} className="flex items-center justify-between py-2 border-b border-gray-50 last:border-0">
                <div>
                  <p className="font-medium text-accent-800 text-sm">{c.nombre}</p>
                  <p className="text-accent-500 text-xs">{c.email}</p>
                </div>
                <div className="text-right">
                  {!c.leido && <span className="inline-block w-2 h-2 bg-brand-mid rounded-full mb-1" />}
                  <p className="text-accent-400 text-xs">
                    {new Date(c.fecha_creacion).toLocaleDateString('es-CO')}
                  </p>
                </div>
              </div>
            )) : <p className="text-accent-400 text-sm text-center py-4">Sin contactos aún</p>}
          </div>
        </div>

        {/* Últimos aspirantes */}
        <div className="bg-white rounded-xl shadow-sm p-6">
          <div className="flex justify-between items-center mb-4">
            <h3 className="font-bold text-accent-800">Últimos aspirantes</h3>
            <Link to="/admin/aspirantes" className="text-brand-dark text-sm hover:underline">Ver todos</Link>
          </div>
          <div className="space-y-3">
            {data?.ultimosAspirantes?.length ? data.ultimosAspirantes.map(a => (
              <div key={a.id} className="flex items-center justify-between py-2 border-b border-gray-50 last:border-0">
                <div>
                  <p className="font-medium text-accent-800 text-sm">{a.nombre}</p>
                  <p className="text-accent-500 text-xs">Experiencia: {a.experiencia === 'si' ? 'Sí' : 'No'}</p>
                </div>
                <span className={`text-xs px-2 py-1 rounded-full font-medium ${estadoBadge[a.estado] || 'bg-gray-100 text-gray-700'}`}>
                  {a.estado}
                </span>
              </div>
            )) : <p className="text-accent-400 text-sm text-center py-4">Sin aspirantes aún</p>}
          </div>
        </div>
      </div>
    </div>
  )
}
