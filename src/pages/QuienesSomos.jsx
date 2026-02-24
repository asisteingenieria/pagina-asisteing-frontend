import { Link } from 'react-router-dom'

export default function QuienesSomos() {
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
            Conócenos
          </span>
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">Quiénes Somos</h1>
          <p className="text-white/90 text-lg max-w-2xl mx-auto">
            Un centro de contacto integral especializado en la gestión estratégica de interacciones.
          </p>
        </div>
      </section>

      {/* Video + ¿Quiénes somos? */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="rounded-2xl overflow-hidden shadow-2xl">
              <video controls className="w-full h-auto" poster="/images/portadaje.webp">
                <source src="/video/video_corporativo_1.mp4" type="video/mp4" />
                Tu navegador no soporta video HTML5.
              </video>
            </div>
            <div>
              <span className="text-brand-mid font-semibold text-sm uppercase tracking-wide">Nuestra identidad</span>
              <h2 className="text-3xl md:text-4xl font-bold mt-2 mb-5">
                ¿Quiénes <span className="text-gradient">somos</span>?
              </h2>
              <p className="text-accent-600 leading-relaxed mb-4">
                En Asiste ING S.A.S., somos un centro de contacto integral (Contact Center & BPO) especializado en la gestión estratégica de interacciones. Entendemos que cada llamada, mensaje o contacto es una oportunidad para fortalecer el vínculo entre las empresas y sus usuarios, por ende, uno de nuestros enfoques es la formación para construir un equipo cualificado.
              </p>
              <p className="text-accent-600 leading-relaxed">
                Con una sólida infraestructura técnica y humana, operamos bajo un modelo de excelencia en servicios Inbound (recepción), Outbound (emisión) y E-commerce, brindando soluciones reales en Telemercadeo y Atención al Cliente.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ¿Por qué elegirnos? */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="section-title">
            ¿Por qué <span className="text-gradient">elegirnos</span>?
          </h2>
          <p className="section-subtitle">
            No somos simplemente un proveedor de servicios de voz; somos el brazo operativo que garantiza la eficiencia de su empresa.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: (
                  <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                ),
                title: 'Talento Humano Cualificado',
                desc: 'Nuestro equipo no solo está capacitado en herramientas tecnológicas, sino que posee una formación de calidez y orientación al logro, lo que nos permite cerrar ventas y resolver requerimientos con una asertividad superior.',
              },
              {
                icon: (
                  <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                ),
                title: 'Tecnología y Seguridad',
                desc: 'Implementamos aplicativos seguros y confiables que respaldan nuestra operación, garantizando la protección de los datos y la transparencia en cada proceso.',
              },
              {
                icon: (
                  <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                ),
                title: 'Resiliencia Comercial',
                desc: 'Nos adaptamos a las dinámicas cambiantes del mercado, manteniendo siempre un enfoque ético y profesional que asegura la rentabilidad y el crecimiento constante de nuestros aliados.',
              },
            ].map(({ icon, title, desc }) => (
              <div key={title} className="card group hover:bg-gradient-brand hover:text-white transition-all duration-300">
                <div className="w-16 h-16 bg-gradient-brand text-white rounded-2xl flex items-center justify-center mb-5 group-hover:bg-white/20 transition-all">
                  {icon}
                </div>
                <h3 className="font-bold text-xl text-accent-800 mb-3 group-hover:text-white transition-colors">{title}</h3>
                <p className="text-accent-600 leading-relaxed group-hover:text-white/90 transition-colors text-sm">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Misión y Visión */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="section-title">
            Nuestra <span className="text-gradient">Identidad</span>
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-12">
            {/* Misión */}
            <div className="relative overflow-hidden rounded-2xl p-8 text-white" style={{ background: 'linear-gradient(135deg, #1B4899 0%, #00AED2 100%)' }}>
              <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -translate-y-8 translate-x-8" />
              <div className="relative z-10">
                <div className="w-14 h-14 bg-white/20 rounded-2xl flex items-center justify-center mb-6">
                  <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <h3 className="text-2xl font-bold mb-4">Misión</h3>
                <p className="text-white/90 leading-relaxed text-sm">
                  En ASISTE ING S.A.S., transformamos cada contacto en una solución de valor. Somos expertos en servicios de Contact Center, especializados en Telemercadeo, Soporte Técnico y Servicio al Cliente. Nuestro diferencial radica en un talento humano excepcional, definido por su calidez y una cultura de orientación al logro. A través de procesos de capacitación continua, potenciamos las habilidades comerciales de nuestros agentes para garantizar un servicio ágil, asertivo y profundamente comprometido con los objetivos de nuestros clientes.
                </p>
              </div>
            </div>

            {/* Visión */}
            <div className="relative overflow-hidden rounded-2xl p-8 text-white" style={{ background: 'linear-gradient(135deg, #0f4a8a 0%, #00A6F4 100%)' }}>
              <div className="absolute bottom-0 left-0 w-32 h-32 bg-white/10 rounded-full translate-y-8 -translate-x-8" />
              <div className="relative z-10">
                <div className="w-14 h-14 bg-white/20 rounded-2xl flex items-center justify-center mb-6">
                  <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                  </svg>
                </div>
                <h3 className="text-2xl font-bold mb-4">Visión</h3>
                <p className="text-white/90 leading-relaxed text-sm">
                  Para el cierre de 2028, consolidarnos como el aliado estratégico líder en el sector BPO y Contact Center, siendo referentes indiscutibles por nuestra alta fidelización de clientes, eficiencia operativa y rentabilidad. Aspiramos a ser reconocidos no solo por nuestra capacidad técnica, sino por la absoluta confiabilidad y calidad humana que imprimimos en cada proceso.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-4">¿Quieres formar parte de nuestra historia?</h2>
          <p className="text-accent-600 mb-8">Únete a nuestro equipo o contáctanos para explorar cómo podemos ser tu aliado estratégico.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/unete-nuestro-equipo" className="btn-primary text-center">Únete al equipo</Link>
            <Link to="/nuestros-servicios" className="border-2 border-brand-dark text-brand-dark font-semibold px-6 py-3 rounded-lg hover:bg-brand-dark hover:text-white transition-all duration-200 text-center">
              Ver servicios
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
