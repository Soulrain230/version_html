//backend/utils/validaciones.js
const e = require("express");
const usuario = require("../Models/usuario");

//lista de comandos baneados
function listaProhibido(email){
    const lista = ['select', 'insert', 'update', 'delete', 'create', 'drop',
  'alter', 'truncate', 'join', 'union', 'exec', 'execute',
  'declare', 'cast', 'convert', 'set', 'use', 'grant',
  'revoke', 'backup', 'restore', 'xp_', '--', ';', '/*', '*/',
  '@@','char', 'nchar', 'varchar', 'nvarchar', 'alter',
  'openrowset', 'information_schema', 'sysobjects', 'syscolumns'
];
    const cadena = email.toLowerCase();
    return lista.some( comando => cadena.includes(comando));
}

async function  validaciones (email) {
  if(listaProhibido(email)) return { valido: false, error:true,status: 400, msg: 'Correo inseguro' }; 

  if (!email || !email.includes('@')) return { valido: false, error:true,status: 401, msg: 'Correo invalido' };
  try {
    const existe = await usuario.findOne({email});
    
    
    if (!existe ) return { valido: false, error:true,status: 401, msg: 'Correo no registrado en la base de datos' };
    if (existe.restringido) return { valido: false, error:true,status: 403, msg: 'Usuario restringido, contacte al administrador' };
    
    return true;
  } catch (error) {
    
    res.status(500).send('Error en el servidor' + error);    
  }

}




module.exports = validaciones;


