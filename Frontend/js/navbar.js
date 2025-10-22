

async function initNavbar() {
  const profilePic = document.getElementById('profile-pic');
  
  // Cargar datos del usuario
  await fetch('/api/user', {method: 'GET', credentials: 'include'})
    .then(res => res.json())
    .then(data => {
      const {tema, fuente, tamaño} = data.tema;
      document.getElementById('name').innerText = data.displayName;
      document.getElementById('email').innerText = `Correo: ${data.mail}`;
      console.log(data.tema,tema,fuente,tamaño);
      console.log(data);
      if (typeof cambioTemas ===  'function') {
        cambioTemas(tema, fuente, tamaño);
      }

      
      if (data.businessPhones.length > 0) {
        document.getElementById('phone').innerText = `Número: ${data.businessPhones.join(', ')}`;
      }

      if (data.jobTitle) {
        document.getElementById('job').innerText = `Puesto: ${data.jobTitle}`;
      }
      
    })
    .catch(err => {
      console.error('Error al cargar usuario:', err);
    });

  // Cargar foto de perfil
  await fetch('/api/user/photo')
    .then(res => {
      if (res.ok) {
        profilePic.src = `/api/user/photo`;
      } else {
        profilePic.src = '/imagenes/Usuario_default.png';
      }
    })
    .catch(() => {
      profilePic.src = '../imagenes/Usuario_default.png';
    });

  // Mostrar/ocultar el menú
  document.addEventListener('click', function (e) {
    const dropdown = document.getElementById('user-dropdown');
    if (profilePic.contains(e.target)) {
      dropdown.style.display = dropdown.style.display === 'block' ? 'none' : 'block';
    } else if (!dropdown.contains(e.target)) {
      dropdown.style.display = 'none';
    }
  });
    let fuente, tamaño, tema;

    
  //guardar temas
  document.getElementById('temas-selector').addEventListener('change',e =>{
      tema = e.target.value;
  });
  
  document.getElementById('fuente-selector').addEventListener('change',e =>{
      fuente = e.target.value;
  });

  document.getElementById('tamaño-selector').addEventListener('change',e =>{
      tamaño = e.target.value;
  });

  async function guardarTemaFuente() {
    // Extraer solo la dirección de correo del texto que incluye la etiqueta "Correo: ..."
    let correo = document.getElementById('email').textContent || '';
    correo = correo.replace(/^\s*Correo:\s*/i, '').trim();
    console.log('guardando tema ->', fuente, tamaño, tema, correo);
    const body = JSON.stringify({correo, fuente, tamaño, tema});
    try {
      const resp = await fetch(`/api/user/config-guardar`, {
        method: 'PUT',
        credentials: 'include',
        headers: { 'Content-Type': 'application/json' },
        body
      });
      if (!resp.ok) console.warn('Respuesta no OK al guardar configuración', resp.status);
      else console.log('Configuración guardada');
    } catch (error) {
      console.log('Error al guardar configuración:', error);
    }
  }

  // Botón cerrar sesión
  document.getElementById('logout-btn').addEventListener('click', function(e) {
    e.preventDefault();
    window.location.href = '/api/user/signout';
  });
  document.getElementById('btn-config').addEventListener('click', () => {
  document.getElementById('popup-config').style.display = 'flex';
  });

  document.getElementById('guardar-config').addEventListener('click', () => {
    guardarTemaFuente();
    location.reload();
  });

  document.getElementById('cerrar-popup').addEventListener('click', () => {
  document.getElementById('popup-config').style.display = 'none';
  });
  

  
}


// window.addEventListener('DOMContentLoaded', initNavbar);
