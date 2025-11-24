# YDS Backend - Quick Start Guide

## Local Development Setup

### Prerequisites
- Node.js 18+ installed
- PostgreSQL installed (optional for local testing)

### Quick Start (Without Database)

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Start server (will fail on DB connection, but structure is ready):**
   ```bash
   npm run dev
   ```

### Full Local Setup (With PostgreSQL)

1. **Install PostgreSQL:**
   - Windows: Download from [postgresql.org](https://www.postgresql.org/download/windows/)
   - Mac: `brew install postgresql`
   - Linux: `sudo apt-get install postgresql`

2. **Create local database:**
   ```bash
   psql -U postgres
   CREATE DATABASE yds_local;
   CREATE USER yds_user WITH PASSWORD 'yds_password';
   GRANT ALL PRIVILEGES ON DATABASE yds_local TO yds_user;
   \q
   ```

3. **Update .env file:**
   ```bash
   DATABASE_URL=postgresql://yds_user:yds_password@localhost:5432/yds_local
   ```

4. **Run migrations:**
   ```bash
   npm run migrate
   ```

5. **Seed database:**
   ```bash
   npm run seed
   ```

6. **Start server:**
   ```bash
   npm run dev
   ```

7. **Test API:**
   ```bash
   curl http://localhost:10000/healthz
   ```

## Project Structure

```
yds-backend-new/
├── src/
│   ├── config/
│   │   └── database.js          # Database configuration
│   ├── models/                  # Sequelize models
│   │   ├── User.js
│   │   ├── Card.js
│   │   ├── Book.js
│   │   ├── Purchase.js
│   │   └── index.js
│   ├── routes/                  # API routes
│   │   ├── auth.js
│   │   ├── cards.js
│   │   ├── books.js
│   │   ├── unknown-words.js
│   │   ├── purchases.js
│   │   └── admin.js
│   ├── middleware/              # Express middleware
│   │   ├── auth.js
│   │   └── validation.js
│   ├── utils/                   # Utility functions
│   │   └── jwt.js
│   ├── database/
│   │   ├── migrate.js           # Migration script
│   │   ├── seed.js              # Main seed script
│   │   └── seeders/
│   │       ├── seed-cards.js
│   │       └── seed-books.js
│   └── server.js                # Main application entry
├── .env                         # Environment variables (create from .env.example)
├── .env.example                 # Environment template
├── package.json
├── Dockerfile
└── README.md
```

## API Testing Examples

### Register User
```bash
curl -X POST http://localhost:10000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "password": "password123",
    "phone": "+905551234567"
  }'
```

### Login
```bash
curl -X POST http://localhost:10000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "password": "password123"
  }'
```

### Get Cards (requires auth token)
```bash
curl http://localhost:10000/api/cards/verbs \
  -H "Authorization: Bearer YOUR_ACCESS_TOKEN"
```

### Get Books
```bash
curl http://localhost:10000/api/books \
  -H "Authorization: Bearer YOUR_ACCESS_TOKEN"
```

## Development Commands

```bash
# Install dependencies
npm install

# Run in development mode (with auto-reload)
npm run dev

# Run in production mode
npm start

# Run migrations
npm run migrate

# Seed database
npm run seed

# Seed only cards
npm run seed:cards

# Seed only books
npm run seed:books
```

## Environment Variables

Create `.env` file from `.env.example`:

```bash
# Minimum required for local development
DATABASE_URL=postgresql://localhost:5432/yds_local
JWT_SECRET=your-secret-key-here
NODE_ENV=development
PORT=10000
```

## Common Issues

### Issue: "Connection timeout" or "ETIMEDOUT"
**Solution:** Database is not accessible. Either:
- Install PostgreSQL locally
- Use a cloud database (Render, Supabase, etc.)
- Comment out database operations for testing

### Issue: "Module not found"
**Solution:** Run `npm install`

### Issue: "Port already in use"
**Solution:** Change PORT in .env or kill process using port 10000

### Issue: "Seed files not found"
**Solution:** Ensure `fiiller.txt`, `sıfatlar.txt`, `isimler.txt` are in Desktop folder

## Next Steps

1. ✅ Backend structure created
2. ✅ All models and routes implemented
3. ✅ Authentication system ready
4. ⏳ Deploy to Render.com (see DEPLOYMENT.md)
5. ⏳ Create mobile app frontend
6. ⏳ Implement Google Play & Apple Store verification
7. ⏳ Add comprehensive tests

## Resources

- [Express.js Documentation](https://expressjs.com/)
- [Sequelize Documentation](https://sequelize.org/)
- [JWT Documentation](https://jwt.io/)
- [Render Deployment Guide](./DEPLOYMENT.md)

## Support

For questions or issues, check:
- README.md - Full documentation
- DEPLOYMENT.md - Deployment guide
- GitHub Issues - Report bugs
