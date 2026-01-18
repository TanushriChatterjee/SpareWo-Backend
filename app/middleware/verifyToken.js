const jwt = require('jsonwebtoken');

// Middleware for verifying JWT token
function verifyToken(req, res, next) {
  const token = req.headers.authorization; // Assuming the token is sent in the 'Authorization' header
  // console.log(token)
  if (!token) {
    return res.status(401).json({ status : 401, error: 'Unauthorized' });
  }
  jwt.verify(token, 'your-secret-key', (err, decoded) => {
    if (err) { return res.status(401).json({status : 401, error: 'Unauthorized' }); }
    req.user = decoded;
    next();
  });
}

module.exports = verifyToken;