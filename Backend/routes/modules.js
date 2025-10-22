const express = require('express');
const router = express.Router();
const MultiModulo = require('../Models/MultiModulo');
const Modulo = require('../Models/Modulo');

// Devuelve los módulos a los que tiene acceso el usuario, con rutas según su rol
router.get('/mis-modulos', async (req, res) => {
  const email = req.session.user?.email || req.session.user?.username;
  if (!email) return res.status(401).json({ error: 'No autenticado' });

  // Busca los módulos del usuario
  const accesos = await MultiModulo.find({ Usuario: email });
  const nombresModulos = accesos.map(a => a.Modulo);
  const modulos = await Modulo.find({ nombre: { $in: nombresModulos } });

  // Une info de acceso y rutas
  const resultado = accesos.map(acceso => {
    const modulo = modulos.find(m => m.nombre === acceso.Modulo);
    if (!modulo) return null; // Si no existe el módulo, retorna null
    return {
      nombre: acceso.Modulo,
      admin: acceso.Admin,
      ruta: acceso.Admin ? modulo.ruta2 : modulo.ruta1,
      imagen: modulo.imagen
    };
  }).filter(x => x !== null); // Elimina los null del resultado

  res.json(resultado);
});

module.exports = router;