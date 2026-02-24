import { Link } from 'react-router-dom'
import { useEffect, useState } from 'react'
import axios from 'axios'
import heroBg from '../multimedia/Pagina web.webp'

const features = [
  {
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    title: '+3 Años de Experiencia',
    desc: 'Trayectoria sólida en el sector BPO y Contact Center brindando soluciones a medida para nuestros clientes.',
  },
  {
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
      </svg>
    ),
    title: '#1 en Efectividad en Ventas',
    desc: 'Primer puesto en el ranking de efectividad en ventas de tecnología. Resultados que hablan por sí solos.',
  },
  {
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
      </svg>
    ),
    title: 'Equipo Multidisciplinario',
    desc: 'Expertos en Outbound, Inbound y E-commerce listos para gestionar cualquier requerimiento con agilidad.',
  },
  {
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
      </svg>
    ),
    title: 'Líderes en Servicios Hogar Digital',
    desc: 'Referentes en la gestión de servicios digitales para el hogar, con altos índices de satisfacción y retención.',
  },
  {
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
      </svg>
    ),
    title: 'Excelencia en Back Office',
    desc: 'Procesos de back office optimizados para maximizar la eficiencia operativa y la calidad en cada interacción.',
  },
]

function ReviewCard({ name, role, text, rating = 5 }) {
  return (
    <div className="card flex-shrink-0 w-72 sm:w-80">
      <div className="flex gap-1 mb-3">
        {Array.from({ length: rating }).map((_, i) => (
          <svg key={i} className="w-4 h-4 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
          </svg>
        ))}
      </div>
      <p className="text-accent-600 text-sm mb-4 leading-relaxed">"{text}"</p>
      <div>
        <p className="font-semibold text-accent-800 text-sm">{name}</p>
        <p className="text-xs text-accent-600">{role}</p>
      </div>
    </div>
  )
}

const reviews = [
  { name: 'María González', role: 'Gerente de Operaciones', text: 'Asiste ING transformó completamente nuestra gestión de clientes. Su equipo es profesional y los resultados superaron nuestras expectativas.' },
  { name: 'Carlos Ruiz', role: 'Director Comercial', text: 'Excelente aliado estratégico. Aumentamos nuestras ventas en un 40% en el primer trimestre gracias a su equipo de telemercadeo.' },
  { name: 'Laura Martínez', role: 'CEO StartupTech', text: 'El soporte técnico que brindan es incomparable. FCR al primer contacto, clientes felices y procesos ágiles.' },
  { name: 'Andrés Mora', role: 'VP Customer Experience', text: 'Llevan más de 2 años trabajando con nosotros y cada día mejoran. Son un equipo comprometido con la excelencia.' },
  { name: 'Sofía Herrera', role: 'Directora de RRHH', text: 'Encontré en Asiste ING no solo un proveedor sino un verdadero socio estratégico. Su talento humano es su mayor fortaleza.' },
]

