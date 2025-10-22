import { mostrarError } from '../../js/errorHandler.js';

let registrosGlobal = [];

function cargarHistorial() {
  fetch('/modulos/historial_inicios/')
    .then(async res => {
      const data = await res.json();
      if (!res.ok) {
        mostrarError(data.error || 'Error de acceso al historial');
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
      mostrarError('Error inesperado al cargar el historial');
      console.error('Error en cargarHistorial:', error);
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
        (r.date && r.date.toLowerCase().includes(texto)) ||
        (r.device && r.device.toLowerCase().includes(texto))
      );
      mostrarTabla(filtrados);
    });
  }
});

function mostrarTabla(registros) {
  const cuerpo = document.getElementById('cuerpo-tabla');
  cuerpo.innerHTML = '';
  if (!registros.length) {
    cuerpo.innerHTML = `<tr><td colspan="5">No hay registros</td></tr>`;
    return;
  }
  registros.forEach(reg => {
    const fila = document.createElement('tr');
    
    fila.innerHTML = `
      <td>${reg.correo}</td>
      <td>${reg.ip}</td>
      <td>${reg.device}</td>
      <td>${new Date(reg.date).toLocaleString()}</td>
      <td></td>
    `;
    
    cuerpo.appendChild(fila);
  });
}

window.onload = cargarHistorial;

