const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const UserProgress = sequelize.define('UserProgress', {
    id: {
        type: DataTypes.UUID,
        defaultValue: DataTypes.UUIDV4,
        primaryKey: true
    },
    userId: {
        type: DataTypes.UUID,
        allowNull: false,
        references: {
            model: 'Users',
            key: 'id'
        },
        onDelete: 'CASCADE'
    },
    section: {
        type: DataTypes.ENUM('verbs', 'adjectives', 'nouns'),
        allowNull: false
    },
    lastIndex: {
        type: DataTypes.INTEGER,
        defaultValue: 0
    },
    completedCards: {
        type: DataTypes.INTEGER,
        defaultValue: 0
    },
    totalScore: {
        type: DataTypes.INTEGER,
        defaultValue: 0
    }
}, {
    timestamps: true,
    indexes: [
        { unique: true, fields: ['userId', 'section'] },
        { fields: ['userId'] }
    ]
});

module.exports = UserProgress;
