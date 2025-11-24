const Joi = require('joi');

function validate(schema) {
    return (req, res, next) => {
        const { error } = schema.validate(req.body, { abortEarly: false });

        if (error) {
            const errors = error.details.map(detail => ({
                field: detail.path.join('.'),
                message: detail.message
            }));

            return res.status(400).json({ errors });
        }

        next();
    };
}

// Validation schemas
const schemas = {
    register: Joi.object({
        email: Joi.string().email().required(),
        password: Joi.string().min(6).required(),
        phone: Joi.string().pattern(/^\+?[1-9]\d{1,14}$/).required()
    }),

    login: Joi.object({
        email: Joi.string().email().required(),
        password: Joi.string().required()
    }),

    refreshToken: Joi.object({
        refreshToken: Joi.string().required()
    }),

    createCard: Joi.object({
        section: Joi.string().valid('verbs', 'adjectives', 'nouns').required(),
        frontText: Joi.string().required(),
        backJson: Joi.object({
            turkish_meaning: Joi.string().required(),
            synonyms: Joi.array().items(Joi.string()),
            examples: Joi.array().items(Joi.string())
        }).required(),
        orderIndex: Joi.number().integer().min(0)
    }),

    updateProgress: Joi.object({
        section: Joi.string().valid('verbs', 'adjectives', 'nouns').required(),
        lastIndex: Joi.number().integer().min(0).required(),
        completedCards: Joi.number().integer().min(0),
        scoreIncrement: Joi.number().integer().min(0)
    }),

    addUnknownWord: Joi.object({
        word: Joi.string().required(),
        meaning: Joi.string(),
        bookId: Joi.string().uuid(),
        context: Joi.string()
    }),

    createBook: Joi.object({
        title: Joi.string().required(),
        author: Joi.string().required(),
        content: Joi.string().required(),
        totalPages: Joi.number().integer().min(1),
        category: Joi.string(),
        coverImage: Joi.string().uri()
    }),

    verifyPurchase: Joi.object({
        platform: Joi.string().valid('google', 'apple').required(),
        receipt: Joi.string().required(),
        transactionId: Joi.string()
    })
};

module.exports = {
    validate,
    schemas
};
