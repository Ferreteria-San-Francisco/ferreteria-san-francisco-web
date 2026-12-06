import { FaCheckCircle, FaCamera, FaWhatsapp, FaExclamationTriangle } from 'react-icons/fa';
import SEO from '../../../shared/components/SEO';
import { WHATSAPP_LOCAL, whatsappUrl } from '../../../shared/config/contacto.js';

const anioActual = new Date().getFullYear();

const vencimiento = `Vencimiento del año en curso (${anioActual}) o posterior, sin excepción.`;

const envases = [
  {
    peso: '10 kg',
    nombre: 'Garrafa',
    requisitos: [
      'Puede ser de cualquier color.',
      'Válvula argentina, del tipo que se usa en el país.',
    ],
    aviso:
      'No recibimos garrafas de otro origen (por ejemplo, bolivianas): aunque se parezcan, su válvula es distinta y no se puede cargar.',
  },
  {
    peso: '15 kg',
    nombre: 'Garrafa',
    requisitos: ['Color blanco o gris.', vencimiento],
  },
  {
    peso: '45 kg',
    nombre: 'Tubo',
    requisitos: [
      'Color blanco o gris.',
      vencimiento,
      'Parche redondo soldado.',
      'Sello regulatorio de YPF.',
    ],
  },
];

const mensajeFoto =
  'Hola! Quiero cambiar un envase de gas. Les mando una foto para que verifiquen si cumple los requisitos.';

export default function GasPage() {
  return (
    <>
      <SEO
        title="Gas YPF"
        description="Requisitos de los envases para el canje de garrafas de 10 y 15 kg y tubos de 45 kg de gas YPF en Ferretería San Francisco."
        url="/gas"
      />

      <section className="max-w-5xl mx-auto px-4 py-16">
        <h1 className="text-4xl font-bold text-center mb-4" style={{ color: 'var(--app-text)' }}>
          Gas YPF
        </h1>
        <div className="w-12 h-1 bg-primary mb-6 rounded-full mx-auto" />

        <p className="max-w-2xl mx-auto text-center text-lg mb-12" style={{ color: 'var(--app-text-muted)' }}>
          Trabajamos únicamente con gas YPF. Para hacer el canje, tu envase tiene que
          cumplir estas condiciones. Revisalas antes de venir o de pedir el envío.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {envases.map((envase) => (
            <article
              key={envase.peso}
              className="rounded-xl p-6 shadow-sm flex flex-col"
              style={{ backgroundColor: 'var(--app-surface)', border: '1px solid var(--app-border)' }}
            >
              <p className="text-sm font-semibold uppercase tracking-wide" style={{ color: 'var(--app-text-muted)' }}>
                {envase.nombre}
              </p>
              <h2 className="text-3xl font-bold text-primary mb-4">{envase.peso}</h2>

              <ul className="space-y-3">
                {envase.requisitos.map((req) => (
                  <li key={req} className="flex gap-2" style={{ color: 'var(--app-text)' }}>
                    <FaCheckCircle className="mt-1 shrink-0 text-green-600" aria-hidden="true" />
                    <span>{req}</span>
                  </li>
                ))}
              </ul>

              {envase.aviso && (
                <p className="mt-5 flex gap-2 rounded-lg bg-amber-100 p-3 text-sm text-amber-900">
                  <FaExclamationTriangle className="mt-0.5 shrink-0" aria-hidden="true" />
                  <span>{envase.aviso}</span>
                </p>
              )}
            </article>
          ))}
        </div>

        {/* Verificación por foto */}
        <div
          className="mt-12 rounded-xl p-6 sm:p-8 text-center"
          style={{ backgroundColor: 'rgba(246, 199, 0, 0.12)', border: '1px solid var(--app-border)' }}
        >
          <FaCamera className="mx-auto mb-3 text-4xl text-primary" aria-hidden="true" />
          <h2 className="text-2xl font-bold mb-2" style={{ color: 'var(--app-text)' }}>
            ¿No estás seguro? Mandanos una foto
          </h2>
          <p className="max-w-2xl mx-auto mb-6" style={{ color: 'var(--app-text-muted)' }}>
            Antes de pedir tu gas, envianos por WhatsApp una foto del envase y te confirmamos
            si cumple los requisitos. Así evitás viajes o envíos de más. Que se vean bien la
            válvula, la fecha de vencimiento y, en los tubos de 45 kg, el parche y el sello.
          </p>
          <a
            href={whatsappUrl(WHATSAPP_LOCAL, mensajeFoto)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-green-600 hover:bg-green-500 px-6 py-3 font-semibold text-white shadow-lg transition-colors"
          >
            <FaWhatsapp className="text-xl" aria-hidden="true" />
            Enviar foto por WhatsApp
          </a>
        </div>
      </section>
    </>
  );
}
