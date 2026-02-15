// Sistema de Tema Oscuro/Claro

// Inicializar tema al cargar la página
document.addEventListener('DOMContentLoaded', () => {
  const themeToggle = document.getElementById('themeToggle');
  
  // Obtener tema guardado en localStorage o usar sistema del usuario
  const savedTheme = localStorage.getItem('theme');
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  const initialTheme = savedTheme || (prefersDark ? 'dark' : 'light');
  
  // Aplicar tema inicial
  setTheme(initialTheme);
  
  // Agregar listener al botón
  if (themeToggle) {
    themeToggle.addEventListener('click', toggleTheme);
  }
});

/**
 * Cambia el tema oscuro/claro
 */
function toggleTheme() {
  const htmlElement = document.documentElement;
  const currentTheme = htmlElement.getAttribute('data-theme') || 'light';
  const newTheme = currentTheme === 'light' ? 'dark' : 'light';
  
  setTheme(newTheme);
}

/**
 * Establece el tema y guarda en localStorage
 */
function setTheme(theme) {
  const htmlElement = document.documentElement;
  const themeToggle = document.getElementById('themeToggle');
  
  // Aplicar tema al HTML
  if (theme === 'dark') {
    htmlElement.setAttribute('data-theme', 'dark');
    if (themeToggle) {
      themeToggle.classList.add('dark');
    }
  } else {
    htmlElement.removeAttribute('data-theme');
    if (themeToggle) {
      themeToggle.classList.remove('dark');
    }
  }
  
  // Guardar preferencia
  localStorage.setItem('theme', theme);
}
