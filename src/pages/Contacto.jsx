import { useState } from 'react'
import { Link } from 'react-router-dom'
import axios from 'axios'

const initialForm = {
  nombre: '',
  telefono: '',
  email: '',
  codigo_postal: '',
  mensaje: '',
  terminos: false,
}

export default function Contacto() {
  const [form, setForm]       = useState(initialForm)
  const [errors, setErrors]   = useState({})
  const [status, setStatus]   = useState(null)
  const [loading, setLoading] = useState(false)

  const validate = () => {
    const e = {}
    if (!form.nombre.trim())               e.nombre        = 'El nombre es requerido'
    if (!form.telefono.trim())             e.telefono      = 'El teléfono es requerido'
    if (!form.email.trim())                e.email         = 'El correo es requerido'
    else if (!/\S+@\S+\.\S+/.test(form.email)) e.email   = 'Correo electrónico inválido'
    if (!form.codigo_postal.trim())        e.codigo_postal = 'El código postal es requerido'
    else if (!/^\d{10}$/.test(form.codigo_postal)) e.codigo_postal = 'Debe tener exactamente 10 dígitos'
    if (!form.terminos)                    e.terminos      = 'Debes aceptar los términos'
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
      await axios.post('/api/contacto', form)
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
            Escríbenos
          </span>
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">Contacto</h1>
          <p className="text-white/90 text-lg max-w-2xl mx-auto">
            Estamos listos para atenderte. Cuéntanos cómo podemos ayudarte.
          </p>
        </div>
      </section>

      {/* Contenido */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">

            {/* Info de contacto */}
            <div className="lg:col-span-2 space-y-6">
              <div>
                <h2 className="text-2xl font-bold mb-2">Información de contacto</h2>
                <p className="text-accent-600 text-sm">
                  Contáctanos por cualquiera de estos medios y te atenderemos a la brevedad.
                </p>
              </div>

              {[
                {
                  icon: (
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                  ),
                  title: 'Dirección',
                  content: 'Carrera 42 Bis # 17A – 53\nBogotá, Colombia',
                  href: 'https://maps.app.goo.gl/siH2EEGBkTbiyLxVA',
                },
                {
                  icon: (
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                  ),
                  title: 'Teléfono / WhatsApp',
                  content: '+57 312 208 3674',
                  href: 'tel:+573122083674',
                },
                {
                  icon: (
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                  ),
                  title: 'Correo electrónico',
                  content: 'contacto@asisteingsas.com',
                  href: 'mailto:contacto@asisteingsas.com',
                },
                {
                  icon: (
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  ),
                  title: 'Horario de atención',
                  content: 'Lunes – Viernes\n8:00 AM – 5:00 PM',
                  href: null,
                },
              ].map(({ icon, title, content, href }) => (
                <div key={title} className="flex gap-4 bg-white rounded-xl p-5 shadow-sm">
                  <div className="w-10 h-10 bg-gradient-brand text-white rounded-xl flex items-center justify-center flex-shrink-0">
                    {icon}
                  </div>
                  <div>
                    <p className="font-semibold text-accent-800 text-sm mb-0.5">{title}</p>
                    {href ? (
                      <a href={href} target={href.startsWith('http') ? '_blank' : '_self'} rel="noopener noreferrer"
                        className="text-accent-600 text-sm whitespace-pre-line hover:text-brand-dark transition-colors">
                        {content}
                      </a>
                    ) : (
                      <p className="text-accent-600 text-sm whitespace-pre-line">{content}</p>
                    )}
                  </div>
                </div>
              ))}

              {/* WhatsApp destacado */}
              <a
                href="https://wa.me/+573122083674"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 bg-green-500 hover:bg-green-600 text-white px-5 py-4 rounded-xl font-semibold transition-all duration-200 hover:shadow-lg"
              >
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                </svg>
                Chatear por WhatsApp
              </a>
            </div>

            {/* Formulario */}
            <div className="lg:col-span-3">
              <div className="bg-white rounded-2xl shadow-lg p-8">
                <h2 className="text-2xl font-bold mb-6">Envíanos un mensaje</h2>

                {status === 'success' && (
                  <div className="bg-green-50 border border-green-200 text-green-800 rounded-xl p-4 mb-6 flex items-start gap-3">
                    <svg className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <div>
                      <p className="font-semibold">¡Mensaje enviado!</p>
                      <p className="text-sm">Nos pondremos en contacto contigo a la brevedad.</p>
                    </div>
                  </div>
                )}

                {status === 'error' && (
                  <div className="bg-red-50 border border-red-200 text-red-800 rounded-xl p-4 mb-6">
                    <p className="font-semibold">Error al enviar el mensaje</p>
                    <p className="text-sm">Inténtalo de nuevo o contáctanos directamente por WhatsApp.</p>
                  </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-accent-700 mb-1">Nombre completo *</label>
                      <input
                        type="text"
                        name="nombre"
                        value={form.nombre}
                        onChange={handleChange}
                        placeholder="Tu nombre"
                        className={`input-field ${errors.nombre ? 'border-red-400 ring-1 ring-red-400' : ''}`}
                      />
                      {errors.nombre && <p className="text-red-500 text-xs mt-1">{errors.nombre}</p>}
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-accent-700 mb-1">Teléfono *</label>
                      <input
                        type="tel"
                        name="telefono"
                        value={form.telefono}
                        onChange={handleChange}
                        placeholder="Ej: 3001234567"
                        className={`input-field ${errors.telefono ? 'border-red-400 ring-1 ring-red-400' : ''}`}
                      />
                      {errors.telefono && <p className="text-red-500 text-xs mt-1">{errors.telefono}</p>}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-accent-700 mb-1">Correo electrónico *</label>
                      <input
                        type="email"
                        name="email"
                        value={form.email}
                        onChange={handleChange}
                        placeholder="tucorreo@ejemplo.com"
                        className={`input-field ${errors.email ? 'border-red-400 ring-1 ring-red-400' : ''}`}
                      />
                      {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-accent-700 mb-1">Código postal * (10 dígitos)</label>
                      <input
                        type="text"
                        name="codigo_postal"
                        value={form.codigo_postal}
                        onChange={handleChange}
                        placeholder="Ej: 1101101110"
                        maxLength={10}
                        className={`input-field ${errors.codigo_postal ? 'border-red-400 ring-1 ring-red-400' : ''}`}
                      />
                      {errors.codigo_postal && <p className="text-red-500 text-xs mt-1">{errors.codigo_postal}</p>}
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-accent-700 mb-1">Mensaje (opcional)</label>
                    <textarea
                      name="mensaje"
                      value={form.mensaje}
                      onChange={handleChange}
                      rows={4}
                      placeholder="Cuéntanos en qué podemos ayudarte..."
                      className="input-field resize-none"
                    />
                  </div>

                  <div>
                    <label className="flex items-start gap-3 cursor-pointer">
                      <input
                        type="checkbox"
                        name="terminos"
                        checked={form.terminos}
                        onChange={handleChange}
                        className="w-4 h-4 mt-0.5 rounded border-gray-300 text-brand-dark focus:ring-brand-mid"
                      />
                      <span className="text-sm text-accent-600">
                        Autorizo el tratamiento de mis datos personales conforme a la{' '}
                        <Link to="/terminos" className="text-brand-dark hover:underline font-medium">
                          Política de Datos Personales
                        </Link>{' '}
                        de Asiste ING S.A.S.
                      </span>
                    </label>
                    {errors.terminos && <p className="text-red-500 text-xs mt-1">{errors.terminos}</p>}
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full bg-gradient-brand text-white font-semibold py-3 rounded-lg hover:shadow-lg hover:scale-[1.02] transition-all duration-200 disabled:opacity-60 disabled:cursor-not-allowed disabled:scale-100"
                  >
                    {loading ? 'Enviando...' : 'Enviar mensaje'}
                  </button>
                </form>
              </div>
            </div>
          </div>

          {/* Mapa */}
          <div className="mt-12 rounded-2xl overflow-hidden shadow-xl h-80">
            <iframe
              src="https://www.google.com/maps?q=4.6248854,-74.0974015&z=17&output=embed"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Ubicación Asiste ING S.A.S."
            />
          </div>
        </div>
      </section>
    </div>
  )
}
