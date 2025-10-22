const nodemailer = require("nodemailer");

// Create a test account or replace with real credentials.
const transporter = nodemailer.createTransport({
  service:"Gmail",
  // service: 'Outlook365',
  // host: "smtp.outlook.com",
  // port: 587,
  // secure: false, // true for 465, false for other ports
  auth: {
    
    user: process.env.STP_USER_EMAIL,
    pass: process.env.STP_USER_APP_PASSWORD,
  },
});


module.exports = transporter;