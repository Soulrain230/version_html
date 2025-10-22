//backend/Models/registro.js
const mongoose = require('mongoose');

const RegistroSchema = new mongoose.Schema({
  correo: {
    type: String, 
    required: true
  },
  ip: { type: String },
  device: { type: String },
  signin: { type: Date, default: Date.now },
  signout: { type: Date, default: null }
});

module.exports = mongoose.model('registro', RegistroSchema);
