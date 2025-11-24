const express = require('express');
const router = express.Router();
const { User, Card, Book, Purchase, UserProgress, UnknownWord } = require('../models');
const { authenticate, requireRole } = require('../middleware/auth');
const { validate, schemas } = require('../middleware/validation');
const { Op } = require('sequelize');

// All admin routes require admin role
router.use(authenticate, requireRole('admin'));

// ===== USER MANAGEMENT =====

// Get all users
router.get('/users', async (req, res) => {
    try {
        const { includeDeleted = 'false', search = '' } = req.query;

        const where = {};

        if (includeDeleted !== 'true') {
            where.isDeleted = false;
        }

        if (search) {
            where[Op.or] = [
                { email: { [Op.iLike]: `%${search}%` } },
                { phone: { [Op.iLike]: `%${search}%` } }
            ];
        }

        const users = await User.findAll({
            where,
            order: [['createdAt', 'DESC']],
            attributes: { exclude: ['password'] }
        });

        res.json({ users });
    } catch (error) {
        console.error('Get users error:', error);
        res.status(500).json({ error: 'Failed to get users' });
    }
});

// Get single user
router.get('/users/:id', async (req, res) => {
    try {
        const { id } = req.params;

        const user = await User.findByPk(id, {
            attributes: { exclude: ['password'] },
            include: [
                {
                    model: UserProgress,
                    as: 'UserProgresses'
                },
                {
                    model: Purchase,
                    as: 'Purchases',
                    limit: 10,
                    order: [['createdAt', 'DESC']]
                }
            ]
        });

        if (!user) {
            return res.status(404).json({ error: 'User not found' });
        }

        const unknownWordsCount = await UnknownWord.count({
            where: { userId: id }
        });

        res.json({ user, unknownWordsCount });
    } catch (error) {
        console.error('Get user error:', error);
        res.status(500).json({ error: 'Failed to get user' });
    }
});

// Create user
router.post('/users', validate(schemas.register), async (req, res) => {
    try {
        const { email, password, phone, role = 'user', isPro = false } = req.body;

        // Check if user already exists
        const existingUser = await User.findOne({
            where: {
                [Op.or]: [{ email }, { phone }]
            }
        });

        if (existingUser) {
            return res.status(400).json({ error: 'Email or phone already exists' });
        }

        const user = await User.create({
            email,
            password,
            phone,
            role,
            isPro
        });

        res.status(201).json({ user: user.toJSON() });
    } catch (error) {
        console.error('Create user error:', error);
        res.status(500).json({ error: 'Failed to create user' });
    }
});

// Update user
router.put('/users/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const { email, phone, role, isPro, proExpiresAt } = req.body;

        const user = await User.findByPk(id);

        if (!user) {
            return res.status(404).json({ error: 'User not found' });
        }

        // Check for duplicate email/phone if changing
        if (email && email !== user.email) {
            const existing = await User.findOne({ where: { email } });
            if (existing) {
                return res.status(400).json({ error: 'Email already exists' });
            }
            user.email = email;
        }

        if (phone && phone !== user.phone) {
            const existing = await User.findOne({ where: { phone } });
            if (existing) {
                return res.status(400).json({ error: 'Phone already exists' });
            }
            user.phone = phone;
        }

        if (role) user.role = role;
        if (isPro !== undefined) user.isPro = isPro;
        if (proExpiresAt !== undefined) user.proExpiresAt = proExpiresAt;

        await user.save();

        res.json({ user: user.toJSON() });
    } catch (error) {
        console.error('Update user error:', error);
        res.status(500).json({ error: 'Failed to update user' });
    }
});

// Grant Pro status
router.post('/users/:id/grant-pro', async (req, res) => {
    try {
        const { id } = req.params;
        const { months = 1 } = req.body;

        const user = await User.findByPk(id);

        if (!user) {
            return res.status(404).json({ error: 'User not found' });
        }

        const expiresAt = new Date();
        expiresAt.setMonth(expiresAt.getMonth() + months);

        user.isPro = true;
        user.proExpiresAt = expiresAt;
        await user.save();

        // Create purchase record
        await Purchase.create({
            userId: id,
            platform: 'manual',
            amount: 49.99 * months,
            currency: 'TRY',
            status: 'verified',
            verifiedAt: new Date(),
            expiresAt
        });

        res.json({ user: user.toJSON(), message: 'Pro status granted' });
    } catch (error) {
        console.error('Grant Pro error:', error);
        res.status(500).json({ error: 'Failed to grant Pro status' });
    }
});

// Revoke Pro status
router.post('/users/:id/revoke-pro', async (req, res) => {
    try {
        const { id } = req.params;

        const user = await User.findByPk(id);

        if (!user) {
            return res.status(404).json({ error: 'User not found' });
        }

        user.isPro = false;
        user.proExpiresAt = null;
        await user.save();

        res.json({ user: user.toJSON(), message: 'Pro status revoked' });
    } catch (error) {
        console.error('Revoke Pro error:', error);
        res.status(500).json({ error: 'Failed to revoke Pro status' });
    }
});

