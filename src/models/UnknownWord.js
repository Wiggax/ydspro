const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const UnknownWord = sequelize.define('UnknownWord', {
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
    word: {
        type: DataTypes.STRING,
        allowNull: false
    },
    meaning: {
        type: DataTypes.TEXT,
        allowNull: true
    },
    bookId: {
        type: DataTypes.UUID,
        allowNull: true,
        references: {
            model: 'Books',
            key: 'id'
        },
        onDelete: 'SET NULL'
    },
    context: {
        type: DataTypes.TEXT,
        allowNull: true
    }
}, {
    timestamps: true,
    indexes: [
        { fields: ['userId'] },
        { fields: ['userId', 'word'] }
    ]
});

module.exports = UnknownWord;
