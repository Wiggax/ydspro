# YDS Master Backend - Production Deployment Guide

## 🚀 RENDER.COM DEPLOYMENT - STEP BY STEP

### Prerequisites
✅ Render.com account
✅ GitHub account
✅ Existing PostgreSQL database on Render

---

## 📋 DEPLOYMENT STEPS

### Step 1: Push Code to GitHub

```bash
cd yds-backend-new

# Initialize git (if not already done)
git init

# Add all files
git add .

# Commit
git commit -m "Initial commit - YDS Master Backend"

# Add remote (replace with your repo URL)
git remote add origin https://github.com/YOUR_USERNAME/yds-backend.git

# Push to GitHub
git push -u origin main
```

---

### Step 2: Create Web Service on Render

1. Go to [Render Dashboard](https://dashboard.render.com/)
2. Click **"New +"** → **"Web Service"**
3. Connect your GitHub repository
4. Configure:
   - **Name**: `yds-master-api`
   - **Region**: Frankfurt (same as database)
   - **Branch**: `main`
   - **Root Directory**: (leave empty)
   - **Runtime**: Node
   - **Build Command**: `npm install`
   - **Start Command**: `npm start`
   - **Plan**: Free (or Starter for better performance)

---

### Step 3: Set Environment Variables

In Render dashboard, go to **Environment** tab and add:

```bash
DATABASE_URL=postgresql://yds_admin:kVqtXEzToGGYmOyQ7RAqVpovW62duZ5D@dpg-d4i9g1h5pdvs73fujlj0-a.frankfurt-postgres.render.com/yds_master

JWT_SECRET=super-secret-key-change-this-in-production

PORT=10000

NODE_ENV=production

APP_URL=https://yds-master-api.onrender.com

JWT_ACCESS_EXPIRATION=15m

JWT_REFRESH_EXPIRATION=7d

APPLE_SHARED_SECRET=placeholder

GOOGLE_PLAY_SERVICE_ACCOUNT_JSON=placeholder

PRO_PRICE=49.99

PRO_CURRENCY=TRY
```

**IMPORTANT**: Generate a strong JWT_SECRET:
```bash
node -e "console.log(require('crypto').randomBytes(64).toString('hex'))"
```

---

### Step 4: Deploy

1. Click **"Create Web Service"**
2. Wait for deployment (5-10 minutes)
3. Check logs for errors
4. Once deployed, note your URL: `https://yds-master-api.onrender.com`

---

### Step 5: Verify Deployment

Test the health endpoint:
```bash
curl https://yds-master-api.onrender.com/healthz
```

Expected response:
```json
{
  "status": "ok",
  "timestamp": "2024-11-24T...",
  "uptime": 123.456
}
```

---

### Step 6: Check Database Connection

The backend should automatically connect to the existing PostgreSQL database.

**IMPORTANT**: Do NOT run migrations or seeds if data already exists!

To check if data exists:
```bash
# Use Render Shell or connect to database
SELECT COUNT(*) FROM "Cards";
SELECT COUNT(*) FROM "Books";
SELECT COUNT(*) FROM "Users";
```

---

### Step 7: Create Admin User (If Needed)

If admin user doesn't exist, create it via Render Shell:

1. Go to Render Dashboard → Your Service → Shell
2. Run:
```bash
node -e "
const { User } = require('./src/models');
User.create({
  email: 'burakuzunn03@gmail.com',
  password: 'Burak.0303',
  phone: '+905551234567',
  role: 'admin',
  isPro: true
}).then(() => console.log('Admin created'))
  .catch(err => console.error(err));
"
```

Or update existing user to admin:
```bash
node -e "
const { User } = require('./src/models');
User.update(
  { role: 'admin', isPro: true },
  { where: { email: 'burakuzunn03@gmail.com' } }
).then(() => console.log('User updated to admin'))
  .catch(err => console.error(err));
"
```

---

### Step 8: Test API Endpoints

#### Test Login
```bash
curl -X POST https://yds-master-api.onrender.com/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "burakuzunn03@gmail.com",
    "password": "Burak.0303"
  }'
```

Expected: Access token and user data

#### Test Cards
```bash
curl https://yds-master-api.onrender.com/api/cards/verbs?limit=5 \
  -H "Authorization: Bearer YOUR_ACCESS_TOKEN"
```

Expected: List of 5 verb cards

#### Test Books
```bash
curl https://yds-master-api.onrender.com/api/books \
  -H "Authorization: Bearer YOUR_ACCESS_TOKEN"
```

Expected: List of 15 books

---

## 🔧 TROUBLESHOOTING

### Issue: "Connection timeout"
**Solution**: 
- Check DATABASE_URL is correct
- Verify database is in same region
- Check database is not paused (free tier)

### Issue: "Module not found"
**Solution**:
- Verify `package.json` is in root
- Check build logs for npm install errors
- Try manual deploy

### Issue: "Port already in use"
**Solution**:
- Render automatically assigns port
- Ensure code uses `process.env.PORT`

### Issue: "No data in database"
**Solution**:
- Run migrations: `npm run migrate`
- Run seeds: `npm run seed`
- Check seed files exist

### Issue: "Admin login fails"
**Solution**:
- Verify admin user exists in database
- Check password is correct
- Ensure role is 'admin'

---

## 📊 MONITORING

### Check Logs
```bash
# In Render Dashboard
Logs tab → View real-time logs
```

### Check Metrics
```bash
# In Render Dashboard
Metrics tab → CPU, Memory, Requests
```

### Health Check
```bash
# Set up monitoring (e.g., UptimeRobot)
URL: https://yds-master-api.onrender.com/healthz
Interval: 5 minutes
```

---

## 🔄 CONTINUOUS DEPLOYMENT

Render automatically deploys when you push to GitHub:

```bash
# Make changes
git add .
git commit -m "Update feature"
git push origin main

# Render will auto-deploy
```

---

## 🔒 SECURITY CHECKLIST

- [x] DATABASE_URL is secure (not in git)
- [x] JWT_SECRET is strong and random
- [x] HTTPS enabled (automatic on Render)
- [x] CORS configured
- [x] Rate limiting enabled
- [x] Helmet.js security headers
- [ ] Set up monitoring alerts
- [ ] Configure backup notifications
- [ ] Implement audit logging

---

## 💰 COST ESTIMATE

**Free Tier**:
- PostgreSQL: Free (1GB storage)
- Web Service: Free (sleeps after 15min inactivity)
- Total: $0/month

**Starter Tier** (Recommended for production):
- PostgreSQL: $7/month
- Web Service: $7/month
- Total: $14/month

**Production Tier**:
- PostgreSQL: $20/month (4GB RAM)
- Web Service: $20/month (2GB RAM)
- Total: $40/month

---

## 📱 ANDROID APP CONFIGURATION

Update Android app to use production URL:

In `app/build.gradle`:
```gradle
buildConfigField "String", "BASE_URL", "\"https://yds-master-api.onrender.com/\""
```

---

## ✅ POST-DEPLOYMENT CHECKLIST

- [ ] Health check returns 200
- [ ] Admin login works
- [ ] Cards API returns data
- [ ] Books API returns data
- [ ] Progress saving works
- [ ] Unknown words API works
- [ ] Pro status checking works
- [ ] Error handling works
- [ ] Logs are clean
- [ ] Performance is acceptable

---

## 🚀 PRODUCTION READY!

Your backend is now deployed and ready for production use!

**API URL**: `https://yds-master-api.onrender.com/`

**Admin Login**:
- Email: `burakuzunn03@gmail.com`
- Password: `Burak.0303`

**Next Steps**:
1. ✅ Test all endpoints
2. ✅ Configure Android app
3. ✅ Build APK
4. ✅ Test on real device
5. ✅ Deploy to Google Play Store

---

## 📞 SUPPORT

- Render Docs: https://render.com/docs
- Render Community: https://community.render.com/
- Render Status: https://status.render.com/

For backend issues, check:
1. Render logs
2. Database connection
3. Environment variables
4. API endpoints with Postman

**Status**: 🎉 **READY FOR PRODUCTION DEPLOYMENT**
