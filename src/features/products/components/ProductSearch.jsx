import { useEffect, useRef, useState } from 'react';
import { useProductFilters } from '../hooks/useProductFilters';

// Espera a que el usuario deje de escribir antes de actualizar la URL.
const ESPERA_MS = 400;

export default function ProductSearch() {
  const { filters, setFilter } = useProductFilters();
  const [inputValue, setInputValue] = useState(filters.search);
  const temporizador = useRef(null);

  // Si el componente se desmonta con una búsqueda pendiente, se cancela.
  useEffect(() => () => clearTimeout(temporizador.current), []);

  // Se busca solo cuando el usuario escribe (antes se disparaba también al cargar
  // la página y volvía el catálogo a la página 1).
  const handleChange = (e) => {
    const valor = e.target.value;
    setInputValue(valor);
    clearTimeout(temporizador.current);
    temporizador.current = setTimeout(() => setFilter('search', valor), ESPERA_MS);
  };

  return (
    <div className="relative">
      <input
        type="text"
        value={inputValue}
        onChange={handleChange}
        placeholder="Buscar productos..."
        className="w-full px-4 py-3 pl-10 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
      />

      <svg
        className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
        />
      </svg>
    </div>
  );
}
