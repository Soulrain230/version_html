window.addEventListener('DOMContentLoaded', async () => {
  // Cargar navbar solo una vez
  const navbarContainer = document.getElementById('navbar-container');
  if (navbarContainer && !navbarContainer.hasChildNodes()) {
    const resp = await fetch('/componentes/navbar.html');
    navbarContainer.innerHTML = await resp.text();
  }

    
});
