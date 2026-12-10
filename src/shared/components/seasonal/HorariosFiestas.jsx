import {
  HORARIOS_FIESTAS,
  diasVigentes,
  fechaLarga,
} from '../../config/horariosEspeciales.js';
import {
  Brindis,
  FuegosArtificiales,
  EstrellaDeBelen,
  Pesebre,
} from './IlustracionesFiestas.jsx';

const DIBUJOS = {
  pesebre: Pesebre,
  estrella: EstrellaDeBelen,
  brindis: Brindis,
  fuegos: FuegosArtificiales,
};

function DiaEspecial({ dia }) {
  const Dibujo = DIBUJOS[dia.dibujo];
  return (
    <li
      className="flex flex-col-reverse items-center gap-3 rounded-lg p-4 text-center sm:flex-row sm:items-start sm:gap-4 sm:text-left"
      style={{
        backgroundColor: 'var(--app-bg)',
        border: '1px solid var(--app-border)',
      }}
    >
      <div className="w-full min-w-0 flex-1">
        <p className="text-sm font-semibold uppercase tracking-wide text-primary">
          {dia.nombre}
        </p>
        <p
          className="first-letter:uppercase"
          style={{ color: 'var(--app-text)' }}
        >
          {fechaLarga(dia.fecha)}
        </p>
        {dia.cerrado ? (
          <p className="mt-1 font-semibold text-red-500">Cerrado todo el día</p>
        ) : (
          <p
            className="mt-1 font-semibold"
            style={{ color: 'var(--app-text)' }}
          >
            {dia.horario}
          </p>
        )}
        {dia.mensaje && (
          <p
            className="mt-2 text-sm italic"
            style={{ color: 'var(--app-text-muted)' }}
          >
            {dia.mensaje}
          </p>
        )}
      </div>
      {Dibujo && <Dibujo className="h-20 w-20 shrink-0" />}
    </li>
  );
}

/**
 * Tarjeta con los horarios especiales de las fiestas, separada en bloques
 * (Navidad y Año Nuevo). Cada bloque desaparece cuando pasaron sus días,
 * y la tarjeta entera cuando pasaron todos.
 */
export default function HorariosFiestas({ className = '' }) {
  const dias = diasVigentes();
  if (dias.length === 0) return null;

  const grupos = HORARIOS_FIESTAS.grupos
    .map((g) => ({ ...g, dias: dias.filter((d) => d.grupo === g.id) }))
    .filter((g) => g.dias.length > 0);

  return (
    <section
      className={`rounded-xl p-6 sm:p-8 text-left shadow-sm ${className}`}
      style={{
        backgroundColor: 'var(--app-surface)',
        border: '1px solid var(--app-border)',
      }}
      aria-labelledby="horarios-fiestas"
    >
      <h2
        id="horarios-fiestas"
        className="text-2xl font-bold text-center mb-1"
        style={{ color: 'var(--app-text)' }}
      >
        {HORARIOS_FIESTAS.titulo}
      </h2>
      <p
        className="text-center text-sm"
        style={{ color: 'var(--app-text-muted)' }}
      >
        El resto de los días atendemos en el horario de siempre.
      </p>

      {grupos.map((g) => (
        <div key={g.id} className="mt-6">
          <h3
            className="mb-3 flex items-center gap-3 text-lg font-bold"
            style={{ color: 'var(--app-text)' }}
          >
            <span aria-hidden="true">{g.emoji}</span>
            {g.titulo}
            <span
              className="h-px flex-1"
              style={{ backgroundColor: 'var(--app-border)' }}
            />
          </h3>
          <ul className="grid gap-3 sm:grid-cols-2">
            {g.dias.map((d) => (
              <DiaEspecial key={d.fecha} dia={d} />
            ))}
          </ul>
        </div>
      ))}
    </section>
  );
}
