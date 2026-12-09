import { FaStar } from 'react-icons/fa';
import { GOOGLE_RESENAS } from '../../../shared/config/contacto.js';

export default function ContactInfo() {
  return (
    <div>
      <h2 className="text-2xl font-semibold text-center text-primary mb-4">
        Más formas de contactarnos
      </h2>
      <div className="space-y-2 text-center" style={{ color: 'var(--app-text-muted)' }}>
        <p>📞 Teléfono: 0381 405-2439</p>
        <p>✉️ Email: ferreteriasanfranciscospc@gmail.com</p>
        <p>📍 Dirección: Las Heras 5ta cuadra, San Pedro de Colalao, Tucumán</p>
      </div>

      <div className="mt-8 text-center">
        <p className="mb-3" style={{ color: 'var(--app-text-muted)' }}>
          ¿Ya nos visitaste? Tu opinión nos ayuda a que más vecinos nos encuentren.
        </p>
        <a
          href={GOOGLE_RESENAS}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-full bg-primary-500 px-6 py-3 font-semibold text-gray-900 shadow-lg transition-colors hover:bg-primary-400"
        >
          <FaStar aria-hidden="true" />
          Dejanos tu opinión en Google
        </a>
      </div>
    </div>
  );
}
