import { useEffect, useState } from 'react';

// Guirnalda clásica de lucecitas: rojo, amarillo y verde alternados.
const COLORS = ['#F43F5E', '#FACC15', '#22C55E'];

// Lucecitas chiquitas y tupidas, una cada ~25px (ver .navidad-lights--movil en globals.css).
const BULBS_ESCRITORIO = 60;
const BULBS_MOVIL = 24;
const MOVIL_QUERY = '(max-width: 640px)';

function useEsMovil() {
  const [esMovil, setEsMovil] = useState(
    () =>
      typeof window !== 'undefined' && window.matchMedia?.(MOVIL_QUERY).matches
  );

  useEffect(() => {
    const mq = window.matchMedia?.(MOVIL_QUERY);
    if (!mq) return;
    const onChange = (e) => setEsMovil(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  return esMovil;
}

// Cable casi recto con una ondita suave entre lucecita y lucecita, que cuelgan
// justo debajo. Coordenadas en un viewBox de 100 x 10.
function armarGuirnalda(cantidad) {
  const step = 100 / cantidad;
  const wirePath =
    'M0,3 ' +
    Array.from({ length: cantidad }, (_, i) => {
      const center = (i + 0.5) * step;
      const end = (i + 1) * step;
      return `Q${center},9 ${end},3`;
    }).join(' ');

  const bulbs = Array.from({ length: cantidad }, (_, i) => ({
    left: (i + 0.5) * step,
    color: COLORS[i % COLORS.length],
    duration: 1.4 + ((i * 7) % 10) / 10, // 1.4s – 2.3s
    delay: -((i * 3) % 8) / 4, // desfasadas para que no titilen todas juntas
  }));

  return { wirePath, bulbs };
}

const GUIRNALDA_ESCRITORIO = armarGuirnalda(BULBS_ESCRITORIO);
const GUIRNALDA_MOVIL = armarGuirnalda(BULBS_MOVIL);

// Modo oscuro: tira de lucecitas cálidas (blanco tibio) colgando en guirnaldas
// largas, como las de un patio. El viewBox usa la misma altura en px que el
// contenedor, así las lucecitas (en %/px) quedan justo sobre el cable.
// `tamanos`: diámetros posibles de las lamparitas en px; se reparten al azar
// (con semilla fija) para que no queden en un patrón repetido.
function armarGuirnaldaCalida(tramos, lucesPorTramo, alto, caida, tamanos) {
  const ancho = 100 / tramos;
  const yCable = 2;
  const wirePath =
    `M0,${yCable} ` +
    Array.from({ length: tramos }, (_, i) => {
      const centro = (i + 0.5) * ancho;
      const fin = (i + 1) * ancho;
      // Punto de control al doble de la caída: la curva baja justo `caida` px.
      return `Q${centro},${yCable + caida * 2} ${fin},${yCable}`;
    }).join(' ');

  // Semilla fija: los tamaños quedan siempre iguales entre renders.
  let s = 11;
  const rand = () => (s = (s * 9301 + 49297) % 233280) / 233280;

  const bulbs = [];
  for (let i = 0; i < tramos; i++) {
    for (let j = 0; j < lucesPorTramo; j++) {
      const t = (j + 0.5) / lucesPorTramo;
      const n = i * lucesPorTramo + j;
      bulbs.push({
        left: (i + t) * ancho,
        top: yCable + caida * 4 * t * (1 - t),
        size: tamanos[Math.floor(rand() * tamanos.length)],
        // Intermitentes a distinto ritmo para que no se apaguen todas juntas
        duration: 2.2 + ((n * 7) % 13) / 4, // 2.2s – 5.2s
        delay: -((n * 5) % 17) / 3,
      });
    }
  }

  return { wirePath, bulbs, viewBox: `0 0 100 ${alto}` };
}

const CALIDA_ESCRITORIO = armarGuirnaldaCalida(12, 8, 30, 16, [3, 4, 5, 7]);
const CALIDA_MOVIL = armarGuirnaldaCalida(5, 6, 22, 11, [2.5, 3, 4, 5]);

// Pseudo-aleatorio con semilla fija: los destellos quedan siempre en el mismo
// lugar (no cambian entre renders) pero sin verse en fila.
function armarDestellos(cantidad, semilla) {
  let s = semilla;
  const rand = () => {
    s = (s * 9301 + 49297) % 233280;
    return s / 233280;
  };
  return Array.from({ length: cantidad }, (_, i) => ({
    left: ((i + rand()) / cantidad) * 100,
    top: 10 + rand() * 80,
    // 1 de cada 3 es una estrellita ✦, el resto son puntitos de luz
    estrella: i % 3 === 0,
    size: i % 3 === 0 ? 0.55 + rand() * 0.45 : 2 + rand() * 2.5,
    // En modo claro cada destello toma un color de la guirnalda (rojo, verde o
    // dorado); las estrellitas van rotando de color entre sí.
    tono: (i + Math.floor(i / 3)) % 3,
    duration: 2.4 + rand() * 2.4,
    delay: -rand() * 5,
  }));
}

const DESTELLOS_ESCRITORIO = armarDestellos(100, 7);
const DESTELLOS_MOVIL = armarDestellos(45, 7);

export default function NavidadLights() {
  const esMovil = useEsMovil();
  const { wirePath, bulbs } = esMovil ? GUIRNALDA_MOVIL : GUIRNALDA_ESCRITORIO;
  const destellos = esMovil ? DESTELLOS_MOVIL : DESTELLOS_ESCRITORIO;
  const calida = esMovil ? CALIDA_MOVIL : CALIDA_ESCRITORIO;

  return (
    <>
      <div className="navidad-sparkles" aria-hidden="true">
        {destellos.map((s, i) =>
          s.estrella ? (
            <span
              key={i}
              className={`navidad-sparkle navidad-tono-${s.tono}`}
              style={{
                left: `${s.left}%`,
                top: `${s.top}%`,
                fontSize: `${s.size}rem`,
                animationDuration: `${s.duration}s`,
                animationDelay: `${s.delay}s`,
              }}
            >
              ✦
            </span>
          ) : (
            <span
              key={i}
              className={`navidad-dot navidad-tono-${s.tono}`}
              style={{
                left: `${s.left}%`,
                top: `${s.top}%`,
                width: `${s.size}px`,
                height: `${s.size}px`,
                animationDuration: `${s.duration}s`,
                animationDelay: `${s.delay}s`,
              }}
            />
          )
        )}
      </div>

      {/* Modo oscuro: lucecitas cálidas en guirnaldas largas */}
      <div
        className={`navidad-calida${esMovil ? ' navidad-calida--movil' : ''}`}
        aria-hidden="true"
      >
        <svg
          className="navidad-calida-wire"
          viewBox={calida.viewBox}
          preserveAspectRatio="none"
        >
          <path d={calida.wirePath} />
        </svg>
        {calida.bulbs.map((b, i) => (
          <span
            key={i}
            className="navidad-calida-bulb"
            style={{
              left: `${b.left}%`,
              top: `${b.top}px`,
              fontSize: `${b.size}px`,
              animationDuration: `${b.duration}s`,
              animationDelay: `${b.delay}s`,
            }}
          />
        ))}
      </div>

      {/* Modo claro: guirnalda de colores */}
      <div
        className={`navidad-lights${esMovil ? ' navidad-lights--movil' : ''}`}
        aria-hidden="true"
      >
        <svg
          className="navidad-wire"
          viewBox="0 0 100 10"
          preserveAspectRatio="none"
        >
          <path d={wirePath} />
        </svg>
        {bulbs.map((b, i) => (
          <span
            key={i}
            className="navidad-bulb"
            style={{
              left: `${b.left}%`,
              '--bulb': b.color,
              animationDuration: `${b.duration}s`,
              animationDelay: `${b.delay}s`,
            }}
          />
        ))}
      </div>
    </>
  );
}
