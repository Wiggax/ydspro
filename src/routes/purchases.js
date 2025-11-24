const express = require('express');
const router = express.Router();
const { Purchase, User } = require('../models');
const { authenticate } = require('../middleware/auth');
const { validate, schemas } = require('../middleware/validation');

// Get user's purchases
router.get('/my-purchases', authenticate, async (req, res) => {
    try {
        const purchases = await Purchase.findAll({
            where: { userId: req.user.id },
            order: [['createdAt', 'DESC']]
        });

        res.json({ purchases });
    } catch (error) {
        console.error('Get purchases error:', error);
        res.status(500).json({ error: 'Failed to get purchases' });
    }
});

// Verify purchase (Google Play or Apple Store)
router.post('/verify', authenticate, validate(schemas.verifyPurchase), async (req, res) => {
    try {
        const { platform, receipt, transactionId } = req.body;

        // Check if transaction already exists
        if (transactionId) {
            const existing = await Purchase.findOne({ where: { transactionId } });
            if (existing) {
                return res.status(400).json({ error: 'Transaction already processed' });
            }
        }

        // In production, verify with Google Play or Apple Store API
        // For now, we'll create a pending purchase
        let status = 'pending';
        let verifiedAt = null;

        // Placeholder verification logic
        // TODO: Implement actual Google Play and Apple Store verification
        const isValid = await verifyReceiptWithStore(platform, receipt);

        if (isValid) {
            status = 'verified';
            verifiedAt = new Date();
        }

        const expiresAt = new Date();
        expiresAt.setMonth(expiresAt.getMonth() + 1); // 1 month subscription

        const purchase = await Purchase.create({
            userId: req.user.id,
            platform,
            transactionId,
            receipt,
            amount: 49.99,
            currency: 'TRY',
            status,
            verifiedAt,
            expiresAt
        });

        // If verified, update user's Pro status
        if (status === 'verified') {
            const user = await User.findByPk(req.user.id);
            user.isPro = true;
            user.proExpiresAt = expiresAt;
            await user.save();
        }

        res.json({
            purchase,
            message: status === 'verified' ? 'Purchase verified successfully' : 'Purchase pending verification'
        });
    } catch (error) {
        console.error('Verify purchase error:', error);
        res.status(500).json({ error: 'Failed to verify purchase' });
    }
});

// Check Pro status
router.get('/pro-status', authenticate, async (req, res) => {
    try {
        const user = await User.findByPk(req.user.id);

        const isPro = user.isPro && (!user.proExpiresAt || new Date() < user.proExpiresAt);

        res.json({
            isPro,
            proExpiresAt: user.proExpiresAt
        });
    } catch (error) {
        console.error('Check Pro status error:', error);
        res.status(500).json({ error: 'Failed to check Pro status' });
    }
});

// Helper function to verify receipt with store
async function verifyReceiptWithStore(platform, receipt) {
    // TODO: Implement actual verification
    // For Google Play: https://developers.google.com/android-publisher/api-ref/rest/v3/purchases.subscriptions/get
    // For Apple: https://developer.apple.com/documentation/appstorereceipts/verifyreceipt

    if (platform === 'google') {
        // Verify with Google Play API
        // const serviceAccount = JSON.parse(process.env.GOOGLE_PLAY_SERVICE_ACCOUNT_JSON);
        // ... verification logic
        return false; // Placeholder
    } else if (platform === 'apple') {
        // Verify with Apple Store API
        // const sharedSecret = process.env.APPLE_SHARED_SECRET;
        // ... verification logic
        return false; // Placeholder
    }

    return false;
}

module.exports = router;
