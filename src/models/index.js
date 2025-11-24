const sequelize = require('../config/database');
const User = require('./User');
const RefreshToken = require('./RefreshToken');
const Card = require('./Card');
const UserProgress = require('./UserProgress');
const UnknownWord = require('./UnknownWord');
const Book = require('./Book');
const Purchase = require('./Purchase');

// Define relationships
User.hasMany(RefreshToken, { foreignKey: 'userId', onDelete: 'CASCADE' });
RefreshToken.belongsTo(User, { foreignKey: 'userId' });

User.hasMany(UserProgress, { foreignKey: 'userId', onDelete: 'CASCADE' });
UserProgress.belongsTo(User, { foreignKey: 'userId' });

User.hasMany(UnknownWord, { foreignKey: 'userId', onDelete: 'CASCADE' });
UnknownWord.belongsTo(User, { foreignKey: 'userId' });

Book.hasMany(UnknownWord, { foreignKey: 'bookId', onDelete: 'SET NULL' });
UnknownWord.belongsTo(Book, { foreignKey: 'bookId' });

User.hasMany(Purchase, { foreignKey: 'userId', onDelete: 'CASCADE' });
Purchase.belongsTo(User, { foreignKey: 'userId' });

module.exports = {
    sequelize,
    User,
    RefreshToken,
    Card,
    UserProgress,
    UnknownWord,
    Book,
    Purchase
};
