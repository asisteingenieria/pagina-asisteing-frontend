import { Link } from 'react-router-dom'

export default function Terminos() {
  return (
    <div className="pt-16 md:pt-20">

      {/* Hero */}
      <section
        className="relative py-20"
        style={{ background: 'linear-gradient(135deg, #1B4899 0%, #00AED2 50%, #00A6F4 100%)' }}
      >
        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Política de Tratamiento de Datos Personales
          </h1>
          <p className="text-white/90 text-lg">
            Conforme a la Ley 1581 de 2012 y el Decreto 1377 de 2013
          </p>
          <p className="text-white/70 text-sm mt-2">Última actualización: enero de 2025</p>
        </div>
      </section>

      {/* Contenido */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-2xl shadow-sm p-8 md:p-12 space-y-10">

            {/* Identificación */}
            <div>
              <h2 className="text-2xl font-bold text-gradient mb-4">1. Identificación del Responsable</h2>
              <div className="bg-blue-50 rounded-xl p-5 text-sm space-y-2 text-accent-700">
                <p><strong>Razón social:</strong> Asiste ING S.A.S.</p>
                <p><strong>Domicilio:</strong> Carrera 42 Bis # 17A – 53, Bogotá, Colombia</p>
                <p><strong>Teléfono:</strong> +57 312 208 3674</p>
                <p><strong>Correo electrónico:</strong> contacto@asisteingsas.com</p>
              </div>
            </div>

            {/* Marco legal */}
            <div>
              <h2 className="text-2xl font-bold text-gradient mb-4">2. Marco Legal</h2>
              <p className="text-accent-600 leading-relaxed">
                La presente política de tratamiento de datos personales se rige por la Ley Estatutaria 1581 de 2012 "Por la cual se dictan disposiciones generales para la protección de datos personales", el Decreto 1377 de 2013 y demás normas que la complementen, modifiquen o sustituyan.
              </p>
            </div>

            {/* Principios */}
            <div>
              <h2 className="text-2xl font-bold text-gradient mb-4">3. Principios del Tratamiento</h2>
              <ul className="space-y-3 text-accent-600">
                {[
                  { title: 'Legalidad', desc: 'El tratamiento de datos se efectuará conforme a las disposiciones legales vigentes.' },
                  { title: 'Finalidad', desc: 'El tratamiento responde a una finalidad legítima informada al titular.' },
                  { title: 'Libertad', desc: 'El tratamiento solo puede realizarse con el consentimiento previo, expreso e informado del titular.' },
                  { title: 'Veracidad', desc: 'La información tratada debe ser veraz, completa, exacta y actualizada.' },
                  { title: 'Transparencia', desc: 'El titular tendrá derecho a obtener información sobre los datos que se traten.' },
                  { title: 'Seguridad', desc: 'Se adoptarán medidas técnicas para evitar adulteración, pérdida o acceso no autorizado.' },
                  { title: 'Confidencialidad', desc: 'Las personas que intervienen en el tratamiento están obligadas a guardar reserva.' },
                ].map(({ title, desc }) => (
                  <li key={title} className="flex items-start gap-3">
                    <div className="w-5 h-5 bg-gradient-brand rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                      <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <p><strong className="text-accent-800">{title}:</strong> {desc}</p>
                  </li>
                ))}
              </ul>
            </div>

            {/* Datos recopilados */}
            <div>
              <h2 className="text-2xl font-bold text-gradient mb-4">4. Datos Personales Recopilados</h2>
              <p className="text-accent-600 mb-4">Asiste ING S.A.S. puede recopilar los siguientes datos personales:</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {[
                  'Nombre completo', 'Número de identificación', 'Edad', 'Dirección de correo electrónico',
                  'Número de teléfono', 'Código postal', 'Información de experiencia laboral',
                  'Datos de contacto adicionales',
                ].map(item => (
                  <div key={item} className="flex items-center gap-2 text-accent-700 text-sm">
                    <div className="w-1.5 h-1.5 bg-brand-mid rounded-full flex-shrink-0" />
                    {item}
                  </div>
                ))}
              </div>
            </div>

            {/* Finalidades */}
            <div>
              <h2 className="text-2xl font-bold text-gradient mb-4">5. Finalidades del Tratamiento</h2>
              <p className="text-accent-600 mb-4">Los datos personales serán tratados para las siguientes finalidades:</p>
              <ul className="space-y-2 text-accent-600">
                {[
                  'Gestionar solicitudes de contacto y atención al cliente',
                  'Procesar postulaciones laborales y procesos de selección',
                  'Enviar información comercial sobre nuestros servicios (con consentimiento)',
                  'Cumplir obligaciones legales y contractuales',
                  'Mejorar nuestros servicios y la experiencia del usuario',
                  'Estadísticas internas y análisis de operaciones',
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <span className="text-brand-mid font-bold flex-shrink-0">{String(i + 1).padStart(2, '0')}.</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            {/* Derechos del titular */}
            <div>
              <h2 className="text-2xl font-bold text-gradient mb-4">6. Derechos del Titular</h2>
              <p className="text-accent-600 mb-4">
                Como titular de datos personales, usted tiene los siguientes derechos consagrados en la Ley 1581 de 2012:
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[
                  { icon: '👁️', title: 'Conocer', desc: 'Acceder gratuitamente a sus datos personales.' },
                  { icon: '✏️', title: 'Actualizar', desc: 'Solicitar la actualización de sus datos.' },
                  { icon: '🔧', title: 'Rectificar', desc: 'Solicitar la corrección de datos inexactos.' },
                  { icon: '🚫', title: 'Suprimir', desc: 'Solicitar la eliminación de sus datos.' },
                  { icon: '📋', title: 'Revocar', desc: 'Retirar la autorización de tratamiento.' },
                  { icon: '📞', title: 'Reclamar', desc: 'Presentar quejas ante la SIC.' },
                ].map(({ icon, title, desc }) => (
                  <div key={title} className="flex gap-3 bg-gray-50 rounded-xl p-4">
                    <span className="text-2xl">{icon}</span>
                    <div>
                      <p className="font-semibold text-accent-800 text-sm">{title}</p>
                      <p className="text-accent-600 text-xs">{desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Ejercicio de derechos */}
            <div>
              <h2 className="text-2xl font-bold text-gradient mb-4">7. Ejercicio de Derechos</h2>
              <p className="text-accent-600 leading-relaxed mb-4">
                Para ejercer sus derechos, el titular podrá contactarnos a través de los siguientes canales:
              </p>
              <div className="bg-blue-50 rounded-xl p-5 space-y-2 text-sm text-accent-700">
                <p><strong>Correo:</strong> contacto@asisteingsas.com</p>
                <p><strong>Teléfono:</strong> +57 312 208 3674</p>
                <p><strong>Dirección:</strong> Carrera 42 Bis # 17A – 53, Bogotá, Colombia</p>
                <p><strong>Horario:</strong> Lunes a Viernes, 8:00 AM – 5:00 PM</p>
              </div>
              <p className="text-accent-600 text-sm mt-4">
                Las solicitudes serán atendidas en los términos establecidos por la Ley 1581 de 2012: dentro de los diez (10) días hábiles siguientes a la recepción de la consulta, y dentro de los quince (15) días hábiles para los reclamos.
              </p>
            </div>

            {/* Seguridad */}
            <div>
              <h2 className="text-2xl font-bold text-gradient mb-4">8. Medidas de Seguridad</h2>
              <p className="text-accent-600 leading-relaxed">
                Asiste ING S.A.S. implementa medidas técnicas, humanas y administrativas para proteger los datos personales y evitar su adulteración, pérdida, consulta, uso o acceso no autorizado o fraudulento. Nuestros sistemas utilizan protocolos de seguridad estándar de la industria para garantizar la confidencialidad e integridad de la información.
              </p>
            </div>

            {/* Transferencia */}
            <div>
              <h2 className="text-2xl font-bold text-gradient mb-4">9. Transferencia y Transmisión</h2>
              <p className="text-accent-600 leading-relaxed">
                Asiste ING S.A.S. no vende, comparte ni transfiere datos personales a terceros sin el consentimiento del titular, salvo en los casos autorizados por la ley. Cuando sea necesario compartir información con terceros para el cumplimiento de las finalidades descritas, se garantizará que dichos terceros ofrezcan niveles adecuados de protección de datos.
              </p>
            </div>

            {/* Vigencia */}
            <div>
              <h2 className="text-2xl font-bold text-gradient mb-4">10. Vigencia de la Política</h2>
              <p className="text-accent-600 leading-relaxed">
                Esta política entra en vigencia a partir de enero de 2025 y permanecerá vigente hasta su modificación o derogación por parte de Asiste ING S.A.S., quien se reserva el derecho de actualizarla en cualquier momento, informando de ello a los titulares según las normas vigentes.
              </p>
            </div>

            {/* Autoridad */}
            <div className="border-t border-gray-100 pt-8">
              <h2 className="text-xl font-bold text-accent-800 mb-3">Autoridad de Control</h2>
              <p className="text-accent-600 text-sm leading-relaxed">
                La Superintendencia de Industria y Comercio (SIC) es la autoridad de protección de datos en Colombia. Para presentar quejas o consultas adicionales puede comunicarse con la SIC en{' '}
                <a href="https://www.sic.gov.co" target="_blank" rel="noopener noreferrer" className="text-brand-dark hover:underline">
                  www.sic.gov.co
                </a>.
              </p>
            </div>
          </div>

          <div className="mt-8 text-center">
            <Link to="/contacto" className="btn-primary inline-block">
              ¿Tienes preguntas? Contáctanos
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
