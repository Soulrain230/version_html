
const path = require('path');

module.exports = function permisoAcceso(moduloRequerido) {
  return async function (req, res, next) {
    const Usuario = require('../Models/usuario.js');
    const MultiModulo = require('../Models/MultiModulo');
    const Modulo = require('../Models/Modulo');
    if (!req.session.user) {
      return res.redirect('/');
    }
    const email = req.session.user?.email || req.session.user?.username;
    
    const acceso = await MultiModulo.findOne({ Usuario: email, Modulo: moduloRequerido });
    console.log('email:', email);
    

    const valido = await Usuario.findOne({email: email});
        
    
    const ModuloInfo = await Modulo.findOne({ nombre: moduloRequerido});  
    
   if (acceso === null || valido.restringido === true) {
      const rutaError = path.join(__dirname, '../../frontend/paginas/errorSinPrivilegios.html');
      return res.sendFile(rutaError);
    }
    req.esAdmin = acceso.Admin; 
    if(!req.esAdmin && req.originalUrl === ModuloInfo.ruta2 && (ModuloInfo.ruta2 !==  ModuloInfo.ruta1)) {
      return res.redirect(ModuloInfo.ruta1); 
    }
    next();
  }
}