// Delete user (soft delete)
router.delete('/users/:id', async (req, res) => {
    try {
        const { id } = req.params;

        const user = await User.findByPk(id);

        if (!user) {
            return res.status(404).json({ error: 'User not found' });
        }

        user.isDeleted = true;
        user.deletedAt = new Date();
        await user.save();

        res.json({ message: 'User deleted successfully' });
    } catch (error) {
        console.error('Delete user error:', error);
        res.status(500).json({ error: 'Failed to delete user' });
    }
});

// Restore user
router.post('/users/:id/restore', async (req, res) => {
    try {
        const { id } = req.params;

        const user = await User.findByPk(id);

        if (!user) {
            return res.status(404).json({ error: 'User not found' });
        }

        user.isDeleted = false;
        user.deletedAt = null;
        await user.save();

        res.json({ user: user.toJSON(), message: 'User restored successfully' });
    } catch (error) {
        console.error('Restore user error:', error);
        res.status(500).json({ error: 'Failed to restore user' });
    }
});

// ===== CARD MANAGEMENT =====

// Create card
router.post('/cards', validate(schemas.createCard), async (req, res) => {
    try {
        const { section, frontText, backJson, orderIndex } = req.body;

        // If orderIndex not provided, get the next available index
        let index = orderIndex;
        if (index === undefined) {
            const maxCard = await Card.findOne({
                where: { section },
                order: [['orderIndex', 'DESC']]
            });
            index = maxCard ? maxCard.orderIndex + 1 : 0;
        }

        const card = await Card.create({
            section,
            frontText,
            backJson,
            orderIndex: index
        });

        res.status(201).json({ card });
    } catch (error) {
        console.error('Create card error:', error);
        res.status(500).json({ error: 'Failed to create card' });
    }
});

// Update card
router.put('/cards/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const { frontText, backJson, orderIndex } = req.body;

        const card = await Card.findByPk(id);

        if (!card) {
            return res.status(404).json({ error: 'Card not found' });
        }

        if (frontText) card.frontText = frontText;
        if (backJson) card.backJson = backJson;
        if (orderIndex !== undefined) card.orderIndex = orderIndex;

        await card.save();

        res.json({ card });
    } catch (error) {
        console.error('Update card error:', error);
        res.status(500).json({ error: 'Failed to update card' });
    }
});

// Delete card
router.delete('/cards/:id', async (req, res) => {
    try {
        const { id } = req.params;

        const card = await Card.findByPk(id);

        if (!card) {
            return res.status(404).json({ error: 'Card not found' });
        }

        await card.destroy();

        res.json({ message: 'Card deleted successfully' });
    } catch (error) {
        console.error('Delete card error:', error);
        res.status(500).json({ error: 'Failed to delete card' });
    }
});

// ===== BOOK MANAGEMENT =====

// Create book
router.post('/books', validate(schemas.createBook), async (req, res) => {
    try {
        const { title, author, content, totalPages, category, coverImage } = req.body;

        const book = await Book.create({
            title,
            author,
            content,
            totalPages,
            category,
            coverImage
        });

        res.status(201).json({ book });
    } catch (error) {
        console.error('Create book error:', error);
        res.status(500).json({ error: 'Failed to create book' });
    }
});

// Update book
router.put('/books/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const { title, author, content, totalPages, category, coverImage } = req.body;

        const book = await Book.findByPk(id);

        if (!book) {
            return res.status(404).json({ error: 'Book not found' });
        }

        if (title) book.title = title;
        if (author) book.author = author;
        if (content) book.content = content;
        if (totalPages) book.totalPages = totalPages;
        if (category) book.category = category;
        if (coverImage !== undefined) book.coverImage = coverImage;

        await book.save();

        res.json({ book });
    } catch (error) {
        console.error('Update book error:', error);
        res.status(500).json({ error: 'Failed to update book' });
    }
});

// Delete book
router.delete('/books/:id', async (req, res) => {
    try {
        const { id } = req.params;

        const book = await Book.findByPk(id);

        if (!book) {
            return res.status(404).json({ error: 'Book not found' });
        }

        await book.destroy();

        res.json({ message: 'Book deleted successfully' });
    } catch (error) {
        console.error('Delete book error:', error);
        res.status(500).json({ error: 'Failed to delete book' });
    }
});

// ===== STATISTICS =====

router.get('/stats', async (req, res) => {
    try {
        const totalUsers = await User.count({ where: { isDeleted: false } });
        const proUsers = await User.count({ where: { isPro: true, isDeleted: false } });
        const totalCards = await Card.count();
        const totalBooks = await Book.count();
        const totalPurchases = await Purchase.count({ where: { status: 'verified' } });

        const cardsBySection = await Card.findAll({
            attributes: [
                'section',
                [require('sequelize').fn('COUNT', 'id'), 'count']
            ],
            group: ['section']
        });

        res.json({
            totalUsers,
            proUsers,
            totalCards,
            totalBooks,
            totalPurchases,
            cardsBySection
        });
    } catch (error) {
        console.error('Get stats error:', error);
        res.status(500).json({ error: 'Failed to get statistics' });
    }
});

module.exports = router;
