// backend/utils/registro.js
const Registro = require('../Models/Historial.js');
const modelUsuario = require('../Models/usuario.js');

async function registrarLogin(req, userData) {
  try {
    const correo = userData.username || userData.email;
   
    
    const usuario = await modelUsuario.findOne({ email:correo });
    

    if (!correo) {
      console.error('El correo no está definido:', userData);
      return;
    }
    
    const { ip, userAgent } = req.clientInfo || {};
        
    const deviceInfo = userAgent
      ? `${userAgent.browser} ${userAgent.version} - ${userAgent.os.split(' ')[0]}`
      : req.headers['user-agent'];

    const log = new Registro({
      correo,
      ip:ip.split(":").pop(), // Extrae solo la IP sin el prefijo IPv6
      device: deviceInfo
    });
    usuario.estado = true;
    
    
    await log.save();
    await usuario.save();

    
  } catch (error) {
    console.error('Error al registrar el login:', error.message);
    console.error(error.stack);
  }
}

async function registrarLogout(req, userData, date) {
  try {
    const correo = userData;
    
    const { ip, userAgent } = req.clientInfo || {};
    const ipFinal = ip ? ip.split(":").pop() : (req.ip || '');
    const deviceInfo = userAgent
      ? `${userAgent.browser} ${userAgent.version} - ${userAgent.os?.split(' ')[0]}`
      : req.headers['user-agent'];

      console.log(userAgent.os?.split(' ')[0],'-', userAgent.os?.split(' ')[1]);
      

    if (!correo) {
      console.error('El correo no está definido para logout:', userData);
      return;
    }

    // Buscar el último registro abierto (sin singout)
    const ultimoLog = await Registro.findOne({ correo, ip: ipFinal, device: deviceInfo, signout: null }).sort({ sigin: -1 });
    const usuario = await modelUsuario.findOne({ email:correo });

    if (ultimoLog) {
      ultimoLog.signout = date || new Date();
      
      usuario.estado = false;
      await ultimoLog.save();
      await usuario.save();
    } else {
      console.warn('No se encontró un inicio de sesión abierto para cerrar:', correo);
    }
  } catch (error) {
    console.error('Error al registrar el logout:', error.message);
    console.error(error.stack);
  }
}



module.exports = {
  registrarLogin,
  registrarLogout
};
