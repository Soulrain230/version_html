const express = require('express');
const router = express.Router();
const Usuario = require('../../Models/usuario');
const MultiModulo = require('../../Models/MultiModulo');
const Modulo = require('../../Models/Modulo'); // Agrega esta línea
const permisoAcceso = require('../../middleware/permisoAcceso.js');


// Listar todos los usuarios y sus módulos
router.get('/', async (req, res) => {
  const usuarios = await Usuario.find();
  const accesos = await MultiModulo.find();
  res.json({ usuarios, accesos });
});

// Ruta para obtener todos los módulos
router.get('/all-modules', async (req, res) => {
  try {
    const modulos = await Modulo.find();
    res.json(modulos);
  } catch (err) {
    res.status(500).json({ error: 'Error al obtener módulos' });
  }
});

// Agregar usuario y módulos
router.post('/', async (req, res) => {
  const { usuario, email, password, modulos } = req.body;
  const nuevo = new Usuario({ usuario, email, password, estado, restringido });
  await nuevo.save();
  // modulos: [{nombre, admin}]
  for (const m of modulos) {
    await MultiModulo.create({ Usuario: email, Modulo: m.nombre, Admin: m.admin });
  }
  res.status(201).json(nuevo);
});

// Modificar usuario y módulos
router.put('/:id', async (req, res) => {
  const { usuario, email, password, modulos } = req.body;
  await Usuario.findByIdAndUpdate(req.params.id, { usuario, email, password });
  await MultiModulo.deleteMany({ Usuario: email });
  for (const m of modulos) {
    await MultiModulo.create({ Usuario: email, Modulo: m.nombre, Admin: m.admin });
  }
  res.json({ mensaje: 'Usuario actualizado' });
});

router.put('/bloquear/:id', async (req, res) => {
  const usuario = await Usuario.findById(req.params.id);
  if (!usuario) return res.status(404).json({ error: 'Usuario no encontrado' });
  usuario.estado = false; 
  await usuario.save();
  res.json({ mensaje: 'Usuario bloqueado' });
});

router.put('/desbloquear/:id', async (req, res) => {
  const usuario = await Usuario.findById(req.params.id);
  if (!usuario) return res.status(404).json({ error: 'Usuario no encontrado' });
  usuario.estado = false; 
  await usuario.save();
  res.json({ mensaje: 'Usuario bloqueado' });
});

router.put('/restringido/:id/:estado', async (req, res) => {
  const usuario = await Usuario.findById(req.params.id);
  if (!usuario) return res.status(404).json({ error: 'Usuario no encontrado' });
  const estado = req.params.estado;
  usuario.restringido = estado; 
  await usuario.save();
  res.json({ mensaje: 'Usuario bloqueado' });
});

router.get('/estadisticas', async (req, res) => {
  try {
    const total = await Usuario.estimatedDocumentCount();
    const activos = await Usuario.countDocuments({ estado: true });
    const inactivos = await Usuario.countDocuments({ estado: false, restringido: false });
    const bloqueados = await Usuario.countDocuments({ estado: false });
   
  
    res.json({ total, activos, inactivos, bloqueados });
  } catch (error) {
    console.error('Error al obtener estadísticas:', error);
    res.status(500).json({ error: 'Error al obtener estadísticas' });
  }
  
  
});

module.exports = router;