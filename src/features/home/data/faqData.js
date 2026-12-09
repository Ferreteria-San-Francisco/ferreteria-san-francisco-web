import { diasVigentes, fechaLarga } from '../../../shared/config/horariosEspeciales.js';

const HORARIO_HABITUAL = 'Lunes a sábados de 8:00 - 13:00 hs y 17:00 - 21:00 hs. Domingos de 8:30 - 13:00 hs.';

// Durante las fiestas suma los días con horario especial; después vuelve al texto de siempre.
function respuestaHorarios() {
  const especiales = diasVigentes();
  if (especiales.length === 0) return HORARIO_HABITUAL;
  return [
    HORARIO_HABITUAL,
    ...especiales.map((d) => {
      const fecha = fechaLarga(d.fecha);
      const dia = fecha.charAt(0).toUpperCase() + fecha.slice(1);
      return `${dia} (${d.nombre}): ${d.cerrado ? 'cerrado todo el día' : d.horario.toLowerCase()}.`;
    }),
  ];
}

const faqData = [
  {
    question: '¿Hacen envíos a domicilio?',
    answer: 'Sí, realizamos entregas a domicilio y obras dentro de la zona. Consultanos por costos y disponibilidad.',
  },
  {
    question: '¿Cuáles son los horarios de atención?',
    answer: respuestaHorarios(),
  },
  {
    question: '¿Puedo pedir presupuesto?',
    answer: 'Por supuesto. Podés solicitarlo por WhatsApp, teléfono o directamente desde el formulario de contacto.',
  },
  {
    question: '¿Cuáles son los métodos de pago disponibles?',
    answer: 'Aceptamos efectivo, tarjetas de crédito y débito, y transferencias bancarias.',
  },
  {
    question: '¿Cuánto sale el gas?',
    answer: 'El precio varía, así que te lo confirmamos directo por WhatsApp o teléfono. Trabajamos únicamente con gas YPF.',
    link: { to: '/gas', label: 'Ver la sección Gas YPF' },
  },
  {
    question: '¿Qué requisitos tiene que cumplir mi garrafa o tubo de gas?',
    answer: [
      'Garrafa de 10 kg: puede ser de cualquier color, pero la válvula tiene que ser argentina. No recibimos garrafas de otro origen (por ejemplo, bolivianas) porque su válvula es distinta.',
      'Garrafa de 15 kg: blanca o gris, con vencimiento del año en curso o posterior, sin excepción.',
      'Tubo de 45 kg: blanco o gris, con vencimiento del año en curso o posterior, parche redondo soldado y sello regulatorio de YPF.',
      'Antes de pedir, mandanos una foto del envase por WhatsApp y te confirmamos si cumple.',
    ],
    link: { to: '/gas', label: 'Ver requisitos completos' },
  },
  {
    question: '¿Tienen tal producto disponible?',
    answer: 'No contamos con un catálogo en tiempo real acá en el chat, pero te confirmamos disponibilidad al instante por WhatsApp.',
  },
];

export default faqData;
