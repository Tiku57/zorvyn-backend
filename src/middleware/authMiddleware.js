const jwt = require('jsonwebtoken');

const authorize = (allowedRoles) => {
  return (req, res, next) => {
    try {
      const authHeader = req.headers.authorization;
      if (!authHeader || !authHeader.startsWith('Bearer ')) {
        return res.status(401).json({ error: 'Unauthorized: No token provided.' });
      }

      const token = authHeader.split(' ')[1];
      const decoded = jwt.verify(token, process.env.JWT_SECRET);
      
      if (decoded.status === 'INACTIVE') {
        return res.status(403).json({ error: 'Account is inactive.' });
      }

      if (!allowedRoles.includes(decoded.role)) {
        return res.status(403).json({ error: 'Forbidden: Insufficient permissions.' });
      }

      req.user = decoded; 
      next();
    } catch (error) {
      res.status(401).json({ error: 'Unauthorized: Invalid or expired token.' });
    }
  };
};

module.exports = authorize;