const express = require('express');
const router = express.Router();

const modulo = require('../../modules/Historial_Inicios');
const permisoAcceso = require('../../middleware/permisoAcceso');





// Ver registros (todos pueden)
router.get('/', async (req, res) => {
  try {
    const registros = await require('../../Models/Historial').find().sort({ date: -1 });
    res.json({
      registros,
      esAdmin: req.esAdmin
    });
  } catch (error) {
    res.status(500).json({ error: 'Error al obtener registros' });
  }
});

// Solo admin puede agregar, editar, eliminar
router.post('/', permisoAcceso('Historial Inicios'), (req, res) => req.esAdmin ? modulo.agregarRegistro(req, res) : res.status(403).send('Solo admin'));
router.put('/:id', permisoAcceso('Historial Inicios'), (req, res) => req.esAdmin ? modulo.editarRegistro(req, res) : res.status(403).send('Solo admin'));
router.delete('/:id', permisoAcceso('Historial Inicios'), (req, res) => req.esAdmin ? modulo.eliminarRegistro(req, res) : res.status(403).send('Solo admin'));

module.exports = router;
