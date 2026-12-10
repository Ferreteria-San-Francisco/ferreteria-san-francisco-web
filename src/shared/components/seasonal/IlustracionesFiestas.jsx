/**
 * Dibujos chiquitos para los horarios de las fiestas.
 * Usan el color del texto (currentColor), así que se ven bien en modo claro y oscuro.
 */

const base = {
  viewBox: '0 0 64 64',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 2,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  'aria-hidden': true,
  focusable: 'false',
  style: { color: 'var(--app-text)' },
};

/** Pesebre: la estrella de Belén sobre el establo, María, José y el niño en el pesebre. */
export function Pesebre({ className = '' }) {
  return (
    <svg {...base} className={className}>
      {/* Estrella de Belén con su rayo */}
      <path
        d="M32 2l1.8 3.7 4 .6-2.9 2.8.7 4-3.6-1.9-3.6 1.9.7-4-2.9-2.8 4-.6z"
        fill="currentColor"
        stroke="none"
        className="text-primary"
      />
      <path d="M32 15v5" strokeDasharray="1 2.5" className="text-primary" />
      {/* Establo */}
      <path d="M6 32L32 18l26 14" />
      <path d="M11 29.5V57M53 29.5V57" />
      <path d="M4 57h56" />
      {/* María */}
      <circle cx="21" cy="40" r="3" />
      <path d="M16 56c.5-7 2-12 5-12.5 3 .5 4.5 5.5 5 12.5" />
      {/* José con su cayado */}
      <circle cx="43" cy="37" r="3" />
      <path d="M38 56c.5-8 2-14 5-14.5 3 .5 4.5 6.5 5 14.5" />
      <path d="M50 56V36c0-2 2.5-2 2.5 0" />
      {/* Pesebre con el niño */}
      <path d="M27 51h10l-2 5h-6z" />
      <ellipse
        cx="32"
        cy="49.5"
        rx="3.5"
        ry="1.8"
        fill="currentColor"
        className="text-primary"
        stroke="none"
      />
    </svg>
  );
}

/** El niño recién nacido en la cuna de paja, con la luz del nacimiento. */
export function NinoEnLaCuna({ className = '' }) {
  return (
    <svg {...base} className={className}>
      {/* Luz que irradia sobre el niño */}
      <g className="text-primary">
        {estallido(32, 32, 17, 24, 9, Math.PI * 1.1, Math.PI * 1.9)}
      </g>
      {/* Niño envuelto en pañales */}
      <circle cx="19" cy="31.5" r="5.5" />
      <path d="M16.5 32q1 1 2 0M20 32q1 1 2 0" strokeWidth="1.5" />
      <path d="M24.5 26H41a5.5 5.5 0 0 1 0 11H24.5" />
      <path d="M31 26c1.2 3.5 1.2 7.5 0 11M37 26c1.2 3.5 1.2 7.5 0 11" />
      {/* Paja asomando */}
      <path
        d="M15 39l-2-3.5M19 39l-1-3.5M45 39l1.5-3.5M49 39l2-3.5"
        className="text-primary"
      />
      {/* Cuna (pesebre de madera) */}
      <path d="M11 39h42l-5 9H16z" />
      <path d="M14 46l9 12M23 46l-9 12M41 46l9 12M50 46l-9 12" />
      <path d="M8 58h48" />
    </svg>
  );
}

/** Dos copas brindando, con chispitas. */
export function Brindis({ className = '' }) {
  const copa = (
    <>
      <path d="M-5 0h10l-1 13c-.4 3-2 4.5-4 4.5s-3.6-1.5-4-4.5z" />
      <path
        d="M-4.4 6h8.8l-.6 7c-.4 2.6-1.6 3.6-3.8 3.6s-3.4-1-3.8-3.6z"
        fill="currentColor"
        stroke="none"
        className="text-primary"
      />
      <path d="M0 17.5V29M-5 29h10" />
    </>
  );
  return (
    <svg {...base} className={className}>
      <g transform="translate(27 18) rotate(16)">{copa}</g>
      <g transform="translate(37 18) rotate(-16)">{copa}</g>
      {/* Chispitas del choque */}
      <g className="text-primary">
        <path d="M32 4v6M25 7l3 3.5M39 7l-3 3.5" />
      </g>
      <circle cx="18" cy="12" r="1" fill="currentColor" stroke="none" />
      <circle cx="47" cy="10" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

/** Rayos alrededor de un centro; con desde/hasta se limita a un arco (los extremos incluidos). */
function estallido(cx, cy, r1, r2, rayos, desde = 0, hasta = null) {
  return Array.from({ length: rayos }, (_, i) => {
    const a =
      hasta === null
        ? (i / rayos) * Math.PI * 2
        : desde + (i / (rayos - 1)) * (hasta - desde);
    const x1 = cx + Math.cos(a) * r1;
    const y1 = cy + Math.sin(a) * r1;
    const x2 = cx + Math.cos(a) * r2;
    const y2 = cy + Math.sin(a) * r2;
    return (
      <path
        key={i}
        d={`M${x1.toFixed(1)} ${y1.toFixed(1)}L${x2.toFixed(1)} ${y2.toFixed(1)}`}
      />
    );
  });
}

/** Fuegos artificiales: dos estallidos y la estela del cohete. */
export function FuegosArtificiales({ className = '' }) {
  return (
    <svg {...base} className={className}>
      <g className="text-primary">{estallido(24, 22, 5, 15, 12)}</g>
      <circle
        cx="24"
        cy="22"
        r="1.6"
        fill="currentColor"
        stroke="none"
        className="text-primary"
      />
      <g>{estallido(47, 14, 3, 9, 8)}</g>
      <path d="M24 37c-1 6 1 12-1 20" strokeDasharray="1 3" />
      <circle cx="50" cy="34" r="1" fill="currentColor" stroke="none" />
      <circle cx="10" cy="40" r="1" fill="currentColor" stroke="none" />
      <circle
        cx="40"
        cy="44"
        r="1"
        fill="currentColor"
        stroke="none"
        className="text-primary"
      />
    </svg>
  );
}
