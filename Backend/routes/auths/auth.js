//backend/routes/auth.js
const validaciones = require('../../utils/validaciones.js');
const express = require('express');
const router = express.Router();
const msal = require('@azure/msal-node');
const { Client } = require('@microsoft/microsoft-graph-client');
require('isomorphic-fetch');
const config = require('../../authConfig.js');




//registrar el login
const {registrarLogin} = require('../../utils/Historial_util.js');
const { log } = require('console');
const e = require('express');

// Inicializa la aplicación MSAL
const cca = new msal.ConfidentialClientApplication(config);

//Ruta que evalúa el dominio del correo
router.get('/select', async (req, res) => {
  const email = req.query.email?.toLowerCase();
  const valido = await validaciones(email);
  
  
  try {
    
    
    // Si existe, decidir ruta por dominio
    const domain = email.split('@')[1];
    const msalDomains = ['empresa.com', 'fifomi.gob.mx'];
    
    if (valido && msalDomains.includes(domain)) {
      return res.redirect('/auth/signin'); // MSAL
    }else if(valido){
      return res.redirect(`/auth/local?email=${encodeURIComponent(email)}`); // Local
    }
    
  } catch (error) {
    console.error('Error validando correo:', error);
    res.status(500).send('Error en el servidor' + error);
  }
});

//Genera la URL de login con MSAL
router.get('/signin', async (req, res) => {
  const authCodeUrlParameters = {
    scopes: ['user.read'],
    redirectUri: process.env.REDIRECT_URI
  };

  try {
    const authUrl = await cca.getAuthCodeUrl(authCodeUrlParameters);
    res.redirect(authUrl);
  } catch (error) {
    console.error('Error generando URL de login:', error);
    res.send('No se pudo generar la URL de autenticación');
  }
});

//Captura el token y obtiene datos del usuario desde Microsoft Graph
 
router.get('/redirect', async (req, res) => {
  const tokenRequest = {
    code: req.query.code,
    scopes: ['user.read'],
    redirectUri: process.env.REDIRECT_URI
  };

  try {
    const tokenResponse = await cca.acquireTokenByCode(tokenRequest);

    req.session.user = tokenResponse.account;
    req.session.accessToken = tokenResponse.accessToken;

    // Registrar login para usuarios MSAL
    await registrarLogin(req, tokenResponse.account);
    
    
    // NO guardes userData aquí, solo lo obtendrá /api/user cuando se pida
    res.redirect('/informacion');
  } catch (error) {
    console.error('Error en MSAL redirect:', error);
    res.send('Error al iniciar sesión:', error);
  }
});

module.exports = router;
