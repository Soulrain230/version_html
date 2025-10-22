const Registro = require('../Models/Historial');

// Vista para usuarios no admin: solo ver registros
async function verRegistros(req, res) {
  try {
    const registros = await Registro.find().sort({ date: -1 });
    res.json(registros);
  } catch (error) {
    res.status(500).json({ error: 'Error al obtener registros' });
  }
}

// Vista para admin: ver, agregar, editar y eliminar
async function agregarRegistro(req, res) {
  try {
    const { correo, ip, device } = req.body;
    const nuevo = new Registro({ correo, ip, device });
    await nuevo.save();
    res.status(201).json(nuevo);
  } catch (error) {
    res.status(500).json({ error: 'Error al agregar registro' });
  }
}

async function editarRegistro(req, res) {
  try {
    const { id } = req.params;
    const actualizado = await Registro.findByIdAndUpdate(id, req.body, { new: true });
    if (!actualizado) return res.status(404).json({ error: 'Registro no encontrado' });
    res.json(actualizado);
  } catch (error) {
    res.status(500).json({ error: 'Error al editar registro' });
  }
}

async function eliminarRegistro(req, res) {
  try {
    const { id } = req.params;
    const eliminado = await Registro.findByIdAndDelete(id);
    if (!eliminado) return res.status(404).json({ error: 'Registro no encontrado' });
    res.json({ mensaje: 'Registro eliminado' });
  } catch (error) {
    res.status(500).json({ error: 'Error al eliminar registro' });
  }
}

module.exports = {
  verRegistros,
  agregarRegistro,
  editarRegistro,
  eliminarRegistro
};