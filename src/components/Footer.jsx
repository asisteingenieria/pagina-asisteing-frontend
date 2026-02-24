import { useState } from 'react'
import { Link } from 'react-router-dom'
import axios from 'axios'
import logo from '../multimedia/logoasisteing.png'

const socialLinks = [
  {
    href: 'https://www.instagram.com/asisteingsas/',
    label: 'Instagram',
    icon: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
      </svg>
    ),
  },
  {
    href: 'https://www.facebook.com/asisteingsas',
    label: 'Facebook',
    icon: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
      </svg>
    ),
  },
  {
    href: 'https://www.tiktok.com/@asiste.ing.sas',
    label: 'TikTok',
    icon: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z"/>
      </svg>
    ),
  },
  {
    href: 'https://co.linkedin.com/company/asisteingsas',
    label: 'LinkedIn',
    icon: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
      </svg>
    ),
  },
  {
    href: 'https://co.computrabajo.com/empresas/ofertas-de-trabajo-de-asiste-ingbpo--5c5691498d4e9ca9',
    label: 'Computrabajo',
    icon: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M20 7H4a2 2 0 00-2 2v9a2 2 0 002 2h16a2 2 0 002-2V9a2 2 0 00-2-2zm-2 7h-4v-2h4v2zM4 5h16v2H4z"/>
      </svg>
    ),
  },
]

const quickLinks = [
  { to: '/quienes-somos',        label: 'Quiénes Somos' },
  { to: '/nuestros-servicios',   label: 'Servicios' },
  { to: '/crece-con-nosotros',   label: 'Crece con Nosotros' },
  { to: '/unete-nuestro-equipo', label: 'Únete al Equipo' },
  { to: '/terminos',             label: 'Política de Datos' },
]

const initialForm = {
  nombre: '', cedula: '', edad: '', telefono1: '', telefono2: '', experiencia: '', terminos: false,
}

function FooterForm() {
  const [form, setForm]       = useState(initialForm)
  const [errors, setErrors]   = useState({})
  const [status, setStatus]   = useState(null)
  const [loading, setLoading] = useState(false)

  const validate = () => {
    const e = {}
    if (!form.nombre.trim())    e.nombre     = 'Requerido'
    if (!form.cedula.trim())    e.cedula     = 'Requerido'
    const edad = Number(form.edad)
    if (!form.edad || edad < 18 || edad > 65) e.edad = 'Entre 18 y 65 años'
    if (!form.telefono1.trim()) e.telefono1  = 'Requerido'
    if (!form.experiencia)      e.experiencia = 'Requerido'
    if (!form.terminos)         e.terminos   = 'Requerido'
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

  const inputClass = (field) =>
    `w-full bg-white/10 border ${errors[field] ? 'border-red-400' : 'border-white/20'} rounded-lg px-3 py-2 text-white placeholder-white/50 text-sm focus:outline-none focus:ring-2 focus:ring-white/40`

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-3">
      {status === 'success' && (
        <div className="bg-green-500/20 border border-green-400/40 text-green-200 rounded-lg p-3 text-sm">
          ¡Postulación recibida! Nos pondremos en contacto pronto.
        </div>
      )}
      {status === 'error' && (
        <div className="bg-red-500/20 border border-red-400/40 text-red-200 rounded-lg p-3 text-sm">
          Error al enviar. Inténtalo de nuevo.
        </div>
      )}

      {/* Nombre */}
      <div>
        <input type="text" name="nombre" value={form.nombre} onChange={handleChange}
          placeholder="1. Nombre completo *" className={inputClass('nombre')} />
        {errors.nombre && <p className="text-red-300 text-xs mt-0.5">{errors.nombre}</p>}
      </div>

      {/* Cédula + Edad */}
      <div className="grid grid-cols-2 gap-2">
        <div>
          <input type="text" name="cedula" value={form.cedula} onChange={handleChange}
            placeholder="2. Cédula *" className={inputClass('cedula')} />
          {errors.cedula && <p className="text-red-300 text-xs mt-0.5">{errors.cedula}</p>}
        </div>
        <div>
          <input type="number" name="edad" value={form.edad} onChange={handleChange}
            placeholder="3. Edad *" min={18} max={65} className={inputClass('edad')} />
          {errors.edad && <p className="text-red-300 text-xs mt-0.5">{errors.edad}</p>}
        </div>
      </div>

      {/* Teléfonos */}
      <div className="grid grid-cols-2 gap-2">
        <div>
          <input type="tel" name="telefono1" value={form.telefono1} onChange={handleChange}
            placeholder="4. Teléfono 1 *" className={inputClass('telefono1')} />
          {errors.telefono1 && <p className="text-red-300 text-xs mt-0.5">{errors.telefono1}</p>}
        </div>
        <div>
          <input type="tel" name="telefono2" value={form.telefono2} onChange={handleChange}
            placeholder="5. Teléfono 2" className={inputClass('telefono2')} />
        </div>
      </div>

      {/* Experiencia Sí/No */}
      <div>
        <p className="text-white/80 text-sm mb-2">6. ¿Cuenta con experiencia en call center o ventas? *</p>
        <div className="flex gap-4">
          {['si', 'no'].map(val => (
            <label key={val} className="flex items-center gap-2 cursor-pointer">
              <input
                type="radio"
                name="experiencia"
                value={val}
                checked={form.experiencia === val}
                onChange={handleChange}
                className="w-4 h-4 accent-white"
              />
              <span className="text-white text-sm">{val === 'si' ? 'Sí' : 'No'}</span>
            </label>
          ))}
        </div>
        {errors.experiencia && <p className="text-red-300 text-xs mt-0.5">{errors.experiencia}</p>}
      </div>

      {/* Términos */}
      <div>
        <label className="flex items-start gap-2 cursor-pointer">
          <input type="checkbox" name="terminos" checked={form.terminos} onChange={handleChange}
            className="w-4 h-4 mt-0.5 rounded accent-white" />
          <span className="text-white/70 text-xs">
            Acepto la{' '}
            <Link to="/terminos" className="underline text-white/90">Política de Datos</Link>
            {' '}(Ley 1581/2012)
          </span>
        </label>
        {errors.terminos && <p className="text-red-300 text-xs mt-0.5">{errors.terminos}</p>}
      </div>

      <button
        type="submit"
        disabled={loading}
        className="w-full bg-white text-brand-dark font-semibold py-2.5 rounded-lg text-sm hover:bg-white/90 transition-all duration-200 disabled:opacity-60"
      >
        {loading ? 'Enviando...' : 'Enviar postulación'}
      </button>
    </form>
  )
}

