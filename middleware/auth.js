const jwt = require('jsonwebtoken')
require('dotenv').config()

const isAuthenticated = (req, res, next) => {
    const token = req.headers.authorization.split(' ')[1];
    console.log(token)
    if (!token) return res.status(401).json({ error: 'Unauthorized' })
    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'mysecret')
    if (!decoded) return res.status(401).json({ error: 'Invalid token' })
    req.user = decoded;
    next();
}

module.exports = isAuthenticated;