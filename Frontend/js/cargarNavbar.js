export async function cargarNavbar() {
  const navbarContainer = document.getElementById('navbar-container');
  const resp = await fetch('/componentes/navbar.html');
  navbarContainer.innerHTML = await resp.text();

  if (!document.getElementById('navbar-css')) {
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = '/componentes/navbar.css';
    link.id = 'navbar-css';
    document.head.appendChild(link);
  }
  if (!document.getElementById('temas-script')) {
  const temasScript = document.createElement('script');
  temasScript.src = '/js/temas.js';
  temasScript.id = 'temas-script';
  document.body.appendChild(temasScript);
}


  if (!document.getElementById('navbar-script')) {
    const script = document.createElement('script');
    script.src = '/js/navbar.js';
    script.id = 'navbar-script';
    script.onload = function() {
      if (typeof initNavbar === 'function') {
        initNavbar();
      }
    };
    document.body.appendChild(script);
  } else {
    if (typeof initNavbar === 'function') {
      initNavbar();
    }
  }
}