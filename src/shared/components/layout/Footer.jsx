import { Link } from 'react-router-dom';
import { FaInstagram, FaWhatsapp, FaStar } from 'react-icons/fa';
import { WHATSAPP_LOCAL, GOOGLE_RESENAS, whatsappUrl } from '../../config/contacto.js';

const REDES = [
  // Facebook quitado hasta recuperar la administración de la página (fue hackeada).
  { nombre: 'Instagram', href: 'https://www.instagram.com/sanfrancisco.spc/', Icono: FaInstagram },
  { nombre: 'WhatsApp', href: whatsappUrl(WHATSAPP_LOCAL), Icono: FaWhatsapp },
];

const Footer = ({ navidad = false }) => {
  return (
<footer className="py-12 mt-20 transition-colors duration-300" style={{ backgroundColor: 'var(--app-footer-bg)', color: 'var(--app-footer-text)' }}>
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-10">
        <div>
          <h3 className="text-xl font-bold text-primary-light mb-4">
            Ferretería San Francisco
          </h3>
          <div className="w-12 h-1 bg-primary mb-4 rounded-full" />
          <p className="text-sm leading-relaxed">
            Todo para tu obra, mantenimiento y proyectos. Calidad, experiencia y
            atención cercana.
          </p>
        </div>

        <div>
          <h4 className="text-lg font-semibold text-primary-light mb-4">
            Servicios
          </h4>
          <ul className="space-y-2 text-sm">
            <li>Artículos de ferretería</li>
            <li>Electricidad y sanitarios</li>
            <li>Herramientas y construcción</li>
            <li>Aberturas y forrajería</li>
            <li>Bicicletería, bazar y librería</li>
          </ul>
        </div>

        <div>
          <h4 className="text-lg font-semibold text-primary-light mb-4">
            Contacto
          </h4>
          <ul className="space-y-2 text-sm">
            <li>📍 Las Heras 5ta cuadra, San Pedro de Colalao, Tucumán</li>
            <li>📞 0381 405-2439</li>
            <li>🕒 Lunes a Sábados · 8:00 - 13:00 hs y 17:00 - 21:00 hs</li>
            <li>🕒 Domingos · 8:30 - 13:00 hs</li>
          </ul>
        </div>

        <div>
          <h4 className="text-lg font-semibold text-primary-light mb-4">
            Seguinos
          </h4>
          <div className="flex gap-3">
            {REDES.map(({ nombre, href, Icono }) => (
              <a
                key={nombre}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={nombre}
                title={nombre}
                className="flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-xl transition hover:bg-primary hover:text-gray-900"
              >
                <Icono aria-hidden="true" />
              </a>
            ))}
          </div>

          <a
            href={GOOGLE_RESENAS}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 inline-flex items-center gap-2 rounded-full bg-primary px-4 py-2 text-sm font-semibold text-gray-900 transition hover:brightness-110"
          >
            <FaStar aria-hidden="true" />
            Dejanos tu opinión en Google
          </a>
        </div>
      </div>

      <div className="border-t border-gray-700 mt-10 pt-6 text-center text-xs text-text-medium">
        {navidad && (
          <p className="text-base font-semibold text-primary-light mb-3">
            🎄 ¡Felices Fiestas y próspero 2027! 🎄
          </p>
        )}
        <div>
          © {new Date().getFullYear()} Ferretería San Francisco. Todos los
          derechos reservados.
        </div>

        <div className="mt-2">
          <Link to="/privacidad" className="underline hover:text-primary transition">
            Política de privacidad
          </Link>
          {" · "}
          Iconos de{" "}
          <a
            href="https://www.flaticon.es/"
            target="_blank"
            rel="noopener noreferrer"
            className="underline hover:text-primary transition"
          >
            Flaticon
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
