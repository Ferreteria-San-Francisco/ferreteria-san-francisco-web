import { useMemo } from 'react';
import { products } from '../../../shared/data/products';
import ProductCard from '../../products/components/ProductCard';

const CANTIDAD = 8;

// Número de día (hora de Argentina): cambia una vez por día, no en cada recarga.
function diaDeHoy() {
  const hoy = new Date().toLocaleDateString('en-CA', { timeZone: 'America/Argentina/Buenos_Aires' });
  return Math.floor(Date.parse(hoy) / 86400000);
}

// Generador pseudoaleatorio con semilla (mulberry32): mismo día, misma selección.
function aleatorio(semilla) {
  let a = semilla >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function mezclar(lista, rand) {
  const copia = [...lista];
  for (let i = copia.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [copia[i], copia[j]] = [copia[j], copia[i]];
  }
  return copia;
}

// Elige productos del día alternando categorías, para que no salgan todos del mismo rubro.
function elegirDelDia(lista, cantidad, semilla) {
  const rand = aleatorio(semilla);
  const porCategoria = new Map();
  for (const p of lista) {
    if (!p.image) continue;
    if (!porCategoria.has(p.category)) porCategoria.set(p.category, []);
    porCategoria.get(p.category).push(p);
  }
  const grupos = mezclar([...porCategoria.values()], rand).map(g => mezclar(g, rand));
  const elegidos = [];
  while (elegidos.length < cantidad && grupos.some(g => g.length)) {
    for (const g of grupos) {
      if (g.length && elegidos.length < cantidad) elegidos.push(g.shift());
    }
  }
  return elegidos;
}

export default function FeatureProducts() {
  const featured = useMemo(() => elegirDelDia(products, CANTIDAD, diaDeHoy()), []);

  if (featured.length === 0) return null;

  return (
    <section className="py-12 pointer-events-auto" style={{ backgroundColor: 'var(--app-surface)' }}>
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-3xl font-bold text-center mb-8" style={{ color: 'var(--app-text)' }}>
          Productos Destacados
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featured.map(product => (
            <ProductCard key={product.id} product={product} mostrarBadge={false} />
          ))}
        </div>
      </div>
    </section>
  );
}
