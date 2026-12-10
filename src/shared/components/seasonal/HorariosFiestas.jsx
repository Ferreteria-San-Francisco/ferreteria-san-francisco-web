import {
  HORARIOS_FIESTAS,
  diasVigentes,
  fechaLarga,
} from '../../config/horariosEspeciales.js';
import {
  Brindis,
  FuegosArtificiales,
  Pesebre,
} from './IlustracionesFiestas.jsx';

const DIBUJOS = {
  pesebre: Pesebre,
  brindis: Brindis,
  fuegos: FuegosArtificiales,
};

/**
 * Tarjeta con los horarios especiales de las fiestas.
 * No muestra nada cuando ya pasaron todos los días.
 */
export default function HorariosFiestas({ className = '' }) {
  const dias = diasVigentes();
  if (dias.length === 0) return null;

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
        🎄 {HORARIOS_FIESTAS.titulo}
      </h2>
      <p
        className="text-center text-sm mb-6"
        style={{ color: 'var(--app-text-muted)' }}
      >
        El resto de los días atendemos en el horario de siempre.
      </p>

      <ul className="grid gap-3 sm:grid-cols-2">
        {dias.map((d) => {
          const Dibujo = DIBUJOS[d.dibujo];
          return (
            <li
              key={d.fecha}
              className="flex items-start gap-4 rounded-lg p-4"
              style={{
                backgroundColor: 'var(--app-bg)',
                border: '1px solid var(--app-border)',
              }}
            >
              <div className="min-w-0 flex-1">
                <p className="text-sm font-semibold uppercase tracking-wide text-primary">
                  {d.nombre}
                </p>
                <p
                  className="first-letter:uppercase"
                  style={{ color: 'var(--app-text)' }}
                >
                  {fechaLarga(d.fecha)}
                </p>
                {d.cerrado ? (
                  <p className="mt-1 font-semibold text-red-500">
                    Cerrado todo el día
                  </p>
                ) : (
                  <p
                    className="mt-1 font-semibold"
                    style={{ color: 'var(--app-text)' }}
                  >
                    {d.horario}
                  </p>
                )}
                {d.mensaje && (
                  <p
                    className="mt-2 text-sm italic"
                    style={{ color: 'var(--app-text-muted)' }}
                  >
                    {d.mensaje}
                  </p>
                )}
              </div>
              {Dibujo && <Dibujo className="h-20 w-20 shrink-0" />}
            </li>
          );
        })}
      </ul>
    </section>
  );
}
