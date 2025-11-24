const migrate = require('./migrate');
const seedCards = require('./seeders/seed-cards');
const seedBooks = require('./seeders/seed-books');

async function seed() {
    try {
        console.log('🌱 Starting database seeding...');

        // Run migration first
        await migrate();

        // Seed cards
        await seedCards();

        // Seed books
        await seedBooks();

        console.log('🎉 Seeding completed successfully!');
        process.exit(0);
    } catch (error) {
        console.error('❌ Seeding failed:', error);
        process.exit(1);
    }
}

// Run if called directly
if (require.main === module) {
    seed();
}

module.exports = seed;
