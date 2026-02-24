import { useState } from 'react'
import { Link } from 'react-router-dom'
import axios from 'axios'

const initialForm = {
  nombre: '',
  cedula: '',
  edad: '',
  telefono1: '',
  telefono2: '',
  experiencia: '',
  terminos: false,
}

export default function UneteNuestroEquipo() {
  const [form, setForm]       = useState(initialForm)
  const [errors, setErrors]   = useState({})
  const [status, setStatus]   = useState(null)
  const [loading, setLoading] = useState(false)

  const validate = () => {
    const e = {}
    if (!form.nombre.trim())    e.nombre     = 'El nombre es requerido'
    if (!form.cedula.trim())    e.cedula     = 'La cédula es requerida'
    const edad = Number(form.edad)
    if (!form.edad || edad < 18 || edad > 65) e.edad = 'La edad debe estar entre 18 y 65 años'
    if (!form.telefono1.trim()) e.telefono1  = 'El teléfono principal es requerido'
    if (!form.experiencia)      e.experiencia = 'Este campo es requerido'
    if (!form.terminos)         e.terminos   = 'Debes aceptar los términos'
    return e
  }

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target
    setForm(prev => ({ ...prev, [name]: type === 'checkbox' ? checked : value }))
    if (errors[name]) setErrors(prev => ({ ...prev, [name]: '' }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    const v = validate()
    if (Object.keys(v).length) { setErrors(v); return }
    setLoading(true)
    try {
      await axios.post('/api/empleo', form)
      setStatus('success')
      setForm(initialForm)
    } catch {
      setStatus('error')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="pt-16 md:pt-20">

      {/* Banner Hero */}
      <section
        className="relative py-24 overflow-hidden"
        style={{ background: 'linear-gradient(135deg, #1B4899 0%, #00AED2 50%, #00A6F4 100%)' }}
      >
        <div className="absolute inset-0 opacity-10 bg-cover bg-center" style={{ backgroundImage: "url('/images/panoramica.jpeg')" }} />
        <div className="absolute inset-0 opacity-5">
          <div className="absolute inset-0" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '32px 32px' }} />
        </div>
        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="inline-block bg-white/20 text-white text-sm font-medium px-4 py-1.5 rounded-full mb-4">
            Vacantes disponibles — Agente Call Center
          </span>
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">Únete a Nuestro Equipo</h1>
          <p className="text-white/90 text-lg max-w-2xl mx-auto mb-8">
            Buscamos personas apasionadas, comprometidas y con ganas de crecer. Si tienes talento y quieres un futuro brillante, ¡este es tu lugar!
          </p>
          <div className="flex flex-wrap justify-center gap-6 text-white/90 text-sm">
            {['Contrato directo', 'Prestaciones de ley', 'Formación pagada', 'Crecimiento interno'].map(item => (
              <div key={item} className="flex items-center gap-2">
                <svg className="w-4 h-4 text-brand-light" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                {item}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Formulario */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-10">

            {/* Sidebar */}
            <div className="lg:col-span-2 space-y-5">
              <div>
                <h2 className="text-2xl font-bold mb-2">¿Qué buscamos?</h2>
                <p className="text-accent-600 text-sm leading-relaxed">
                  Personas con actitud positiva, disposición para aprender y pasión por el servicio al cliente.
                </p>
              </div>
              {[
                { icon: '🎓', title: 'Sin experiencia mínima requerida', desc: 'Te formamos desde cero.' },
                { icon: '📅', title: 'Mayores de 18 años', desc: 'Oportunidad para jóvenes y adultos.' },
                { icon: '💼', title: 'Tiempo completo', desc: 'Horarios Lun–Vie y algunos fines de semana.' },
                { icon: '🏢', title: 'Presencial en Bogotá', desc: 'Carrera 42 Bis # 17A – 53.' },
              ].map(({ icon, title, desc }) => (
                <div key={title} className="flex gap-3">
                  <div className="text-2xl flex-shrink-0">{icon}</div>
                  <div>
                    <p className="font-semibold text-accent-800 text-sm">{title}</p>
                    <p className="text-accent-600 text-xs">{desc}</p>
                  </div>
                </div>
              ))}
              <div className="bg-gradient-brand rounded-xl p-5 text-white text-sm">
                <p className="font-semibold mb-2">¿Tienes preguntas?</p>
                <a href="https://wa.me/+573122083674" target="_blank" rel="noopener noreferrer" className="underline">
                  Escríbenos por WhatsApp
                </a>
              </div>
              <a
                href="https://co.computrabajo.com/empresas/ofertas-de-trabajo-de-asiste-ingbpo--5c5691498d4e9ca9"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 border-2 border-brand-dark text-brand-dark font-semibold px-4 py-2.5 rounded-lg hover:bg-brand-dark hover:text-white transition-all duration-200 text-sm"
              >
                Ver vacantes en Computrabajo
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                </svg>
              </a>
            </div>

            {/* Form */}
            <div className="lg:col-span-3 bg-white rounded-2xl shadow-lg p-8">
              <h2 className="text-2xl font-bold mb-6">Formulario de Inscripción</h2>

              {status === 'success' && (
                <div className="bg-green-50 border border-green-200 text-green-800 rounded-xl p-4 mb-6 flex items-start gap-3">
                  <svg className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <div>
                    <p className="font-semibold">¡Postulación recibida!</p>
                    <p className="text-sm">Revisaremos tu información y nos pondremos en contacto pronto.</p>
                  </div>
                </div>
              )}

              {status === 'error' && (
                <div className="bg-red-50 border border-red-200 text-red-800 rounded-xl p-4 mb-6">
                  <p className="font-semibold">Error al enviar</p>
                  <p className="text-sm">Inténtalo de nuevo o contáctanos por WhatsApp.</p>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-5" noValidate>

                {/* 1. Nombre */}
                <div>
                  <label className="block text-sm font-medium text-accent-700 mb-1">
                    1. Nombre completo *
                  </label>
                  <input type="text" name="nombre" value={form.nombre} onChange={handleChange}
                    placeholder="Ej: Juan Carlos Rodríguez"
                    className={`input-field ${errors.nombre ? 'border-red-400 ring-1 ring-red-400' : ''}`} />
                  {errors.nombre && <p className="text-red-500 text-xs mt-1">{errors.nombre}</p>}
                </div>

                {/* 2. Cédula + 3. Edad */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-accent-700 mb-1">2. Cédula de ciudadanía *</label>
                    <input type="text" name="cedula" value={form.cedula} onChange={handleChange}
                      placeholder="Ej: 1012345678"
                      className={`input-field ${errors.cedula ? 'border-red-400 ring-1 ring-red-400' : ''}`} />
                    {errors.cedula && <p className="text-red-500 text-xs mt-1">{errors.cedula}</p>}
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-accent-700 mb-1">3. Edad *</label>
                    <input type="number" name="edad" value={form.edad} onChange={handleChange}
                      placeholder="Entre 18 y 65 años" min={18} max={65}
                      className={`input-field ${errors.edad ? 'border-red-400 ring-1 ring-red-400' : ''}`} />
                    {errors.edad && <p className="text-red-500 text-xs mt-1">{errors.edad}</p>}
                  </div>
                </div>

                {/* 4. Teléfono 1 + 5. Teléfono 2 */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-accent-700 mb-1">4. Teléfono de contacto 1 *</label>
                    <input type="tel" name="telefono1" value={form.telefono1} onChange={handleChange}
                      placeholder="Ej: 3001234567"
                      className={`input-field ${errors.telefono1 ? 'border-red-400 ring-1 ring-red-400' : ''}`} />
                    {errors.telefono1 && <p className="text-red-500 text-xs mt-1">{errors.telefono1}</p>}
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-accent-700 mb-1">5. Teléfono de contacto 2</label>
                    <input type="tel" name="telefono2" value={form.telefono2} onChange={handleChange}
                      placeholder="Opcional" className="input-field" />
                  </div>
                </div>

                {/* 6. Experiencia Sí/No */}
                <div>
                  <label className="block text-sm font-medium text-accent-700 mb-3">
                    6. ¿Cuenta con experiencia en call center o ventas? *
                  </label>
                  <div className="flex gap-6">
                    {[
                      { value: 'si', label: 'Sí' },
                      { value: 'no', label: 'No' },
                    ].map(({ value, label }) => (
                      <label key={value} className="flex items-center gap-2 cursor-pointer group">
                        <input
                          type="radio"
                          name="experiencia"
                          value={value}
                          checked={form.experiencia === value}
                          onChange={handleChange}
                          className="w-4 h-4 accent-brand-dark"
                        />
                        <span className={`text-sm font-medium px-4 py-2 rounded-lg border transition-all duration-200 ${
                          form.experiencia === value
                            ? 'bg-gradient-brand text-white border-transparent'
                            : 'border-gray-300 text-accent-700 group-hover:border-brand-mid'
                        }`}>
                          {label}
                        </span>
                      </label>
                    ))}
                  </div>
                  {errors.experiencia && <p className="text-red-500 text-xs mt-1">{errors.experiencia}</p>}
                </div>

                {/* Términos */}
                <div>
                  <label className="flex items-start gap-3 cursor-pointer">
                    <input type="checkbox" name="terminos" checked={form.terminos} onChange={handleChange}
                      className="w-4 h-4 mt-0.5 rounded border-gray-300 accent-brand-dark" />
                    <span className="text-sm text-accent-600">
                      Acepto el tratamiento de mis datos personales conforme a la{' '}
                      <Link to="/terminos" className="text-brand-dark hover:underline font-medium">
                        Política de Datos Personales
                      </Link>{' '}
                      de Asiste ING S.A.S. bajo la Ley 1581 de 2012.
                    </span>
                  </label>
                  {errors.terminos && <p className="text-red-500 text-xs mt-1">{errors.terminos}</p>}
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-gradient-brand text-white font-semibold py-3 rounded-lg hover:shadow-lg hover:scale-[1.02] transition-all duration-200 disabled:opacity-60 disabled:cursor-not-allowed disabled:scale-100"
                >
                  {loading ? 'Enviando postulación...' : 'Enviar postulación'}
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
