const express = require('express');
const router = express.Router();
const { User, RefreshToken } = require('../models');
const { generateAccessToken, generateRefreshToken, verifyToken, saveRefreshToken, revokeRefreshToken } = require('../utils/jwt');
const { validate, schemas } = require('../middleware/validation');
const { authenticate } = require('../middleware/auth');

// Register
router.post('/register', validate(schemas.register), async (req, res) => {
    try {
        const { email, password, phone } = req.body;

        // Check if user already exists
        const existingUser = await User.findOne({
            where: {
                [require('sequelize').Op.or]: [{ email }, { phone }]
            }
        });

        if (existingUser) {
            if (existingUser.email === email) {
                return res.status(400).json({ error: 'Email already exists' });
            }
            if (existingUser.phone === phone) {
                return res.status(400).json({ error: 'Phone number already exists' });
            }
        }

        // Create user
        const user = await User.create({
            email,
            password,
            phone
        });

        // Generate tokens
        const accessToken = generateAccessToken(user);
        const refreshToken = generateRefreshToken(user);

        // Save refresh token
        await saveRefreshToken(user.id, refreshToken);

        res.status(201).json({
            user: user.toJSON(),
            accessToken,
            refreshToken
        });
    } catch (error) {
        console.error('Registration error:', error);
        res.status(500).json({ error: 'Registration failed' });
    }
});

// Login
router.post('/login', validate(schemas.login), async (req, res) => {
    try {
        const { email, password } = req.body;

        // Find user
        const user = await User.findOne({ where: { email, isDeleted: false } });

        if (!user) {
            return res.status(401).json({ error: 'Invalid credentials' });
        }

        // Check password
        const isValidPassword = await user.comparePassword(password);

        if (!isValidPassword) {
            return res.status(401).json({ error: 'Invalid credentials' });
        }

        // Generate tokens
        const accessToken = generateAccessToken(user);
        const refreshToken = generateRefreshToken(user);

        // Save refresh token
        await saveRefreshToken(user.id, refreshToken);

        res.json({
            user: user.toJSON(),
            accessToken,
            refreshToken
        });
    } catch (error) {
        console.error('Login error:', error);
        res.status(500).json({ error: 'Login failed' });
    }
});

// Refresh token
router.post('/refresh', validate(schemas.refreshToken), async (req, res) => {
    try {
        const { refreshToken } = req.body;

        // Verify token
        const decoded = verifyToken(refreshToken);

        if (!decoded) {
            return res.status(401).json({ error: 'Invalid refresh token' });
        }

        // Check if token exists and is not revoked
        const tokenRecord = await RefreshToken.findOne({
            where: { token: refreshToken, isRevoked: false }
        });

        if (!tokenRecord) {
            return res.status(401).json({ error: 'Refresh token not found or revoked' });
        }

        // Check if token is expired
        if (new Date() > tokenRecord.expiresAt) {
            return res.status(401).json({ error: 'Refresh token expired' });
        }

        // Get user
        const user = await User.findByPk(decoded.id);

        if (!user || user.isDeleted) {
            return res.status(401).json({ error: 'User not found' });
        }

        // Generate new access token
        const accessToken = generateAccessToken(user);

        res.json({ accessToken });
    } catch (error) {
        console.error('Token refresh error:', error);
        res.status(500).json({ error: 'Token refresh failed' });
    }
});

// Logout
router.post('/logout', authenticate, async (req, res) => {
    try {
        const authHeader = req.headers.authorization;
        const token = authHeader.substring(7);

        // Revoke all refresh tokens for this user
        await RefreshToken.update(
            { isRevoked: true },
            { where: { userId: req.user.id } }
        );

        res.json({ message: 'Logged out successfully' });
    } catch (error) {
        console.error('Logout error:', error);
        res.status(500).json({ error: 'Logout failed' });
    }
});

// Get current user
router.get('/me', authenticate, async (req, res) => {
    try {
        res.json({ user: req.user.toJSON() });
    } catch (error) {
        console.error('Get user error:', error);
        res.status(500).json({ error: 'Failed to get user' });
    }
});

module.exports = router;
