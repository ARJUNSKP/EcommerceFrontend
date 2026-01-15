const jwt = require('jsonwebtoken')
const { findUserById } = require('../service/userService');

exports.protect = async (req,res,next)=>{
    let token
    if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
        token = req.headers.authorization.split(' ')[1];
    }
    if (!token) return res.status(401).json({ message: 'No token, not authorized' });
    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        if (decoded.exp * 1000 < Date.now()) {
            return res.status(401).json({ message: 'Token expired' });
        }

        req.user = await findUserById(decoded.id)
        next();
      } catch (err) {
        if (err.name === 'TokenExpiredError') {
            return res.status(401).json({ message: 'Token expired' });
        }

        res.status(401).json({ message: 'Token invalid' });
      }
}