const { sequelize } = require('../models');

async function migrate() {
    try {
        console.log('🔄 Starting database migration...');

        // Test connection
        await sequelize.authenticate();
        console.log('✅ Database connection established');

        // Sync all models (creates tables if they don't exist)
        await sequelize.sync({ alter: true });
        console.log('✅ All models synchronized successfully');

        console.log('🎉 Migration completed!');
    } catch (error) {
        console.error('❌ Migration failed:', error);
        process.exit(1);
    }
}

// Run if called directly
if (require.main === module) {
    migrate().then(() => process.exit(0));
}

module.exports = migrate;
