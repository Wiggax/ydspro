const express = require('express');
const router = express.Router();
const { Book } = require('../models');
const { authenticate, requirePro } = require('../middleware/auth');

// Get all books
router.get('/', authenticate, async (req, res) => {
    try {
        const books = await Book.findAll({
            attributes: ['id', 'title', 'author', 'category', 'totalPages', 'coverImage', 'createdAt'],
            order: [['createdAt', 'DESC']]
        });

        res.json({ books });
    } catch (error) {
        console.error('Get books error:', error);
        res.status(500).json({ error: 'Failed to get books' });
    }
});

// Get single book (Pro required)
router.get('/:id', authenticate, requirePro, async (req, res) => {
    try {
        const { id } = req.params;

        const book = await Book.findByPk(id);

        if (!book) {
            return res.status(404).json({ error: 'Book not found' });
        }

        res.json({ book });
    } catch (error) {
        console.error('Get book error:', error);
        res.status(500).json({ error: 'Failed to get book' });
    }
});

// Get word meaning from book context
router.get('/:id/word-meaning', authenticate, requirePro, async (req, res) => {
    try {
        const { id } = req.params;
        const { word } = req.query;

        if (!word) {
            return res.status(400).json({ error: 'Word parameter required' });
        }

        const book = await Book.findByPk(id);

        if (!book) {
            return res.status(404).json({ error: 'Book not found' });
        }

        // Simple word lookup - in production, integrate with a dictionary API
        // For now, return a placeholder
        const meaning = {
            word: word.toLowerCase(),
            turkish_meaning: 'Türkçe anlamı (sözlük API entegrasyonu gerekli)',
            phonetic: '',
            partOfSpeech: '',
            examples: []
        };

        res.json({ meaning });
    } catch (error) {
        console.error('Get word meaning error:', error);
        res.status(500).json({ error: 'Failed to get word meaning' });
    }
});

module.exports = router;
