const mongoose = require('mongoose');

const MultiModuloSchema = new mongoose.Schema({
  Usuario: { type: String, required: true },
  Modulo: { type: String, required: true },
  Admin: { type: Boolean, default: false }
});

module.exports = mongoose.model('MultiModulo', MultiModuloSchema);