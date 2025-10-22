const mongoose = require('mongoose');

const ModuloSchema = new mongoose.Schema({
  nombre: { type: String, required: true },
  ruta1: { type: String, required: true }, // ruta para usuario normal
  ruta2: { type: String, required: true }, // ruta para admin
  imagen: { type: String }
});

module.exports = mongoose.model('Modulo', ModuloSchema);