import { mostrarAlerta } from '../componentes/alertas.js';

document.getElementById('loginBtn').addEventListener('click', async () => {
  const email = document.getElementById('email').value.trim().toLowerCase();
  if (!email) {
    mostrarAlerta({msg:'Por favor ingresa un correo válido', error: true});
    return;
  }

  try {
    // Validar correo antes de redirigir
    const res = await fetch('/api/util/validaciones', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email })
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok || data.error === true) {
      mostrarAlerta(data);
      console.log();
      console.log(data);
      
      return;
    }
    // Si es válido, continuar con el flujo normal
    window.location.href = `/auth/select?email=${encodeURIComponent(email)}`;
  } catch (error) {
    mostrarAlerta({msg:'Error de red o servidor', error: true});
  }
});
