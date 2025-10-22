import {  mostrarAlerta } from '../../componentes/alertas.js';
let textoBusqueda = '';
let tipoFiltro = '';
let estadoFiltro = '';


// Cargar módulos disponibles
async function cargarModulos() {
  // Cambia la ruta para obtener todos los módulos
  const resp = await fetch('/modulos/usuariosAM/all-modules');
  const modulos = await resp.json();
 
  const cont = document.getElementById('modulos-list');
  
  
  cont.innerHTML = '';
  modulos.forEach(m => {
    cont.innerHTML += `
      <div>
        <input type="checkbox" name="modulo" value="${m.nombre}" />
        ${m.nombre}
        <input type="checkbox" name="admin-${m.nombre}" /> Admin
      </div>
    `;
  });
}

let usuariosGlobal = [];
let accesosGlobal = [];

function errorFormulario(validar) {
  if(validar.includes('')) {
    
    
    // mostrarError('Todos los campos son obligatorios');
    
    mostrarAlerta({msg: 'Todos los campos son obligatorios', error: true});
    
    return true;
  }
}
// Cargar usuarios existentes
async function cargarUsuarios() {
  const resp = await fetch('/modulos/usuariosAM');
  const { usuarios, accesos } = await resp.json();
  usuariosGlobal = usuarios;
  accesosGlobal = accesos;
  mostrarUsuarios(usuarios, accesos);
}

function mostrarUsuarios(usuarios, accesos) {
  console.log('mostrarUsuarios: ',usuarios, accesos);
  
  
  const tbody = document.getElementById('cuerpo-tabla');
  tbody.innerHTML = '';
  if (!usuarios.length) {
    tbody.innerHTML = `<tr><td colspan="5">No hay registros</td></tr>`;
    console.log('No hay usuarios');
    return;
  }
  usuarios.forEach(u => {
    // console.log(u.email,u.estado);
    
    const mods = accesos.filter(a => a.Usuario === u.email);
    tbody.innerHTML += `
      <tr>
        <td>${u.usuario}</td>
        <td>${u.email}</td>
        <td>
          <div class="dropdown" style="display: inline-block; position: relative;">
            <button id="menu-estado" class="dropbtn"
              style="background-color: ${u.restringido ? '#f44336' : (u.estado ? '#4CAF50' : '#f44336')}; width: 150px;">
                ${u.restringido ? 'Bloqueado' : (u.estado ? 'Activo' : 'Inactivo')}
            </button>

                <div class="dropdown-content" style="min-width: 100%; position: absolute; left: 0;">
                  <a onclick="restringido('${u._id}', true)">Bloquear</a>
                  <a onclick="restringido('${u._id}', false)">Desbloquear</a>
                </div>
            </div>

        </td>
        <td id="estado">${mods.map(m => m.Modulo + (m.Admin ? ' (admin)' : '')).join('<br>')}</td>
        <td>
          <button onclick="editarUsuario('${u._id}')">Editar</button>
          <button onclick="eliminarUsuario('${u._id}')">Eliminar</button>
        </td>
      </tr>
    `;
  });
}

// Búsqueda
document.getElementById('busqueda-usuario').addEventListener('input', e => {
  textoBusqueda = e.target.value.toLowerCase();
  aplicarFiltros();
});

document.getElementById('filtro-tipo').addEventListener('change', e => {
  tipoFiltro = e.target.value;
  aplicarFiltros();
});

document.getElementById('filtro-estado').addEventListener('change', e => {
  estadoFiltro = e.target.value;
  aplicarFiltros();
});


function aplicarFiltros() {
  let filtrados = usuariosGlobal;
  // console.log('Aplicando filtros:', { textoBusqueda, tipoFiltro, estadoFiltro });
  
  // Filtro por texto
  if (textoBusqueda) {
    filtrados = filtrados.filter(u =>
      u.usuario.toLowerCase().includes(textoBusqueda) ||
      u.email.toLowerCase().includes(textoBusqueda)
    );
  }

  // Filtro por tipo
  if (tipoFiltro === 'empleados') {
    filtrados = filtrados.filter(u => u.email.includes('@fifomi.gob.mx'));
  } else if (tipoFiltro === 'clientes') {
    filtrados = filtrados.filter(u => !u.email.includes('@fifomi.gob.mx'));
  }

  // Filtro por estado
  if (estadoFiltro === 'activos') {
    filtrados = filtrados.filter(u => u.estado && !u.restringido);
  } else if (estadoFiltro === 'inactivos') {
    filtrados = filtrados.filter(u => !u.estado && !u.restringido);
  } else if (estadoFiltro === 'bloqueados') {
    filtrados = filtrados.filter(u => u.restringido);
  }

  mostrarUsuarios(filtrados, accesosGlobal);
}


