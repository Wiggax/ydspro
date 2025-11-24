const express = require('express');
const router = express.Router();
const { Card, UserProgress } = require('../models');
const { authenticate } = require('../middleware/auth');
const { validate, schemas } = require('../middleware/validation');
const { Op } = require('sequelize');

// Get cards by section with pagination
router.get('/:section', authenticate, async (req, res) => {
    try {
        const { section } = req.params;
        const { limit = 20, offset = 0 } = req.query;

        if (!['verbs', 'adjectives', 'nouns'].includes(section)) {
            return res.status(400).json({ error: 'Invalid section' });
        }

        const cards = await Card.findAll({
            where: { section },
            order: [['orderIndex', 'ASC']],
            limit: parseInt(limit),
            offset: parseInt(offset)
        });

        const total = await Card.count({ where: { section } });

        res.json({
            cards,
            total,
            limit: parseInt(limit),
            offset: parseInt(offset)
        });
    } catch (error) {
        console.error('Get cards error:', error);
        res.status(500).json({ error: 'Failed to get cards' });
    }
});

// Get single card
router.get('/:section/:orderIndex', authenticate, async (req, res) => {
    try {
        const { section, orderIndex } = req.params;

        const card = await Card.findOne({
            where: { section, orderIndex: parseInt(orderIndex) }
        });

        if (!card) {
            return res.status(404).json({ error: 'Card not found' });
        }

        res.json({ card });
    } catch (error) {
        console.error('Get card error:', error);
        res.status(500).json({ error: 'Failed to get card' });
    }
});

// Get user progress for a section
router.get('/:section/progress/me', authenticate, async (req, res) => {
    try {
        const { section } = req.params;

        let progress = await UserProgress.findOne({
            where: { userId: req.user.id, section }
        });

        if (!progress) {
            // Create initial progress
            progress = await UserProgress.create({
                userId: req.user.id,
                section,
                lastIndex: 0,
                completedCards: 0,
                totalScore: 0
            });
        }

        res.json({ progress });
    } catch (error) {
        console.error('Get progress error:', error);
        res.status(500).json({ error: 'Failed to get progress' });
    }
});

// Update user progress
router.post('/:section/progress', authenticate, validate(schemas.updateProgress), async (req, res) => {
    try {
        const { section } = req.params;
        const { lastIndex, completedCards, scoreIncrement = 0 } = req.body;

        let progress = await UserProgress.findOne({
            where: { userId: req.user.id, section }
        });

        if (progress) {
            // Update existing progress
            progress.lastIndex = lastIndex;
            if (completedCards !== undefined) {
                progress.completedCards = completedCards;
            }
            progress.totalScore += scoreIncrement;
            await progress.save();
        } else {
            // Create new progress
            progress = await UserProgress.create({
                userId: req.user.id,
                section,
                lastIndex,
                completedCards: completedCards || 0,
                totalScore: scoreIncrement
            });
        }

        res.json({ progress });
    } catch (error) {
        console.error('Update progress error:', error);
        res.status(500).json({ error: 'Failed to update progress' });
    }
});

// Get all user progress
router.get('/progress/all', authenticate, async (req, res) => {
    try {
        const progress = await UserProgress.findAll({
            where: { userId: req.user.id }
        });

        res.json({ progress });
    } catch (error) {
        console.error('Get all progress error:', error);
        res.status(500).json({ error: 'Failed to get progress' });
    }
});

module.exports = router;
