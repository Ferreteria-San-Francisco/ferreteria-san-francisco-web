import { Link } from 'react-router-dom';
import HeroImg from '../../../assets/images/hero-ferreteria.jpg';
import { isNavidad } from '../../../shared/config/seasonal.js';
import { diasVigentes } from '../../../shared/config/horariosEspeciales.js';

import { WHATSAPP_PERSONAL as WHATSAPP_NUMBER } from '../../../shared/config/contacto.js';
const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    'Hola, quería hacer una consulta.'
)}`;

export default function Hero() {
    const navidad = isNavidad();
    const hayHorariosEspeciales = diasVigentes().length > 0;

    return (
        <section className="mb-16 text-center">
            <div className="relative min-h-96 overflow-hidden rounded-xl shadow-lg">

                <img
                    src={HeroImg}
                    alt="Ferretería San Francisco"
                    className="absolute inset-0 w-full h-full object-cover"
                />

                {/* Oscurecido para que el texto se lea bien sobre la foto */}
                <div className="absolute inset-0 bg-gradient-to-b from-black/45 via-black/60 to-black/50" />

                <div className="relative min-h-96 flex flex-col justify-center items-center px-4 py-10">
                    <p className="text-2xl sm:text-3xl mb-3 text-white drop-shadow-[0_2px_6px_rgba(0,0,0,0.85)]">
                        Todo para tu casa, tu obra y tu campo
                    </p>

                    <h1 className="text-4xl sm:text-5xl font-bold text-primary-light drop-shadow-[0_3px_8px_rgba(0,0,0,0.95)]">
                        Ferretería San Francisco
                    </h1>

                    <p className="mt-4 max-w-xl text-white text-base sm:text-lg drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]">
                        Ferretería, herramientas, gas YPF y asesoramiento técnico en un solo lugar.
                    </p>

                    <div className="mt-6 flex flex-col sm:flex-row gap-3 pointer-events-auto">
                        <Link
                            to="/productos"
                            className="rounded-full bg-primary-500 hover:bg-primary-400 px-6 py-3 font-semibold text-gray-900 shadow-lg transition-colors"
                        >
                            Ver productos
                        </Link>
                        <a
                            href={whatsappUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="rounded-full bg-green-600 hover:bg-green-500 px-6 py-3 font-semibold text-white shadow-lg transition-colors"
                        >
                            Consultar por WhatsApp
                        </a>
                    </div>

                    {navidad && (
                        <p className="mt-5 text-sm sm:text-base text-white/90 drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]">
                            {hayHorariosEspeciales
                                ? '🎄 Mirá abajo nuestros horarios especiales de las fiestas'
                                : '🎄 ¡Felices fiestas!'}
                        </p>
                    )}
                </div>

            </div>
        </section>
    );
}
