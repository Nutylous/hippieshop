const jwt = require('jsonwebtoken');
const secret = process.env.JWT_SECRET || 'changeme123';

function authMiddleware(requiredRoles = []){
  return (req, res, next) => {
    const header = req.headers.authorization;
    if(!header) return res.status(401).json({error:'Missing token'});
    const token = header.split(' ')[1];
    try{
      const payload = jwt.verify(token, secret);
      req.user = payload;
      if(requiredRoles.length && !requiredRoles.includes(payload.role)){
        return res.status(403).json({error:'Forbidden'});
      }
      next();
    }catch(e){
      return res.status(401).json({error:'Invalid token'});
    }
  }
}

module.exports = { authMiddleware, secret };
