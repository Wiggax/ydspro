# GitHub'a Push Etme Adımları

## ✅ Git Commit Tamamlandı!

Local git repository başarıyla oluşturuldu ve tüm dosyalar commit edildi.

---

## 🔄 Şimdi GitHub'a Push Etmek İçin:

### Adım 1: GitHub'da Yeni Repo Oluştur

1. **GitHub'a git**: https://github.com/new
2. **Repository name**: `yds-backend` (veya istediğiniz isim)
3. **Description**: "YDS Master Backend API - Node.js + Express + PostgreSQL"
4. **Public** veya **Private** seçin
5. **ÖNEMLİ**: "Add README" seçeneğini **SEÇME** (zaten var)
6. **Create repository** butonuna tıkla

### Adım 2: GitHub Repo URL'ini Kopyala

Repo oluşturulduktan sonra, sayfada göreceğiniz URL'yi kopyalayın:
```
https://github.com/YOUR_USERNAME/yds-backend.git
```

### Adım 3: Aşağıdaki Komutları Çalıştır

Terminal'de (yds-backend-new klasöründe):

```bash
# Remote ekle (YOUR_USERNAME yerine kendi kullanıcı adınızı yazın)
git remote add origin https://github.com/YOUR_USERNAME/yds-backend.git

# Branch'i main olarak ayarla
git branch -M main

# Push et
git push -u origin main
```

**VEYA** GitHub CLI kullanıyorsanız:
```bash
gh repo create yds-backend --public --source=. --remote=origin --push
```

---

## 🚀 Push Sonrası: Render'a Deploy

### Adım 1: Render Dashboard'a Git
https://dashboard.render.com/

### Adım 2: New Web Service
1. **New +** → **Web Service**
2. **Connect GitHub repository** (yeni oluşturduğunuz repo'yu seçin)

### Adım 3: Configure
```
Name: yds-master-api
Region: Frankfurt
Branch: main
Root Directory: (boş bırak)
Runtime: Node
Build Command: npm install
Start Command: npm start
Instance Type: Free (veya Starter)
```

### Adım 4: Environment Variables Ekle

**Environment** tab'ında şunları ekle:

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

### Adım 5: Deploy!
**Create Web Service** butonuna tıkla ve bekle (5-10 dakika)

---

## ✅ Deployment Sonrası Test

### Health Check
```bash
curl https://yds-master-api.onrender.com/healthz
```

Beklenen:
```json
{
  "status": "ok",
  "timestamp": "2024-11-24T...",
  "uptime": 123.456
}
```

### Admin Login Test
```bash
curl -X POST https://yds-master-api.onrender.com/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "burakuzunn03@gmail.com",
    "password": "Burak.0303"
  }'
```

Beklenen: Access token ve user bilgileri

### Cards Test
```bash
curl https://yds-master-api.onrender.com/api/cards/verbs?limit=5 \
  -H "Authorization: Bearer YOUR_ACCESS_TOKEN"
```

Beklenen: 5 fiil kartı

---

## 📝 Notlar

- ✅ Git commit tamamlandı
- ⏳ GitHub repo oluşturmanız gerekiyor
- ⏳ Remote ekleyip push etmeniz gerekiyor
- ⏳ Render'da deploy etmeniz gerekiyor

---

## 🆘 Yardım

**Git push hatası alırsanız**:
```bash
# Önce remote'u kontrol edin
git remote -v

# Remote yoksa ekleyin
git remote add origin https://github.com/YOUR_USERNAME/yds-backend.git

# Tekrar push edin
git push -u origin main
```

**GitHub authentication sorunu**:
- Personal Access Token kullanın
- Veya GitHub CLI kullanın: `gh auth login`

---

**Şimdi yapmanız gereken**:
1. GitHub'da repo oluşturun
2. Remote ekleyin
3. Push edin
4. Render'a deploy edin

Başarılar! 🚀
