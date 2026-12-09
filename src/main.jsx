import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { HelmetProvider } from 'react-helmet-async'
import "./style/globals.css"
import App from './App.jsx'

// Después de publicar una versión nueva, una pestaña abierta desde antes pide
// archivos que ya no existen (sus nombres cambian en cada build) y la sección
// falla. En ese caso recargamos una vez para traer la versión nueva.
window.addEventListener('vite:preloadError', (event) => {
  const clave = 'recarga-por-version-nueva';
  const ultima = Number(sessionStorage.getItem(clave) || 0);
  if (Date.now() - ultima < 10000) return; // ya recargamos recién: no entrar en bucle
  sessionStorage.setItem(clave, String(Date.now()));
  event.preventDefault();
  window.location.reload();
});

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <HelmetProvider>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </HelmetProvider>
  </StrictMode>
)