const mongoose = require('mongoose');

const UsuarioSchema = new mongoose.Schema({
  usuario: {
    type: String,
    required:true
  },
  email: {
    type: String,
    required:true
    
  },
  password: {
    type: String,
    required:true
  },
  token:{
    type: String,
    default: null
  },
  estado:{
    type: Boolean,
    default: false
  },
  restringido:{
    type: Boolean,
    default: false  
  },
  tema:{
    type: String,
    default: "claro"
  },
  fuente:{
    type: String,
    default: 'Segoe UI,16px'
  },
});

module.exports = mongoose.model('Usuario', UsuarioSchema);