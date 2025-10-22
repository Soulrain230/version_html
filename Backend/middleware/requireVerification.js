function requireVerification(req, res, next) {
  if (req.session.emailPendiente) {
    return next();
  }
  res.redirect('/');
}

module.exports = requireVerification;