export default function HomePage() {
  const [vacantes, setVacantes] = useState([])

  useEffect(() => {
    axios.get('/api/blog?limit=3')
      .then(res => setVacantes(res.data?.posts || []))
      .catch(() => {})
  }, [])

  return (
    <div className="pt-16 md:pt-20">

      {/* ── HERO ── */}
      <section className="min-h-[90vh] flex flex-col lg:flex-row overflow-hidden">

        {/* Lado izquierdo — imagen */}
        <div className="lg:w-[62%] h-72 lg:h-auto overflow-hidden">
          <img
            src={heroBg}
            alt="Asiste ING equipo Contact Center"
            className="w-full h-full object-cover object-center"
          />
        </div>

        {/* Lado derecho — azul con texto */}
        <div
          className="flex-1 flex flex-col justify-center px-8 sm:px-12 lg:px-16 py-20 lg:py-0"
          style={{ background: 'linear-gradient(135deg, #1B4899 0%, #00AED2 100%)' }}
        >
          <div className="max-w-xl animate-fadeIn">
            <span className="inline-block bg-white/20 backdrop-blur-sm text-white text-sm font-medium px-4 py-1.5 rounded-full mb-6">
              BPO · Contact Center · Talento Humano
            </span>
            <h1 className="text-4xl sm:text-5xl font-bold text-white leading-tight mb-6">
              Tu aliado estratégico en{' '}
              <span className="text-brand-light">Contact Center</span>
            </h1>
            <p className="text-white/90 text-lg mb-8 leading-relaxed">
              Llevamos el servicio de Contact Center al siguiente nivel. Somos el soporte humano y tecnológico que asegura la excelencia en cada proceso de tu empresa.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 mb-12">
              <Link to="/contacto" className="btn-primary text-center">
                Contáctanos ahora
              </Link>
              <Link to="/nuestros-servicios" className="btn-secondary text-center">
                Ver servicios
              </Link>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 gap-3">
              {[
                { val: '+3',   label: 'Años de experiencia' },
                { val: '#1',   label: 'En ventas de tecnología' },
                { val: '100%', label: 'Compromiso con el cliente' },
                { val: '2028', label: 'Meta de liderazgo BPO' },
              ].map(({ val, label }) => (
                <div key={label} className="bg-white/15 backdrop-blur-sm rounded-xl p-4 text-center border border-white/20">
                  <p className="text-3xl font-bold text-white">{val}</p>
                  <p className="text-white/80 text-xs mt-1">{label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

      </section>

      {/* ── ¿POR QUÉ ELEGIRNOS? ── */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="section-title">
            ¿Por qué <span className="text-gradient">elegirnos</span>?
          </h2>
          <p className="section-subtitle">
            Más que un proveedor de servicios, somos tu aliado estratégico para crecer y diferenciarte en el mercado.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
            {features.map(({ icon, title, desc }) => (
              <div key={title} className="card text-center group hover:bg-gradient-brand hover:text-white transition-all duration-300">
                <div className="w-16 h-16 bg-gradient-brand text-white rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:bg-white/20 transition-all">
                  {icon}
                </div>
                <h3 className="font-bold text-accent-800 mb-2 group-hover:text-white transition-colors text-sm">{title}</h3>
                <p className="text-accent-600 text-xs leading-relaxed group-hover:text-white/90 transition-colors">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── VIDEO CORPORATIVO ── */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="animate-slideIn">
              <span className="text-brand-mid font-semibold text-sm uppercase tracking-wide">Video Corporativo</span>
              <h2 className="text-3xl md:text-4xl font-bold mt-2 mb-4">
                Conoce nuestro <span className="text-gradient">equipo</span> en acción
              </h2>
              <p className="text-accent-600 leading-relaxed mb-6">
                Descubre cómo trabajamos, quiénes somos y por qué somos el aliado ideal para llevar tu negocio al siguiente nivel en Contact Center y BPO.
              </p>
              <Link to="/quienes-somos" className="btn-primary inline-block">
                Conoce más sobre nosotros
              </Link>
            </div>
            <div className="rounded-2xl overflow-hidden shadow-2xl">
              <video
                controls
                className="w-full h-auto"
                poster="/images/portadaje.webp"
              >
                <source src="/video/video_corporativo_1.mp4" type="video/mp4" />
                Tu navegador no soporta video HTML5.
              </video>
            </div>
          </div>
        </div>
      </section>

      {/* ── VACANTES ── */}
      <section
        className="py-20 relative overflow-hidden"
        style={{ background: 'linear-gradient(135deg, #1B4899 0%, #00AED2 50%, #00A6F4 100%)' }}
      >
        <div
          className="absolute inset-0 opacity-10 bg-cover bg-center"
          style={{ backgroundImage: "url('/images/panoramica.jpeg')" }}
        />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="inline-block bg-white/20 text-white text-sm font-medium px-4 py-1.5 rounded-full mb-4">
            Oportunidades laborales
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Únete a nuestro equipo
          </h2>
          <p className="text-white/90 text-lg mb-8 max-w-2xl mx-auto">
            Buscamos personas apasionadas y comprometidas para crecer juntos. ¿Listo para el reto?
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/unete-nuestro-equipo" className="bg-white text-brand-dark font-semibold px-8 py-3 rounded-lg hover:shadow-lg hover:scale-105 transition-all duration-200">
              Postularme ahora
            </Link>
            <a
              href="https://co.computrabajo.com/empresas/ofertas-de-trabajo-de-asiste-ingbpo--5c5691498d4e9ca9"
              target="_blank"
              rel="noopener noreferrer"
              className="border-2 border-white text-white font-semibold px-8 py-3 rounded-lg hover:bg-white hover:text-brand-dark transition-all duration-200"
            >
              Ver en Computrabajo
            </a>
          </div>
        </div>
      </section>

      {/* ── RESEÑAS ── */}
      <section className="py-20 bg-gray-50 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="section-title">
            Lo que dicen nuestros <span className="text-gradient">clientes</span>
          </h2>
          <p className="section-subtitle">
            La confianza de nuestros clientes es nuestra mayor recompensa.
          </p>
          <div className="flex gap-6 overflow-x-auto pb-4 scrollbar-hide">
            {reviews.map((r) => (
              <ReviewCard key={r.name} {...r} />
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA FINAL ── */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            ¿Listo para llevar tu Contact Center al{' '}
            <span className="text-gradient">siguiente nivel</span>?
          </h2>
          <p className="text-accent-600 text-lg mb-8">
            Hablemos sobre cómo Asiste ING puede transformar tu operación.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/contacto" className="btn-primary text-center">
              Solicitar información
            </Link>
            <a
              href="https://wa.me/+573122083674"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 bg-green-500 hover:bg-green-600 text-white font-semibold px-6 py-3 rounded-lg transition-all duration-200 hover:scale-105"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
              </svg>
              Chatear por WhatsApp
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}
