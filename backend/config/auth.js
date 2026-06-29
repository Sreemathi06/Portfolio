// Very simple token-based protection for write operations (create/update/delete).
// For a production app, replace with proper JWT-based auth + login route.
module.exports = function protect(req, res, next) {
  const token = req.headers['x-admin-token'];

  if (!token || token !== process.env.ADMIN_TOKEN) {
    return res.status(401).json({
      success: false,
      message: 'Not authorized. Provide a valid x-admin-token header.',
    });
  }

  next();
};
