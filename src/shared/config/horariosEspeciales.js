/**
 * Horarios especiales (feriados y fiestas).
 *
 * Cada día se deja de mostrar automáticamente cuando termina, y la sección
 * entera desaparece cuando pasaron todos. Para las próximas fiestas basta con
 * cambiar esta lista (y los datos para Google en index.html).
 *
 * Para previsualizar otra fecha: agregar ?fecha=2026-12-26 a la URL.
 */
export const HORARIOS_FIESTAS = {
  titulo: 'Horarios de las fiestas',
  /** Bloques en que se agrupan los días (cada día dice a cuál pertenece). */
  grupos: [
    { id: 'navidad', titulo: 'Navidad', emoji: '🎄' },
    { id: 'anio-nuevo', titulo: 'Año Nuevo', emoji: '🥂' },
  ],
  dias: [
    {
      fecha: '2026-12-24',
      nombre: 'Nochebuena',
      grupo: 'navidad',
      horario: 'Solo por la mañana · 8:00 a 13:00 hs',
      dibujo: 'pesebre',
      mensaje: 'Que la paz del pesebre llegue a cada hogar.',
    },
    {
      fecha: '2026-12-25',
      nombre: 'Navidad',
      grupo: 'navidad',
      cerrado: true,
      dibujo: 'estrella',
      mensaje: '¡Feliz Navidad! Nos tomamos el día para estar en familia.',
    },
    {
      fecha: '2026-12-31',
      nombre: 'Fin de año',
      grupo: 'anio-nuevo',
      horario: 'Solo por la mañana · 8:00 a 13:00 hs',
      dibujo: 'brindis',
      mensaje: 'Brindamos por todo lo que construimos juntos este año.',
    },
    {
      fecha: '2027-01-01',
      nombre: 'Año Nuevo',
      grupo: 'anio-nuevo',
      cerrado: true,
      dibujo: 'fuegos',
      mensaje: '¡Feliz 2027! Que venga cargado de proyectos.',
    },
  ],
};

function hoy() {
  try {
    const forzada = new URLSearchParams(window.location.search).get('fecha');
    if (forzada && /^\d{4}-\d{2}-\d{2}$/.test(forzada)) return new Date(`${forzada}T12:00:00-03:00`);
  } catch {
    // sin window
  }
  return new Date();
}

/** Días que todavía no terminaron (en hora de Argentina). */
export function diasVigentes(ahora = hoy()) {
  return HORARIOS_FIESTAS.dias.filter((d) => ahora < new Date(`${d.fecha}T23:59:59-03:00`));
}

/** "jueves 24 de diciembre" */
export function fechaLarga(fecha) {
  return new Date(`${fecha}T12:00:00-03:00`).toLocaleDateString('es-AR', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    timeZone: 'America/Argentina/Buenos_Aires',
  });
}
