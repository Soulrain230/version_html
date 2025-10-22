export async function mostrarModulos() {
  const main = document.getElementById('main-content');
  try {
    const resp = await fetch('/modules/mis-modulos', { credentials: 'include' });
    const modulos = await resp.json();

    if (!resp.ok || !Array.isArray(modulos)) {
      main.innerHTML = `<p style="color:red;">${modulos.error || 'No autenticado'}</p>`;
      return;
    }

    main.innerHTML = ''; // Limpia el contenido

    modulos.forEach(mod => {
      const card = document.createElement('div');
      card.className = 'modulo-card';
      card.style.cursor = 'pointer';
      card.innerHTML = `
        <img src="${mod.imagen || '../imagenes/default_modulo.png'}" alt="${mod.nombre}" class="modulo-img"/>
        <h3>${mod.nombre}</h3>
      `;
      card.addEventListener('click', () => {
        window.location.href = mod.ruta;
      });
      main.appendChild(card);
    });
  } catch (e) {
    main.innerHTML = `<p style="color:red;">Error de conexión</p>`;
  }
}