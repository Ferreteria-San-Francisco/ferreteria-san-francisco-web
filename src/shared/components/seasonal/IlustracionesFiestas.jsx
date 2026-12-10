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

/** La estrella de Belén brillando sobre el pueblo, la noche del nacimiento. */
export function EstrellaDeBelen({ className = '' }) {
  return (
    <svg {...base} className={className}>
      {/* Estrella de cuatro puntas, con la de abajo más larga señalando el lugar */}
      <path
        d="M32 3l2.6 11.4L46 17l-11.4 2.6L32 40l-2.6-20.4L18 17l11.4-2.6z"
        fill="currentColor"
        className="text-primary"
        strokeWidth="1.5"
      />
      <g className="text-primary" strokeWidth="1.5">
        {estallido(32, 17, 5.5, 9.5, 4, Math.PI / 4, (Math.PI * 7) / 4)}
      </g>
      {/* Estrellitas del cielo */}
      <circle cx="9" cy="10" r="1" fill="currentColor" stroke="none" />
      <circle cx="54" cy="7" r="1" fill="currentColor" stroke="none" />
      <circle cx="50" cy="30" r="1" fill="currentColor" stroke="none" />
      <circle cx="13" cy="30" r="1" fill="currentColor" stroke="none" />
      {/* Pueblo de Belén */}
      <path d="M5 58V49l6-5 6 5v9" />
      <path d="M17 58V50a5 5 0 0 1 10 0v8" />
      <path d="M38 58V48a5 5 0 0 1 10 0v10" />
      <path d="M48 58V51l5.5-4.5L59 51v7" />
      <path d="M3 58h58" />
      {/* Ventanas encendidas */}
      <g fill="currentColor" stroke="none" className="text-primary">
        <rect x="9.5" y="51" width="3" height="3" rx=".5" />
        <rect x="20.5" y="51" width="3" height="3" rx=".5" />
        <rect x="41.5" y="50" width="3" height="3" rx=".5" />
        <rect x="52" y="52" width="3" height="3" rx=".5" />
      </g>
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