export default function Footer() {
  return (
    <footer className="bg-accent-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-10">

          {/* Brand + redes */}
          <div>
            <Link to="/" className="flex items-center gap-3 mb-4">
              <img src={logo} alt="Asiste ING S.A.S."
                className="h-10 w-auto object-contain brightness-0 invert"
                onError={(e) => { e.target.style.display = 'none' }}
              />
              <span className="font-bold text-xl">Asiste ING</span>
            </Link>
            <p className="text-gray-400 text-sm leading-relaxed mb-5">
              Tu aliado estratégico en Contact Center. Llevamos el servicio al siguiente nivel.
            </p>
            <div className="flex gap-2 flex-wrap">
              {socialLinks.map(({ href, label, icon }) => (
                <a key={label} href={href} target="_blank" rel="noopener noreferrer"
                  aria-label={label} title={label}
                  className="w-9 h-9 bg-white/10 hover:bg-gradient-brand rounded-lg flex items-center justify-center transition-all duration-200 hover:scale-110"
                >
                  {icon}
                </a>
              ))}
            </div>

            {/* Dirección */}
            <div className="mt-5 flex items-start gap-2 text-gray-400 text-sm">
              <svg className="w-4 h-4 text-brand-light flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
              <span>Bogotá: Carrera 42 Bis # 17A – 53,<br />oficinas Asiste ING</span>
            </div>
          </div>

          {/* Navegación */}
          <div>
            <h3 className="font-semibold text-lg mb-5 text-brand-light">Navegación</h3>
            <ul className="space-y-2">
              {quickLinks.map(({ to, label }) => (
                <li key={to}>
                  <Link to={to} className="text-gray-400 hover:text-brand-light text-sm transition-colors duration-200">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>

            {/* Contacto */}
            <div className="mt-6 space-y-2">
              <h3 className="font-semibold text-brand-light mb-3">Contacto</h3>
              <a href="tel:+573122083674" className="flex items-center gap-2 text-gray-400 hover:text-brand-light text-sm transition-colors">
                <svg className="w-4 h-4 text-brand-light flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                +57 312 208 3674
              </a>
              <a href="mailto:contacto@asisteingsas.com" className="flex items-center gap-2 text-gray-400 hover:text-brand-light text-sm transition-colors break-all">
                <svg className="w-4 h-4 text-brand-light flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                contacto@asisteingsas.com
              </a>
              <p className="flex items-center gap-2 text-gray-400 text-sm">
                <svg className="w-4 h-4 text-brand-light flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                Lun – Vie 8:00 AM – 5:00 PM
              </p>
            </div>
          </div>

          {/* Formulario postulación — ocupa 2 columnas en xl */}
          <div className="xl:col-span-2">
            <div
              className="rounded-2xl p-6"
              style={{ background: 'linear-gradient(135deg, #1B4899 0%, #00AED2 100%)' }}
            >
              <h3 className="font-bold text-xl mb-1">¿Quieres ser parte de nuestro equipo?</h3>
              <p className="text-white/80 text-sm mb-4">Completa el formulario y nos pondremos en contacto contigo.</p>
              <FooterForm />
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row justify-between items-center gap-3 text-xs text-gray-500">
          <p>© {new Date().getFullYear()} Asiste ING S.A.S. Todos los derechos reservados.</p>
          <Link to="/terminos" className="hover:text-brand-light transition-colors">
            Política de Tratamiento de Datos Personales
          </Link>
        </div>
      </div>
    </footer>
  )
}
