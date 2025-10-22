// backend/middleware/authMiddleware.js
function ensureAuthenticated(req, res, next) {
  if (req.session.user) {
    return next(); 
  }
  res.redirect('/');
}

module.exports = ensureAuthenticated;