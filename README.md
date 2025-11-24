# YDS Master Backend API

Production-ready backend system for YDS (Academic English) preparation application.

## 🚀 Features

- **Authentication & Authorization**
  - JWT-based authentication with access & refresh tokens
  - Role-based access control (Admin/User)
  - Secure password hashing with bcrypt

- **Flashcard System**
  - 1000+ verbs, adjectives, and nouns
  - User progress tracking per section
  - "Pass" functionality to skip cards
  - Score tracking

- **Academic Books**
  - 15 pre-loaded academic books
  - Word lookup functionality
  - Pro user access required

- **Unknown Words**
  - Save unknown words with context
  - Track words by book
  - Personal vocabulary list

- **Pro Subscription**
  - Monthly subscription (49.99₺)
  - Google Play & Apple Store verification (placeholders)
  - Manual Pro grant/revoke by admin

- **Admin Panel**
  - User management (CRUD, soft delete, restore)
  - Card management
  - Book management
  - Pro status management
  - Statistics dashboard

## 📋 Prerequisites

- Node.js 18+ 
- PostgreSQL database
- npm or yarn

## 🛠️ Installation

1. **Clone or navigate to the project:**
   ```bash
   cd yds-backend-new
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Configure environment variables:**
   
   Copy `.env.example` to `.env` and update values:
   ```bash
   cp .env.example .env
   ```

4. **Run database migrations:**
   ```bash
   npm run migrate
   ```

5. **Seed the database:**
   ```bash
   npm run seed
   ```
   
   Or seed individually:
   ```bash
   npm run seed:cards
   npm run seed:books
   ```

## 🏃 Running the Application

**Development:**
```bash
npm run dev
```

**Production:**
```bash
npm start
```

The server will start on `http://localhost:10000` (or the PORT specified in .env)

## 📡 API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login
- `POST /api/auth/refresh` - Refresh access token
- `POST /api/auth/logout` - Logout
- `GET /api/auth/me` - Get current user

### Cards
- `GET /api/cards/:section` - Get cards by section (verbs/adjectives/nouns)
- `GET /api/cards/:section/:orderIndex` - Get specific card
- `GET /api/cards/:section/progress/me` - Get user progress
- `POST /api/cards/:section/progress` - Update user progress
- `GET /api/cards/progress/all` - Get all user progress

### Books
- `GET /api/books` - Get all books (list)
- `GET /api/books/:id` - Get book content (Pro required)
- `GET /api/books/:id/word-meaning` - Get word meaning (Pro required)

### Unknown Words
- `GET /api/unknown-words` - Get user's unknown words
- `POST /api/unknown-words` - Add unknown word
- `DELETE /api/unknown-words/:id` - Delete unknown word
- `GET /api/unknown-words/stats` - Get statistics

### Purchases
- `GET /api/purchases/my-purchases` - Get user's purchases
- `POST /api/purchases/verify` - Verify purchase receipt
- `GET /api/purchases/pro-status` - Check Pro status

### Admin (Admin role required)
- `GET /api/admin/users` - Get all users
- `GET /api/admin/users/:id` - Get user details
- `POST /api/admin/users` - Create user
- `PUT /api/admin/users/:id` - Update user
- `DELETE /api/admin/users/:id` - Soft delete user
- `POST /api/admin/users/:id/restore` - Restore deleted user
- `POST /api/admin/users/:id/grant-pro` - Grant Pro status
- `POST /api/admin/users/:id/revoke-pro` - Revoke Pro status
- `POST /api/admin/cards` - Create card
- `PUT /api/admin/cards/:id` - Update card
- `DELETE /api/admin/cards/:id` - Delete card
- `POST /api/admin/books` - Create book
- `PUT /api/admin/books/:id` - Update book
- `DELETE /api/admin/books/:id` - Delete book
- `GET /api/admin/stats` - Get statistics

### Health Check
- `GET /healthz` - Health check endpoint

## 🗄️ Database Schema

### Tables
- **users** - User accounts with authentication
- **refresh_tokens** - JWT refresh tokens
- **cards** - Flashcards (verbs, adjectives, nouns)
- **user_progress** - User progress per section
- **unknown_words** - User's saved unknown words
- **books** - Academic books
- **purchases** - Pro subscription purchases

## 🚢 Deployment to Render.com

1. **Create PostgreSQL Database on Render:**
   - Database name: `yds_master`
   - Note the internal and external URLs

2. **Create Web Service on Render:**
   - Build Command: `npm install && npm run build`
   - Start Command: `npm run start`
   - Node Version: 22.x

3. **Set Environment Variables:**
   ```
   DATABASE_URL=<your-render-postgres-external-url>
   JWT_SECRET=<strong-random-secret>
   PORT=10000
   NODE_ENV=production
   APP_URL=https://yds-master-api.onrender.com
   APPLE_SHARED_SECRET=<your-apple-secret>
   GOOGLE_PLAY_SERVICE_ACCOUNT_JSON=<your-google-json>
   ```

4. **Deploy:**
   - Push to GitHub
   - Connect Render to your repository
   - Render will auto-deploy

5. **Run Migrations & Seeds:**
   After first deployment, run via Render shell:
   ```bash
   npm run migrate
   npm run seed
   ```

## 🔐 Security Features

- Helmet.js for security headers
- CORS configuration
- Rate limiting (100 requests per 15 minutes)
- JWT token expiration
- Password hashing with bcrypt
- SQL injection protection (Sequelize ORM)
- Input validation with Joi

## 📝 Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `DATABASE_URL` | PostgreSQL connection string | Required |
| `JWT_SECRET` | Secret key for JWT signing | Required |
| `PORT` | Server port | 10000 |
| `NODE_ENV` | Environment (development/production) | development |
| `APP_URL` | Application URL | http://localhost:10000 |
| `JWT_ACCESS_EXPIRATION` | Access token expiration | 15m |
| `JWT_REFRESH_EXPIRATION` | Refresh token expiration | 7d |
| `APPLE_SHARED_SECRET` | Apple Store shared secret | - |
| `GOOGLE_PLAY_SERVICE_ACCOUNT_JSON` | Google Play service account | - |
| `PRO_PRICE` | Pro subscription price | 49.99 |
| `PRO_CURRENCY` | Currency | TRY |

## 🧪 Testing

Health check:
```bash
curl http://localhost:10000/healthz
```

Register user:
```bash
curl -X POST http://localhost:10000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"password123","phone":"+905551234567"}'
```

## 📚 Data Sources

The application seeds data from three text files:
- `fiiller.txt` - 1000 most common verbs
- `sıfatlar.txt` - 1000 most common adjectives
- `isimler.txt` - 1000 most common nouns

Each line format: `number. english - turkish - synonym - example sentence`

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Create a Pull Request

## 📄 License

MIT License

## 👨‍💻 Author

YDS Master Team

## 🐛 Known Issues / TODO

- [ ] Implement actual Google Play receipt verification
- [ ] Implement actual Apple Store receipt verification
- [ ] Add dictionary API integration for word meanings
- [ ] Add email verification
- [ ] Add password reset functionality
- [ ] Add pagination for all list endpoints
- [ ] Add comprehensive unit tests
- [ ] Add API documentation (Swagger/OpenAPI)
- [ ] Add logging service integration
- [ ] Add monitoring and analytics

## 📞 Support

For issues and questions, please open an issue on GitHub.
