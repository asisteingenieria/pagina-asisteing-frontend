import { Link } from 'react-router-dom'

export default function CreceConNosotros() {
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
            Desarrollo Profesional
          </span>
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">Crece con Nosotros</h1>
          <p className="text-white/90 text-lg max-w-2xl mx-auto">
            Cualificación de nuestro equipo: el crecimiento de nuestra compañía es el resultado directo del desarrollo de nuestro equipo.
          </p>
        </div>
      </section>

      {/* Propósito */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="text-brand-mid font-semibold text-sm uppercase tracking-wide">Programa de formación</span>
              <h2 className="text-3xl md:text-4xl font-bold mt-2 mb-5">
                Cualificación de <span className="text-gradient">nuestro equipo</span>
              </h2>
              <p className="text-accent-600 leading-relaxed mb-4">
                En ASISTE ING, creemos que el crecimiento de nuestra compañía es el resultado directo del desarrollo de nuestro equipo. Por ello, hemos creado un programa de formación estratégica diseñado para cualificar a nuestro equipo de trabajo, potenciar las habilidades de nuestro equipo y generar un impacto positivo y medible en nuestros resultados operativos.
              </p>
              <p className="text-accent-600 leading-relaxed">
                No solo ofrecemos empleo; <strong className="text-accent-800">construimos futuro</strong> y garantizamos la excelencia en el servicio a través del conocimiento. Como resultado, nuestro equipo accede a un crecimiento profesional y personal que les permite escalar en el mundo laboral, alcanzando sus metas y transformando sus vidas.
              </p>
            </div>

            <div className="bg-gradient-brand rounded-2xl p-8 text-white relative overflow-hidden">
              <div className="absolute top-0 right-0 w-40 h-40 bg-white/10 rounded-full -translate-y-10 translate-x-10" />
              <div className="relative z-10 space-y-6">
                {[
                  {
                    step: '01',
                    title: 'Formación Estratégica',
                    desc: 'Programa diseñado para cualificar y potenciar las habilidades de cada colaborador, generando un impacto positivo y medible en los resultados operativos.',
                  },
                  {
                    step: '02',
                    title: 'Ecosistema de Aprendizaje',
                    desc: 'Metodología que combina la conceptualización teórica y el aprendizaje práctico para preparar a nuestro talento en roles de liderazgo.',
                  },
                  {
                    step: '03',
                    title: 'Construcción de Futuro',
                    desc: 'Nos convertimos en nuestra propia fuente de reclutamiento para cargos de Staff, garantizando crecimiento interno real.',
                  },
                ].map(({ step, title, desc }) => (
                  <div key={step} className="flex gap-4">
                    <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center flex-shrink-0 font-bold text-sm">
                      {step}
                    </div>
                    <div>
                      <h4 className="font-bold mb-1">{title}</h4>
                      <p className="text-white/80 text-sm leading-relaxed">{desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ¿En qué consiste? */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="section-title">¿En qué <span className="text-gradient">consiste</span>?</h2>
          <div className="max-w-4xl mx-auto">
            <div className="bg-white rounded-2xl shadow-sm p-8 md:p-12 text-center mb-10">
              <p className="text-accent-600 leading-relaxed text-lg">
                Es nuestro <strong className="text-accent-800">ecosistema de aprendizaje interno</strong> dedicado a la cualificación y profesionalización de nuestros colaboradores. A través de una metodología que combina la conceptualización teórica y el aprendizaje práctico, preparamos a nuestro talento para asumir roles de liderazgo, convirtiéndonos en nuestra propia fuente de reclutamiento para cargos de Staff.
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              {[
                { icon: '📚', title: 'Capacitación continua', desc: 'Acceso a programas de formación técnica y en habilidades blandas.' },
                { icon: '🏆', title: 'Roles de liderazgo', desc: 'Preparación para asumir cargos de Staff desde adentro de la organización.' },
                { icon: '🌱', title: 'Crecimiento real', desc: 'Escalamiento profesional y personal que transforma vidas.' },
              ].map(({ icon, title, desc }) => (
                <div key={title} className="card text-center">
                  <div className="text-5xl mb-4">{icon}</div>
                  <h3 className="font-bold text-accent-800 mb-2">{title}</h3>
                  <p className="text-accent-600 text-sm">{desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Beneficios */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="section-title">Beneficios de <span className="text-gradient">trabajar con nosotros</span></h2>
          <p className="section-subtitle">Más que un empleo, una experiencia de crecimiento integral.</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { icon: '💰', title: 'Salario competitivo', desc: 'Remuneración acorde al mercado con incentivos por desempeño y metas.' },
              { icon: '📚', title: 'Formación continua', desc: 'Acceso a programas de capacitación técnica y habilidades blandas.' },
              { icon: '🌱', title: 'Plan de carrera', desc: 'Oportunidades reales de crecimiento y ascenso dentro de la empresa.' },
              { icon: '🤝', title: 'Cultura colaborativa', desc: 'Ambiente de trabajo inclusivo, respetuoso y orientado a resultados.' },
              { icon: '⏰', title: 'Estabilidad laboral', desc: 'Contratación directa con todas las prestaciones de ley.' },
              { icon: '🏅', title: 'Reconocimientos', desc: 'Programas de incentivos y reconocimiento al mérito y buen desempeño.' },
            ].map(({ icon, title, desc }) => (
              <div key={title} className="card">
                <div className="text-4xl mb-4">{icon}</div>
                <h3 className="font-bold text-accent-800 mb-2">{title}</h3>
                <p className="text-accent-600 text-sm">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20" style={{ background: 'linear-gradient(135deg, #1B4899 0%, #00AED2 50%, #00A6F4 100%)' }}>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            ¿Estás listo para dar el siguiente paso?
          </h2>
          <p className="text-white/90 text-lg mb-8">
            Únete a Asiste ING y comienza a construir tu futuro profesional hoy.
          </p>
          <Link to="/unete-nuestro-equipo"
            className="bg-white text-brand-dark font-semibold px-10 py-4 rounded-lg hover:shadow-lg hover:scale-105 transition-all duration-200 text-lg inline-block">
            Postularme ahora
          </Link>
        </div>
      </section>
    </div>
  )
}
