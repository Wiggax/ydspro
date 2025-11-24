# 🚀 Render.com Deployment - Mevcut Service Güncelleme

## 📋 Mevcut Service Bilgileri

**Service URL**: https://yds-master-api.onrender.com
**Service ID**: srv-d4i9uo3qkflc73bms180
**Database**: Mevcut PostgreSQL (veri korunacak)

---

## ✅ DEPLOYMENT ADIMLARI

### Adım 1: GitHub'a Push (Eğer henüz yapmadıysanız)

```bash
cd c:\Users\Burak\Desktop\yds-backend-new

# Remote ekle (kendi GitHub repo URL'inizi kullanın)
git remote add origin https://github.com/YOUR_USERNAME/yds-backend.git

# Branch'i main yap
git branch -M main

# Push et
git push -u origin main
```

---

### Adım 2: Render Dashboard'da Service'i Güncelle

1. **Render Dashboard'a git**: https://dashboard.render.com/
2. **Mevcut service'i bul**: `yds-master-api` (srv-d4i9uo3qkflc73bms180)
3. **Settings** tab'ına tıkla

---

### Adım 3: GitHub Repository Bağla

**Settings → Build & Deploy** bölümünde:

1. **Repository** kısmında **Connect** veya **Change** butonuna tıkla
2. Yeni oluşturduğunuz GitHub repo'yu seçin
3. **Branch**: `main` olarak ayarlayın
4. **Root Directory**: Boş bırakın
5. **Build Command**: `npm install`
6. **Start Command**: `npm start`

---

### Adım 4: Environment Variables Kontrol

**Settings → Environment** tab'ında şunların olduğundan emin olun:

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

**Eksik olanları ekleyin!**

---

### Adım 5: Manuel Deploy Tetikle

1. **Manual Deploy** tab'ına git
2. **Deploy latest commit** butonuna tıkla
3. **Deploy** işleminin başlamasını bekle

**VEYA**

Settings'te **Auto-Deploy** açıksa, GitHub'a push yaptığınızda otomatik deploy olacak.

---

### Adım 6: Deployment Loglarını İzle

**Logs** tab'ında deployment sürecini izleyin:

✅ Görmek istediğiniz:
```
==> Downloading cache...
==> Installing dependencies...
npm install
==> Building...
==> Starting server...
🚀 Server running on port 10000
✅ Database connection established successfully
```

❌ Hata alırsanız:
- Environment variables'ı kontrol edin
- package.json'ın doğru olduğundan emin olun
- Database URL'in doğru olduğunu kontrol edin

---

### Adım 7: Deployment Tamamlandıktan Sonra Test

#### Health Check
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

#### Admin Login Test
```bash
curl -X POST https://yds-master-api.onrender.com/api/auth/login \
  -H "Content-Type: application/json" \
  -d "{\"email\":\"burakuzunn03@gmail.com\",\"password\":\"Burak.0303\"}"
```

#### Cards Test
```bash
curl "https://yds-master-api.onrender.com/api/cards/verbs?limit=5" \
  -H "Authorization: Bearer YOUR_ACCESS_TOKEN"
```

---

## 🔧 SORUN GİDERME

### "Build failed"
**Çözüm**:
- `package.json` dosyasının root'ta olduğundan emin olun
- `npm install` komutunun çalıştığını kontrol edin
- Logs'ta hata mesajını okuyun

### "Application failed to respond"
**Çözüm**:
- `PORT` environment variable'ının `10000` olduğunu kontrol edin
- `src/server.js` dosyasında `process.env.PORT` kullanıldığından emin olun
- Database bağlantısını kontrol edin

### "Database connection failed"
**Çözüm**:
- `DATABASE_URL` environment variable'ının doğru olduğunu kontrol edin
- Database'in aynı region'da (Frankfurt) olduğunu kontrol edin
- Database'in aktif olduğunu kontrol edin

### "Module not found"
**Çözüm**:
- `package.json` dependencies'lerini kontrol edin
- Build command'ın `npm install` olduğundan emin olun
- Cache'i temizleyip tekrar deploy edin

---

## 📊 DEPLOYMENT SONRASI KONTROLLER

- [ ] Health check endpoint çalışıyor
- [ ] Admin login başarılı
- [ ] Cards API veri döndürüyor
- [ ] Books API veri döndürüyor
- [ ] Database bağlantısı çalışıyor
- [ ] Loglar temiz (hata yok)
- [ ] Response süreleri normal

---

## 🎯 ÖNEMLİ NOTLAR

### ⚠️ VERİ KORUMA
- **ASLA** `npm run seed` komutunu production'da çalıştırmayın!
- Mevcut database verisi korunacak
- Migration'lar otomatik çalışmayacak (manuel kontrol edin)

### 🔄 AUTO-DEPLOY
Settings'te Auto-Deploy açıksa:
- GitHub'a her push'ta otomatik deploy olur
- Branch: `main` olmalı
- Deployment ~5-10 dakika sürer

### 💰 MALIYET
- Free tier: 15 dakika inaktiviteden sonra uyur
- Starter tier ($7/ay): Her zaman aktif
- İlk istek yavaş olabilir (cold start)

---

## ✅ BAŞARILI DEPLOYMENT KONTROLÜ

Deployment başarılı ise:
1. ✅ Service status: "Live" (yeşil)
2. ✅ Latest deploy: "Deploy live" (yeşil tik)
3. ✅ Logs: Hata yok
4. ✅ Health check: 200 OK
5. ✅ API endpoints: Çalışıyor

---

## 🚀 SONRAKI ADIMLAR

Deployment başarılı olduktan sonra:

1. **Android App'i Güncelle**:
   - `app/build.gradle` dosyasında BASE_URL'in doğru olduğunu kontrol edin
   - APK build edin
   - Test edin

2. **Monitoring Kur**:
   - UptimeRobot veya benzeri servis
   - Health check endpoint'i izleyin
   - Downtime alert'leri ayarlayın

3. **Backup Stratejisi**:
   - Database backup'larını kontrol edin
   - Render otomatik backup yapıyor
   - Manuel backup almayı düşünün

---

## 📞 YARDIM

Sorun yaşarsanız:
1. Render Logs'u kontrol edin
2. Environment variables'ı doğrulayın
3. Database bağlantısını test edin
4. GitHub repo'nun doğru olduğunu kontrol edin

**Render Support**:
- Docs: https://render.com/docs
- Community: https://community.render.com/
- Status: https://status.render.com/

---

**ŞİMDİ YAPMANIZ GEREKEN**:

1. ✅ GitHub'a push edin (eğer yapmadıysanız)
2. ✅ Render Dashboard'da service'i bulun
3. ✅ GitHub repo'yu bağlayın
4. ✅ Environment variables'ı kontrol edin
5. ✅ Manuel deploy tetikleyin
6. ✅ Logs'u izleyin
7. ✅ Test edin!

**Başarılar!** 🎉
