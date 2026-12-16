// Aplica el tema guardado antes de pintar la página, para evitar el parpadeo claro/oscuro.
(function () {
  try {
    var stored = localStorage.getItem('theme');
    var prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    var theme = stored || (prefersDark ? 'dark' : 'light');
    if (theme === 'dark') document.documentElement.classList.add('dark');
    document.documentElement.style.colorScheme = theme;
  } catch {
    // Sin acceso a localStorage (modo privado estricto): queda el tema claro.
  }
})();
