// backend/middleware/deviceLogger.js
const useragent = require("express-useragent");

function deviceLogger(req, res, next) {
  req.clientInfo = {
    ip: req.headers["x-forwarded-for"] || req.connection.remoteAddress,
    userAgent: req.useragent
  };
  next();
}

module.exports = deviceLogger;
