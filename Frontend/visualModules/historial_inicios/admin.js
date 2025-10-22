import {  mostrarAlerta, mostrarError } from '../../componentes/alertas.js';

let registrosGlobal = [];

function cargarHistorial() {
  fetch('/modulos/historial_inicios/')
    .then(async res => {
      const data = await res.json();
      if (!res.ok) {
        
        mostrarAlerta({msg: data.error || 'Error de acceso al historial', error: true});
        return null;
      }
      return data;
    })
    .then(data => {
      if (!data) return;
      registrosGlobal = data.registros || data;
      mostrarTabla(registrosGlobal);
    })
    .catch(error => {
      
      mostrarAlerta({msg: error.message, error: true});
    });
}

function mostrarTabla(registros) {
  const cuerpo = document.getElementById('cuerpo-tabla');
  cuerpo.innerHTML = '';
  if (!registros.length) {
    cuerpo.innerHTML = `<tr><td colspan="6">No hay registros</td></tr>`;
    return;
  }
  registros.forEach(reg => {
    const fila = document.createElement('tr');
    const botonEliminar = document.createElement('button');
    botonEliminar.textContent = 'Eliminar';
    botonEliminar.addEventListener('click', () => eliminarRegistro(reg._id));
    fila.innerHTML = `
      <td>${reg.correo}</td>
      <td>${reg.ip}</td>
      <td>${reg.device}</td>
      <td>${new Date(reg.signin).toLocaleString()}</td>
      <td>${reg.signout? new Date(reg.signout).toLocaleString() : '---------'}</td>
      <td></td>
    `;
    fila.querySelector('td:last-child').appendChild(botonEliminar);
    cuerpo.appendChild(fila);

    console.log(reg.correo,': ',new Date(reg.signout))
  });
}

// Búsqueda
document.addEventListener('DOMContentLoaded', () => {
  const input = document.getElementById('busqueda-historial');
  if (input) {
    input.addEventListener('input', e => {
      const texto = e.target.value.toLowerCase();
      const filtrados = registrosGlobal.filter(r =>
        (r.correo && r.correo.toLowerCase().includes(texto)) ||
        (r.ip && r.ip.toLowerCase().includes(texto)) ||
        (r.date && new Date(r.date).toLocaleString().toLowerCase().includes(texto)) ||
        (r.device && r.device.toLowerCase().includes(texto))
      );
      mostrarTabla(filtrados);
    });
  }

  // Manejar el submit del formulario de agregar
  const formAgregar = document.getElementById('form-agregar');
  if (formAgregar) {
    formAgregar.addEventListener('submit', function(e) {
      e.preventDefault();
      agregarRegistro();
    });
  }
});

function agregarRegistro() {
  const correo = document.getElementById('correo').value.trim();
  const ip = document.getElementById('ip').value.trim();
  const device = document.getElementById('device').value.trim();

  if ([correo, ip, device].includes('')) {
    mostrarAlerta({msg: 'Todos los campos son obligatorios', error: true});
    return;
  }

  fetch('/modulos/historial_inicios', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ correo, ip, device })
  })
  .then(async res => {
    if (!res.ok) {
      const data = await res.json().catch(() => ({}));
      throw new Error(data.error || 'Error al agregar registro');
    }
    // Limpiar formulario y recargar tabla
    document.getElementById('form-agregar').reset();
    cargarHistorial();
    mostrarAlerta({msg: 'Registro agregado exitosamente', error: false});
  })
  .catch(err => {
    mostrarAlerta({msg: err.message, error: true});
  });
}

function eliminarRegistro(id) {
  if (confirm('¿Eliminar este registro?')) {
    fetch(`/modulos/historial_inicios/${id}`, { method: 'DELETE' })
      .then(() => cargarHistorial());
    mostrarAlerta({msg: 'Registro eliminado exitosamente', error: false});
  }
}

window.onload = cargarHistorial;