export function mostrarError(mensaje) {
  let errorDiv = document.getElementById('error-mensaje');
  if (!errorDiv) {
    errorDiv = document.createElement('div');
    errorDiv.id = 'error-mensaje';
    errorDiv.style.background = '#f8d7da';
    errorDiv.style.color = '#721c24';
    errorDiv.style.border = '1px solid #f5c6cb';
    errorDiv.style.padding = '1rem';
    errorDiv.style.margin = '1rem auto';
    errorDiv.style.maxWidth = '600px';
    errorDiv.style.textAlign = 'center';
    errorDiv.style.borderRadius = '6px';
    errorDiv.style.fontWeight = 'bold';
    document.body.prepend(errorDiv);
  }
  errorDiv.textContent = mensaje;
  errorDiv.style.display = 'block';
  setTimeout(() => { errorDiv.style.display = 'none'; }, 6000);
}

export function mostrarAlerta(alerta) {
  let alertaDiv = document.getElementById('alerta-mensaje');
  if (!alertaDiv) {
    alertaDiv = document.createElement('div');
    alertaDiv.id = 'alerta-mensaje';
    // alertaDiv.style.position = 'fixed';
    // alertaDiv.style.top = '20px';
    alertaDiv.style.left = '50%';
    alertaDiv.style.transform = 'translateX(-50%)';
    alertaDiv.style.zIndex = '9999';
    
    alertaDiv.style.maxWidth = '600px';
    document.body.appendChild(alertaDiv);
  }
  alertaDiv.textContent = alerta.msg;
  alertaDiv.style.display = 'block';
  alertaDiv.style.background = alerta.error
    ? 'linear-gradient(to right, #ff5b5bff, #dc2626)'
    : 'linear-gradient(to right, #818cf8, #4f46e5)';
  alertaDiv.style.color = '#fff';
  alertaDiv.style.padding = '1rem';
  alertaDiv.style.borderRadius = '12px';
  alertaDiv.style.textAlign = 'center';
  alertaDiv.style.fontWeight = 'bold';
  alertaDiv.style.textTransform = 'uppercase';
  alertaDiv.style.marginBottom='1rem';
  setTimeout(() => { alertaDiv.style.display = 'none'; }, 9000);
}

