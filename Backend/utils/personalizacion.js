const modelUsuario = require ('../Models/usuario.js');

async function cargarTema( correo) {   
  try {
    if (!correo) {
  console.error('El correo no está definido:', correo);
  return;
  }
  const usuario = await modelUsuario.findOne({ email:correo });
  //poner fuente separado por , para obtener fuente y tamaño 
  const visual = {tema: usuario.tema, fuente:usuario.fuente.split(',')[0], tamaño:usuario.fuente.split(',')[1]}
  console.log('peronalizacion: ',visual);
    
  return visual;
  } catch (error) {
    console.log(error);
    
  }
}

async function guardarTema( correo, tema, fuente, tamaño) {
    const usuario = await modelUsuario.findOne({ email:correo });
     if (!correo) {
      console.error('El correo no está definido:', correo);
      return;
    }
    const original = usuario.fuente; 
    usuario.tema = tema || usuario.tema;
    usuario.fuente = `${fuente || original.split(',')[0]},${tamaño || original.split(',')[1]}`;
    await usuario.save();
}

module.exports = {cargarTema, guardarTema};