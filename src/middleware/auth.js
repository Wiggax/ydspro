const { verifyToken } = require('../utils/jwt');
const { User } = require('../models');

async function authenticate(req, res, next) {
    try {
        const authHeader = req.headers.authorization;

        if (!authHeader || !authHeader.startsWith('Bearer ')) {
            return res.status(401).json({ error: 'No token provided' });
        }

        const token = authHeader.substring(7);
        const decoded = verifyToken(token);

        if (!decoded) {
            return res.status(401).json({ error: 'Invalid or expired token' });
        }

        const user = await User.findByPk(decoded.id);

        if (!user || user.isDeleted) {
            return res.status(401).json({ error: 'User not found' });
        }

        req.user = user;
        next();
    } catch (error) {
        console.error('Authentication error:', error);
        res.status(401).json({ error: 'Authentication failed' });
    }
}

function requireRole(...roles) {
    return (req, res, next) => {
        if (!req.user) {
            return res.status(401).json({ error: 'Not authenticated' });
        }

        if (!roles.includes(req.user.role)) {
            return res.status(403).json({ error: 'Insufficient permissions' });
        }

        next();
    };
}

function requirePro(req, res, next) {
    if (!req.user) {
        return res.status(401).json({ error: 'Not authenticated' });
    }

    if (!req.user.isPro) {
        return res.status(403).json({ error: 'Pro subscription required' });
    }

    // Check if Pro subscription is expired
    if (req.user.proExpiresAt && new Date() > req.user.proExpiresAt) {
        return res.status(403).json({ error: 'Pro subscription expired' });
    }

    next();
}

module.exports = {
    authenticate,
    requireRole,
    requirePro
};
