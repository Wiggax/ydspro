const jwt = require('jsonwebtoken');
const { User, RefreshToken } = require('../models');

// Generate access token
function generateAccessToken(user) {
    return jwt.sign(
        {
            id: user.id,
            email: user.email,
            role: user.role,
            isPro: user.isPro
        },
        process.env.JWT_SECRET,
        { expiresIn: process.env.JWT_ACCESS_EXPIRATION || '15m' }
    );
}

// Generate refresh token
function generateRefreshToken(user) {
    return jwt.sign(
        { id: user.id },
        process.env.JWT_SECRET,
        { expiresIn: process.env.JWT_REFRESH_EXPIRATION || '7d' }
    );
}

// Verify token
function verifyToken(token) {
    try {
        return jwt.verify(token, process.env.JWT_SECRET);
    } catch (error) {
        return null;
    }
}

// Save refresh token to database
async function saveRefreshToken(userId, token) {
    const decoded = verifyToken(token);
    if (!decoded) throw new Error('Invalid token');

    const expiresAt = new Date(decoded.exp * 1000);

    await RefreshToken.create({
        userId,
        token,
        expiresAt
    });
}

// Revoke refresh token
async function revokeRefreshToken(token) {
    await RefreshToken.update(
        { isRevoked: true },
        { where: { token } }
    );
}

// Clean expired tokens
async function cleanExpiredTokens() {
    await RefreshToken.destroy({
        where: {
            expiresAt: {
                [require('sequelize').Op.lt]: new Date()
            }
        }
    });
}

module.exports = {
    generateAccessToken,
    generateRefreshToken,
    verifyToken,
    saveRefreshToken,
    revokeRefreshToken,
    cleanExpiredTokens
};
