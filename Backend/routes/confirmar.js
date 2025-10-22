const express = require('express');
const router = express.Router();
const Usuario = require('../Models/usuario.js');
const {registrarLogin} = require('../utils/Historial_util.js');

router.post('/', async (req, res) => {
  const { codigo } = req.body;
  const esCodigoValido = /^\d{6}$/.test(codigo);

  if (!esCodigoValido) {
    return res.status(400).send('El código debe tener exactamente 6 dígitos');
  }

  const email = req.session.emailPendiente;
  const user = await Usuario.findOne({ email });

  if (!user) return res.status(401).send('Usuario no encontrado');

  // Validar contra el token en BD
  if (codigo !== user.token) {
    return res.status(401).send('Código incorrecto');
  }

  // Limpiar token después de usarlo
  user.token = null;
  user.estado = true; // Activar usuario al confirmar
  await user.save();

  req.session.user = {
    id: user._id,
    email: user.email,
    usuario: user.usuario
  };

  await registrarLogin(req, user);


  delete req.session.emailPendiente;

  res.redirect('/informacion');
});

module.exports = router;
