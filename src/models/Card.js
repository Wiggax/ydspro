const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Card = sequelize.define('Card', {
    id: {
        type: DataTypes.UUID,
        defaultValue: DataTypes.UUIDV4,
        primaryKey: true
    },
    section: {
        type: DataTypes.ENUM('verbs', 'adjectives', 'nouns'),
        allowNull: false
    },
    orderIndex: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    frontText: {
        type: DataTypes.STRING,
        allowNull: false
    },
    backJson: {
        type: DataTypes.JSONB,
        allowNull: false,
        comment: 'Contains: { turkish_meaning, synonyms[], examples[] }'
    }
}, {
    timestamps: true,
    indexes: [
        { fields: ['section', 'orderIndex'] },
        { fields: ['section'] },
        { unique: true, fields: ['section', 'orderIndex'] }
    ]
});

module.exports = Card;
