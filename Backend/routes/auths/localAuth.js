const express = require('express');
const router = express.Router();
const validaciones = require('../../utils/validaciones.js');
const Usuario = require('../../Models/usuario.js');
const transporter = require('../../utils/mail.js');


function generarCodigo() {
  return Math.floor(100000 + Math.random() * 900000).toString(); // 6 dígitos
}

router.get('/', async (req, res) => {
  const email = req.query.email?.toLowerCase();
  const user = await validaciones(email);
  if (!user || user.valido === false) {
    return res.status(user?.status || 400).send(user?.mensaje || 'Error de validación');
  }
  // console.log(user);
  const codigo = generarCodigo();

  // Guardar token en BD
  const usuario = await Usuario.findOne({ email });
  usuario.token = codigo;
  await usuario.save();

 console.log(`Código generado para ${email}: ${codigo}, aenviado por: ${process.env.STP_USER_EMAIL}`);

  // Callback style
  transporter.verify((error, success) => {
    if (error) {
      console.error(error);
    } 
  });


    transporter.sendMail({
      from: '"Sistema de Informacion FIFOMI"<process.env.STP_USER_EMAIL>', 
      to: email,
      subject: "Código de verificación de SIF",
      html:`
        <div style="font-family: Arial, sans-serif; background-color: #2E27F5; padding: 20px; border-radius: 8px; box-shadow: 0 2px 12px rgba(0,0,0,0.08); margin: 1em;">
          <h1 style="color: #000000; text-align: center; color: #f5f5f5; font-size: 2em;">Código de Verificación:</h1>
          
            <div style="font-size: 24px; font-weight: bold; margin: 20px 0; padding: 10px; background-color: #ffffff; width: auto;box-shadow: 0 2px 12px rgba(0,0,0,0.08); border-radius: 8px; margin: 2em;">
            
            
                <p style="text-align: center;  letter-spacing: .5em; font-weight: bold; font-size: 2.4em;">${codigo}</p>
            </div>
    </div>
            `
    }, (error, info) => {
      if (error) {
        console.error('Error enviando correo:', error);
        return res.status(500).send('No se pudo enviar el correo de verificación.');
      }
      
      req.session.emailPendiente = email;
      res.redirect('/confirmacion');
    });
    
  


  



  

  // Guardar email en sesión para saber a quién pertenece
  req.session.emailPendiente = email;

  res.redirect('/confirmacion');
});

module.exports = router;
