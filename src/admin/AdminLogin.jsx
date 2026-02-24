import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'
import { useAdminAuth } from './AdminAuthContext'
import logo from '../multimedia/logoasisteing.png'

export default function AdminLogin() {
  const [form, setForm]     = useState({ usuario: '', password: '' })
  const [error, setError]   = useState('')
  const [loading, setLoading] = useState(false)
  const { login }           = useAdminAuth()
  const navigate            = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)
    try {
      const { data } = await axios.post('/api/admin/login', form)
      login(data.token, data.usuario)
      navigate('/admin/dashboard')
    } catch (err) {
      setError(err.response?.data?.mensaje || 'Error al iniciar sesión')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="w-full max-w-md px-4">
        <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
          {/* Header */}
          <div className="bg-gradient-brand p-8 text-center">
            <img src={logo} alt="Asiste ING" className="h-14 w-auto object-contain mx-auto mb-3 brightness-0 invert" onError={e => e.target.style.display = 'none'} />
            <h1 className="text-2xl font-bold text-white">Panel de Administración</h1>
            <p className="text-white/80 text-sm mt-1">Asiste ING S.A.S.</p>
          </div>

          {/* Form */}
          <div className="p-8">
            <h2 className="text-xl font-bold text-accent-800 mb-6">Iniciar sesión</h2>

            {error && (
              <div className="bg-red-50 border border-red-200 text-red-700 rounded-lg p-3 mb-5 text-sm flex items-center gap-2">
                <svg className="w-4 h-4 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-accent-700 mb-1">Usuario</label>
                <input
                  type="text"
                  value={form.usuario}
                  onChange={e => setForm(p => ({ ...p, usuario: e.target.value }))}
                  placeholder="admin"
                  autoComplete="username"
                  className="input-field"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-accent-700 mb-1">Contraseña</label>
                <input
                  type="password"
                  value={form.password}
                  onChange={e => setForm(p => ({ ...p, password: e.target.value }))}
                  placeholder="••••••••"
                  autoComplete="current-password"
                  className="input-field"
                  required
                />
              </div>
              <button
                type="submit"
                disabled={loading}
                className="w-full bg-gradient-brand text-white font-semibold py-3 rounded-lg hover:shadow-lg transition-all duration-200 disabled:opacity-60 mt-2"
              >
                {loading ? 'Iniciando sesión...' : 'Ingresar'}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  )
}
