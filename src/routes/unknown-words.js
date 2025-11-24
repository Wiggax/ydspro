const express = require('express');
const router = express.Router();
const { UnknownWord, Book } = require('../models');
const { authenticate } = require('../middleware/auth');
const { validate, schemas } = require('../middleware/validation');

// Get user's unknown words
router.get('/', authenticate, async (req, res) => {
    try {
        const unknownWords = await UnknownWord.findAll({
            where: { userId: req.user.id },
            include: [{
                model: Book,
                attributes: ['id', 'title', 'author']
            }],
            order: [['createdAt', 'DESC']]
        });

        res.json({ unknownWords });
    } catch (error) {
        console.error('Get unknown words error:', error);
        res.status(500).json({ error: 'Failed to get unknown words' });
    }
});

// Add unknown word
router.post('/', authenticate, validate(schemas.addUnknownWord), async (req, res) => {
    try {
        const { word, meaning, bookId, context } = req.body;

        // Check if word already exists for this user
        const existing = await UnknownWord.findOne({
            where: { userId: req.user.id, word: word.toLowerCase() }
        });

        if (existing) {
            return res.status(400).json({ error: 'Word already in your list' });
        }

        const unknownWord = await UnknownWord.create({
            userId: req.user.id,
            word: word.toLowerCase(),
            meaning,
            bookId,
            context
        });

        res.status(201).json({ unknownWord });
    } catch (error) {
        console.error('Add unknown word error:', error);
        res.status(500).json({ error: 'Failed to add unknown word' });
    }
});

// Delete unknown word
router.delete('/:id', authenticate, async (req, res) => {
    try {
        const { id } = req.params;

        const unknownWord = await UnknownWord.findOne({
            where: { id, userId: req.user.id }
        });

        if (!unknownWord) {
            return res.status(404).json({ error: 'Unknown word not found' });
        }

        await unknownWord.destroy();

        res.json({ message: 'Unknown word deleted successfully' });
    } catch (error) {
        console.error('Delete unknown word error:', error);
        res.status(500).json({ error: 'Failed to delete unknown word' });
    }
});

// Get statistics
router.get('/stats', authenticate, async (req, res) => {
    try {
        const total = await UnknownWord.count({
            where: { userId: req.user.id }
        });

        const byBook = await UnknownWord.findAll({
            where: { userId: req.user.id },
            attributes: [
                'bookId',
                [require('sequelize').fn('COUNT', 'id'), 'count']
            ],
            include: [{
                model: Book,
                attributes: ['title']
            }],
            group: ['bookId', 'Book.id', 'Book.title']
        });

        res.json({ total, byBook });
    } catch (error) {
        console.error('Get stats error:', error);
        res.status(500).json({ error: 'Failed to get statistics' });
    }
});

module.exports = router;