// Guardar usuario
document.getElementById('usuario-form').onsubmit = async e => {
  e.preventDefault();
  const form = e.target;
  const id = form.querySelector('#usuario-id').value;
  const usuario = form.querySelector('#usuario').value;
  const email = form.querySelector('#email').value;
  const password = form.querySelector('#password').value;
  const modulos = [];
  form.querySelectorAll('input[name="modulo"]:checked').forEach(cb => {
    modulos.push({
      nombre: cb.value,
      admin: form.querySelector(`input[name="admin-${cb.value}"]`).checked
    });
  });
  
  const body = JSON.stringify({ usuario, email, password, modulos });
  try {
    if(errorFormulario([usuario, email, password])) return;
    let resp;
    if (id) {
      resp = await fetch(`/modulos/usuariosAM/${id}`, { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body });
    } else {
      resp = await fetch('/modulos/usuariosAM', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body });
    }
    if (!resp.ok) {
      const data = await resp.json();
      mostrarAlerta({msg: data.error || 'Error al guardar usuario', error: true} );
      return;
    }
    cargarUsuarios();
    form.reset();
    form.querySelector('#usuario-id').value = '';
    cargarModulos(); // <-- Agrega esto para limpiar los módulos
    mostrarAlerta({msg: 'Usuario guardado exitosamente', error: false});
  } catch (err) {
    mostrarAlerta({msg: err.message || 'Error al guardar usuario', error: true});
  }
};

// Editar usuario
async function editarUsuario(id) {
  console.log('Editar usuario:', id);
  
  const resp = await fetch('/modulos/usuariosAM');
  const { usuarios, accesos } = await resp.json();
  const u = usuarios.find(x => x._id === id);
  const form = document.getElementById('usuario-form');
  form.querySelector('#usuario-id').value = u._id;
  form.querySelector('#usuario').value = u.usuario;
  form.querySelector('#email').value = u.email;
  form.querySelector('#password').value = u.password;

  // Espera a que los módulos estén cargados antes de marcar los checkboxes
  const modulosResp = await fetch('/modulos/usuariosAM/all-modules');
  const todosModulos = await modulosResp.json();

  // Limpia y vuelve a renderizar todos los módulos
  const cont = document.getElementById('modulos-list');
  cont.innerHTML = '';
  todosModulos.forEach(m => {
    // ¿El usuario tiene este módulo?
    const acceso = accesos.find(a => a.Usuario === u.email && a.Modulo === m.nombre);
    cont.innerHTML += `
      <label>
        <input type="checkbox" name="modulo" value="${m.nombre}" ${acceso ? 'checked' : ''} />
        ${m.nombre}
        <input type="checkbox" name="admin-${m.nombre}" ${acceso && acceso.Admin ? 'checked' : ''} /> Admin
      </label><br>
    `;
  });
}

// Agrega la función eliminarUsuario
async function eliminarUsuario(id) {
  if (confirm('¿Seguro que deseas eliminar este usuario?')) {
    await fetch(`/modulos/usuariosAM/${id}`, { method: 'DELETE' });
    cargarUsuarios();
    mostrarAlerta({msg: 'Usuario eliminado exitosamente', error: false});
  }
}

async function restringido(id, estado) {
  const accion = estado ? 'bloquear' : 'desbloquear';
  if (confirm(`¿Seguro que deseas ${accion} este usuario?`)) {
    await fetch(`/modulos/usuariosAM/restringido/${id}/${estado}`, { method: 'PUT' });
    cargarUsuarios();
    

    mostrarAlerta({ msg: `Usuario ${accion} exitosamente`, error: false });
  }
}

async function estadisticas() {
  const resp = await fetch('/modulos/usuariosAM/estadisticas');
  const { total, activos, inactivos, bloqueados } = await resp.json();

  // console.log( total, activos, inactivos, bloqueados);
  
  document.getElementById('total-usuarios').innerText = `Número total de usuarios: ${total}`;
  document.getElementById('total-activos').innerText = `Número de usuarios activos: ${activos}`;
  document.getElementById('total-inactivos').innerText = `Número de usuarios inactivos: ${inactivos}`;
  document.getElementById('total-bloqueados').innerText = `Número de usuarios bloqueados: ${bloqueados}`;
}

cargarModulos();
cargarUsuarios();
estadisticas();

window.editarUsuario = editarUsuario;
window.eliminarUsuario = eliminarUsuario;
window.restringido = restringido;