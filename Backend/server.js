
// backend/server.js


// Dependencias externas

const express = require('express');
const session = require('express-session');
const path = require('path');
const mongoose = require('mongoose');
const { Client } = require('@microsoft/microsoft-graph-client');
const useragent = require('express-useragent');
require('dotenv').config();

const https = require('https');
const fs = require('fs');
// Cargar certificados SSL autofirmados
const sslOptions = {
  key: fs.readFileSync(path.join(__dirname, '../certs/server.key')),
  cert: fs.readFileSync(path.join(__dirname, '../certs/server.cert'))
};

// Dependencias locales

const authRoutes = require('./routes/auths/auth');
const localAuthRoutes = require('./routes/auths/localAuth');
const confirmRoutes = require('./routes/confirmar');
const userRoutes = require('./routes/user');
const modulesRoutes = require('./routes/modules');
const historialIniciosRoutes = require('./routes/modulos/historial_inicios');
const usuariosAMRoutes = require('./routes/modulos/usuariosAM'); // <-- Agrega esta línea

const ensureAuthenticated = require('./middleware/authMiddleware');
const requireVerification = require('./middleware/requireVerification');
const deviceLogger = require('./middleware/deviceLogger');
const permisoAcceso = require('./middleware/permisoAcceso');

// Inicialización

const app = express();


// Parseo de datos (formularios y JSON)
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// Sesiones
app.use(session({
  secret: 'clave_segura', // Cambiar por una clave robusta en producción
  resave: false,
  saveUninitialized: false,
  cookie: { maxAge: 3600000 } // 1 hora
}));

// Registro de dispositivos
app.use(useragent.express());
app.use(deviceLogger);

// Inicio: redirige según sesión
app.get('/', (req, res) => {
  if (req.session.user) {
    return res.redirect('/informacion');
  }
  res.sendFile(path.join(__dirname, '../frontend/index.html'));
});



// Rutas protegidas
app.get('/informacion', ensureAuthenticated, (req, res) => {
  res.sendFile(path.join(__dirname, '../frontend/paginas/informacion.html'));
});

app.get('/confirmacion', requireVerification, (req, res) => {
  res.sendFile(path.join(__dirname, '../frontend/paginas/comfirmacion.html'));
});

// Autenticación
app.use('/auth', authRoutes);
app.use('/auth/local', localAuthRoutes);
app.use('/auth/confirmar', confirmRoutes);

// Archivos estáticos

// API de usuario
app.use('/api/user', userRoutes);
app.use('/modules', modulesRoutes);

// Rutas del módulo Usuarios Alta y Modificación
app.use('/modulos/usuariosAM', usuariosAMRoutes);
app.get('/usuariosAM', permisoAcceso('Agregar y Modificar Usuarios'), (req, res) => {
  res.sendFile(path.join(__dirname, '../frontend/visualModules/agregar_modificar_usuarios/usuariosAM.html'));
});

// Rutas del módulo Historial de Inicios de Sesión
app.use('/modulos/historial_inicios', historialIniciosRoutes);

app.get('/historial-inicios', permisoAcceso('Historial Inicios'),(req, res) => {
  res.sendFile(path.join(__dirname, '../frontend/visualModules/historial_inicios/historial_inicios_user.html'));
});
app.get('/historial-inicios-admin', permisoAcceso('Historial Inicios'), (req, res) => {
  res.sendFile(path.join(__dirname, '../frontend/visualModules/historial_inicios/historial_inicios_admin.html'));
});

// API para validaciones de correo (para mostrar errores en el frontend)
app.post('/api/util/validaciones', async (req, res) => {
  const { email } = req.body;
  const validacion = await require('./utils/validaciones')(email);
  if (validacion === true) {
    return res.json({ valido: true });
  }
  res.status(validacion.status || 400).json(validacion);
});

// Archivos estáticos
app.use(express.static(path.join(__dirname, '../frontend')));

// Servidor

// app.listen(3000, () => {
//   console.log('Servidor en http://localhost:3000');
// });

// Iniciar servidor HTTPS
https.createServer(sslOptions, app).listen(3000, () => {
  // console.log('Servidor HTTPS en https://pruevassinfo:3000');
  console.log('Servidor HTTPS en https://localhost:3000/');
});
// Base de datos

mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('Conectado a MongoDB Atlas'))
  .catch(err => console.error('Error de conexión a MongoDB:', err));
