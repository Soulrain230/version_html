//backend/routes/user.js
const express = require('express');
const router = express.Router();
const path = require('path');
const { Client } = require('@microsoft/microsoft-graph-client');
require('isomorphic-fetch');
let user;
const { registrarLogout } = require('../utils/Historial_util.js');
const {cargarTema, guardarTema} = require('../utils/personalizacion.js')


router.get('/', async (req, res) => {
  try {
    // Cliente local
    if (req.session.user && !req.session.accessToken) {
      const { usuario, email } = req.session.user;
      
      
      user = 1;
      
      return res.json({
        displayName: usuario,
        mail: email,
        businessPhones: [],
        jobTitle: '',
        // tema: cargarTema(email)
      });
    }

    // Empleado MSAL
    if (req.session.user && req.session.accessToken) {
      // Obtén datos en tiempo real desde Graph
      const client = Client.init({
        authProvider: (done) => done(null, req.session.accessToken)
      });
      const userData = await client.api('/me').get();
      const { displayName, mail, businessPhones, jobTitle } = userData;
      user = 2;
      const tema = await cargarTema(mail)
      console.log('user',tema);
      
      // cargarTema(mail);
      return res.json({
        displayName,
        mail,
        businessPhones: businessPhones || [],
        jobTitle: jobTitle || '',
        tema
      });
    }

    // No autenticado
    return res.status(401).json({ error: 'No autenticado' });
  } catch (err) {
    console.error('Error en /api/user:', err);
    res.status(500).json({ error: 'Error interno del servidor' });
  }
});

// Ruta para obtener la foto del usuario
router.get('/photo', async (req, res) => {
  try {
    // Cliente local
    if (req.session.user && !req.session.accessToken) {
      const fotoPath = path.join(__dirname, '../../frontend/imagenes', 'Usuario_default.png');
      return res.sendFile(fotoPath);
    }

    // Empleado MSAL
    if (req.session.user && req.session.accessToken) {
      try {
        const client = Client.init({
          authProvider: (done) => done(null, req.session.accessToken)
        });
        const photoBuffer = await client.api('/me/photo/$value').responseType('arraybuffer').get();
        res.set('Content-Type', 'image/jpeg');
        return res.send(Buffer.from(photoBuffer));
      } catch (error) {
        // Si no hay foto, envía la imagen por defecto
        const fotoPath = path.join(__dirname, '../../frontend/imagenes', 'Usuario_default.png');
        return res.sendFile(fotoPath);
      }
    }

    // No autenticado
    return res.status(401).json({ error: 'No autenticado' });
  } catch (err) {
    console.error('Error en /api/user/photo:', err);
    res.status(500).json({ error: 'Error interno del servidor' });
  }
});

router.put('/config-guardar',async (req,res)=>{
  const {correo, fuente, tamaño, tema } = req.body;
  console.log('user: ',correo, fuente, tamaño, tema);
  
  try {
    await guardarTema(correo,tema, fuente, tamaño);
    return res.status(200).json({ ok: true, msg: 'Configuración guardada' });
  } catch (err) {
    console.error('Error guardando configuración:', err);
    return res.status(500).json({ ok: false, msg: 'Error interno' });
  }
  
});


// Cierre de sesión
router.get('/signout', async (req, res) => {
  const isMSAL = req.session.accessToken;
  let mail; // Declarar fuera del bloque
  const { email } = req.session.user;

  if (isMSAL) {
    const client = Client.init({
      authProvider: (done) => done(null, isMSAL)
    });
    const me = await client.api('/me').get();
    mail = me.mail;
    
  }

  req.session.destroy(() => {
    res.clearCookie('connect.sid', { path: '/' });

    if (isMSAL) {
      registrarLogout(req, mail, Date.now());
      const frontend = process.env.FRONTEND_URL || 'https://localhost:3000';
      res.redirect(`https://login.microsoftonline.com/common/oauth2/v2.0/logout?post_logout_redirect_uri=${frontend}/`);
    } else {
      
      registrarLogout(req, email, Date.now());
      res.redirect('/');
    }
  });
});

module.exports = router;
