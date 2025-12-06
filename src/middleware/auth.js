const jwt = require('jsonwebtoken');


function authenticateJWT(req, res, next) {
    const auth = req.headers.authorization;
    if (!auth || !auth.startsWith('Bearer ')) return res.status(401).json({ error: 'missing auth' });
    const token = auth.split(' ')[1];
    try {
        const payload = jwt.verify(token, process.env.JWT_SECRET);
        req.user = payload;
        next();
    } catch (err) {
        return res.status(401).json({ error: 'invalid token' });
    }
}


function optionalAuth(req, res, next) {
    const auth = req.headers.authorization;
    if (!auth) return next();
    try { req.user = jwt.verify(auth.split(' ')[1], process.env.JWT_SECRET); } catch (e) { }
    return next();
}


module.exports = { authenticateJWT, optionalAuth };