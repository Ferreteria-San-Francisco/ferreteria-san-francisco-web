import { useEffect, useState } from 'react';

const COLORS = ['#EF4444', '#FACC15', '#22C55E', '#3B82F6', '#F97316'];

// En el celular van más lamparitas y más chicas (ver .navidad-lights--movil en globals.css).
const BULBS_ESCRITORIO = 20;
const BULBS_MOVIL = 30;
const MOVIL_QUERY = '(max-width: 640px)';

function useEsMovil() {
  const [esMovil, setEsMovil] = useState(
    () => typeof window !== 'undefined' && window.matchMedia?.(MOVIL_QUERY).matches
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

// Cable en guirnalda: sube en los extremos de cada tramo y cae en el centro,
// donde cuelga cada lamparita. Coordenadas en un viewBox de 100 x 10.
function armarGuirnalda(cantidad) {
  const step = 100 / cantidad;
  const wirePath =
    'M0,1 ' +
    Array.from({ length: cantidad }, (_, i) => {
      const center = (i + 0.5) * step;
      const end = (i + 1) * step;
      return `Q${center},13 ${end},1`;
    }).join(' ');

  const bulbs = Array.from({ length: cantidad }, (_, i) => ({
    left: (i + 0.5) * step,
    color: COLORS[i % COLORS.length],
    duration: 1.2 + ((i * 7) % 10) / 10, // 1.2s – 2.1s
    delay: -((i * 3) % 8) / 4, // desfasadas para que no titilen todas juntas
  }));

  return { wirePath, bulbs };
}

const GUIRNALDA_ESCRITORIO = armarGuirnalda(BULBS_ESCRITORIO);
const GUIRNALDA_MOVIL = armarGuirnalda(BULBS_MOVIL);

// Destellos sobre el header (posiciones en %).
const sparkles = [
  { left: 4, top: 30, size: 0.8, delay: 0 },
  { left: 18, top: 70, size: 0.6, delay: 1.1 },
  { left: 31, top: 25, size: 0.9, delay: 2.3 },
  { left: 44, top: 65, size: 0.7, delay: 0.6 },
  { left: 57, top: 35, size: 0.6, delay: 1.8 },
  { left: 69, top: 75, size: 0.8, delay: 2.9 },
  { left: 81, top: 28, size: 0.7, delay: 0.3 },
  { left: 93, top: 62, size: 0.9, delay: 1.5 },
];

export default function NavidadLights() {
  const esMovil = useEsMovil();
  const { wirePath, bulbs } = esMovil ? GUIRNALDA_MOVIL : GUIRNALDA_ESCRITORIO;

  return (
    <>
      <div className="navidad-sparkles" aria-hidden="true">
        {sparkles.map((s, i) => (
          <span
            key={i}
            className="navidad-sparkle"
            style={{
              left: `${s.left}%`,
              top: `${s.top}%`,
              fontSize: `${s.size}rem`,
              animationDelay: `${s.delay}s`,
            }}
          >
            ✦
          </span>
        ))}
      </div>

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
