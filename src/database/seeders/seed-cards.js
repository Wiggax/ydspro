const fs = require('fs');
const path = require('path');
const { Card } = require('../../models');

// Helper function to parse card line
function parseCardLine(line, section) {
    // Format: 1. analyze - analiz etmek - examine - The researcher analyzed the data...
    const match = line.match(/^\d+\.\s+(.+?)\s+-\s+(.+?)\s+-\s+(.+?)\s+-\s+(.+)$/);

    if (!match) return null;

    const [, englishWord, turkishMeaning, synonym, example] = match;

    return {
        section,
        frontText: englishWord.trim(),
        backJson: {
            turkish_meaning: turkishMeaning.trim(),
            synonyms: [synonym.trim()],
            examples: [example.trim()]
        }
    };
}

async function seedCards() {
    try {
        console.log('📚 Seeding cards...');

        const basePath = 'c:\\Users\\Burak\\Desktop';

        // Check existing cards count
        const existingCount = await Card.count();
        if (existingCount > 0) {
            console.log(`⚠️  Found ${existingCount} existing cards. Skipping seed...`);
            return;
        }

        const sections = [
            { file: 'fiiller.txt', section: 'verbs', limit: 1000 },
            { file: 'sıfatlar.txt', section: 'adjectives', limit: 1000 },
            { file: 'isimler.txt', section: 'nouns', limit: 1000 }
        ];

        let totalCards = 0;

        for (const { file, section, limit } of sections) {
            const filePath = path.join(basePath, file);

            if (!fs.existsSync(filePath)) {
                console.log(`⚠️  File not found: ${file}, skipping...`);
                continue;
            }

            const content = fs.readFileSync(filePath, 'utf-8');
            const lines = content.split('\n').filter(line => line.trim());

            const cards = [];
            let orderIndex = 0;

            for (const line of lines.slice(0, limit)) {
                const parsed = parseCardLine(line, section);
                if (parsed) {
                    cards.push({
                        ...parsed,
                        orderIndex: orderIndex++
                    });
                }
            }

            // Bulk insert
            if (cards.length > 0) {
                await Card.bulkCreate(cards);
                console.log(`✅ Seeded ${cards.length} ${section} cards`);
                totalCards += cards.length;
            }
        }

        console.log(`🎉 Total cards seeded: ${totalCards}`);
    } catch (error) {
        console.error('❌ Error seeding cards:', error);
        throw error;
    }
}

// Run if called directly
if (require.main === module) {
    const { sequelize } = require('../../models');
    sequelize.authenticate()
        .then(() => seedCards())
        .then(() => {
            console.log('✅ Cards seeding completed');
            process.exit(0);
        })
        .catch(err => {
            console.error('❌ Cards seeding failed:', err);
            process.exit(1);
        });
}

module.exports = seedCards;
