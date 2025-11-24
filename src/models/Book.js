const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Book = sequelize.define('Book', {
    id: {
        type: DataTypes.UUID,
        defaultValue: DataTypes.UUIDV4,
        primaryKey: true
    },
    title: {
        type: DataTypes.STRING,
        allowNull: false
    },
    author: {
        type: DataTypes.STRING,
        allowNull: false
    },
    content: {
        type: DataTypes.TEXT,
        allowNull: false
    },
    totalPages: {
        type: DataTypes.INTEGER,
        defaultValue: 1
    },
    category: {
        type: DataTypes.STRING,
        defaultValue: 'Academic'
    },
    coverImage: {
        type: DataTypes.STRING,
        allowNull: true
    }
}, {
    timestamps: true,
    indexes: [
        { fields: ['title'] },
        { fields: ['category'] }
    ]
});

module.exports = Book;
