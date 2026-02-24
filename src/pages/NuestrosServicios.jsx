import { Link } from 'react-router-dom'

const servicios = [
  {
    num: '01',
    title: 'Telemercadeo',
    subtitle: 'Ventas Outbound',
    gradient: 'linear-gradient(135deg, #1B4899 0%, #00A6F4 100%)',
    icon: (
      <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
      </svg>
    ),
    desc: 'Contamos con un equipo de alto rendimiento, formado bajo una cultura de empatía y persistencia ética. Transformamos cada contacto en una oportunidad de negocio real, utilizando técnicas de cierre efectivas y una comunicación cálida que garantiza no solo la conversión, sino la fidelización del cliente desde el primer contacto.',
    features: [
      'Equipo de alto rendimiento y persistencia ética',
      'Técnicas de cierre efectivas',
      'Comunicación cálida y cercana',
      'Fidelización desde el primer contacto',
      'Gestión de bases de datos calificadas',
      'Reportes y seguimiento de KPIs',
    ],
  },
  {
    num: '02',
    title: 'Soporte Técnico',
    subtitle: 'Resolución al Primer Contacto (FCR)',
    gradient: 'linear-gradient(135deg, #0f4a8a 0%, #00AED2 100%)',
    icon: (
      <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
      </svg>
    ),
    desc: 'Brindamos asistencia especializada con un equipo humano capaz de escuchar, diagnosticar y resolver incidencias con agilidad. Nos enfocamos en la resolución al primer contacto (FCR), actuando con profesionalismo, respeto y la prudencia necesaria para garantizar que la continuidad operativa de su cliente nunca se vea afectada.',
    features: [
      'Resolución al primer contacto (FCR)',
      'Diagnóstico ágil de incidencias',
      'Profesionalismo y respeto en cada interacción',
      'Continuidad operativa garantizada',
      'Soporte multinivel especializado',
      'Seguimiento y cierre de casos',
    ],
  },
  {
    num: '03',
    title: 'Servicio al Cliente',
    subtitle: 'Atención Inbound',
    gradient: 'linear-gradient(135deg, #00A6F4 0%, #00AED2 100%)',
    icon: (
      <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
      </svg>
    ),
    desc: 'Elevamos el estándar de atención mediante una gestión humana y cercana. Nuestro compromiso es ofrecer soluciones rápidas y efectivas, asegurando que cada usuario se sienta escuchado y valorado. Para nosotros, la excelencia en el servicio no es una opción, es el pilar que sostiene la reputación de su empresa.',
    features: [
      'Gestión humana y cercana',
      'Soluciones rápidas y efectivas',
      'Cada usuario escuchado y valorado',
      'Estándar de excelencia en atención',
      'Gestión multicanal (voz, chat, email)',
      'Métricas de satisfacción NPS y CSAT',
    ],
  },
]

export default function NuestrosServicios() {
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
            Portafolio
          </span>
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">Nuestros Servicios</h1>
          <p className="text-white/90 text-lg max-w-3xl mx-auto">
            En ASISTE ING S.A.S., diseñamos soluciones integrales de contacto orientadas a maximizar la satisfacción del usuario y la rentabilidad de las empresas. Nuestra operación se fundamenta en tres pilares estratégicos:
          </p>
        </div>
      </section>

      {/* Servicios */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-20">
            {servicios.map(({ num, title, subtitle, gradient, icon, desc, features }, idx) => (
              <div
                key={title}
                className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${idx % 2 === 1 ? 'lg:[&>*:first-child]:order-last' : ''}`}
              >
                {/* Card visual */}
                <div className="rounded-2xl p-8 text-white shadow-2xl relative overflow-hidden" style={{ background: gradient }}>
                  <div className="absolute top-0 right-0 w-48 h-48 bg-white/10 rounded-full -translate-y-12 translate-x-12" />
                  <div className="relative z-10">
                    <div className="flex items-center gap-4 mb-6">
                      <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center">{icon}</div>
                      <span className="text-6xl font-black text-white/20">{num}</span>
                    </div>
                    <h3 className="text-3xl font-bold mb-1">{title}</h3>
                    <p className="text-white/80 mb-6">{subtitle}</p>
                    <ul className="space-y-2">
                      {features.map(f => (
                        <li key={f} className="flex items-center gap-2 text-white/90 text-sm">
                          <div className="w-4 h-4 bg-white/20 rounded-full flex items-center justify-center flex-shrink-0">
                            <svg className="w-2.5 h-2.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                            </svg>
                          </div>
                          {f}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Texto */}
                <div>
                  <span className="text-brand-mid font-semibold text-sm uppercase tracking-wide">{num} — {subtitle}</span>
                  <h3 className="text-3xl font-bold mt-2 mb-4">{title}</h3>
                  <p className="text-accent-600 leading-relaxed mb-6">{desc}</p>
                  <Link to="/unete-nuestro-equipo" className="btn-primary inline-block">
                    Solicitar información
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20" style={{ background: 'linear-gradient(135deg, #1B4899 0%, #00AED2 50%, #00A6F4 100%)' }}>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">¿Listo para optimizar tu operación?</h2>
          <p className="text-white/90 text-lg mb-8">Contáctanos y diseñemos juntos la solución perfecta para tu empresa.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/unete-nuestro-equipo" className="bg-white text-brand-dark font-semibold px-8 py-3 rounded-lg hover:shadow-lg hover:scale-105 transition-all duration-200">
              Solicitar propuesta
            </Link>
            <a href="https://wa.me/+573122083674" target="_blank" rel="noopener noreferrer"
              className="border-2 border-white text-white font-semibold px-8 py-3 rounded-lg hover:bg-white hover:text-brand-dark transition-all duration-200">
              Chatear por WhatsApp
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}
