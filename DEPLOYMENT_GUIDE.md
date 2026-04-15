# 🚀 دليل النشر - صحة Seha

## 📋 قائمة التحقق قبل النشر

- [ ] جميع الاختبارات تمر بنجاح
- [ ] متغيرات البيئة محسَّنة
- [ ] Secrets آمنة (لا تُشارك)
- [ ] Database مهيأة
- [ ] SSL/HTTPS مفعّل
- [ ] CDN مهيأ (اختياري)
- [ ] Monitoring مفعّل
- [ ] Backups مهيأة

---

## 🔙 نشر Backend

### خيار 1: Railway (الموصى به)

#### الخطوات:

1. **إنشاء حساب على Railway**
   - اذهب إلى https://railway.app
   - سجل الدخول بـ GitHub

2. **ربط المشروع**
   ```bash
   npm install -g @railway/cli
   railway login
   railway link
   ```

3. **إضافة متغيرات البيئة**
   ```env
   SUPABASE_URL=your-supabase-url
   SUPABASE_ANON_KEY=your-anon-key
   SUPABASE_SERVICE_ROLE_KEY=your-service-role-key
   JWT_SECRET=your-jwt-secret
   NODE_ENV=production
   PORT=5000
   ```

4. **النشر**
   ```bash
   railway up
   ```

### خيار 2: Heroku

#### الخطوات:

1. **تثبيت Heroku CLI**
   ```bash
   npm install -g heroku
   heroku login
   ```

2. **إنشاء تطبيق**
   ```bash
   cd backend
   heroku create seha-api
   ```

3. **إضافة Environment Variables**
   ```bash
   heroku config:set SUPABASE_URL=your-url
   heroku config:set SUPABASE_ANON_KEY=your-key
   heroku config:set JWT_SECRET=your-secret
   ```

4. **النشر**
   ```bash
   git push heroku main
   ```

### خيار 3: Docker + Cloud Provider

#### بناء Docker Image

```dockerfile
# Dockerfile للـ Backend
FROM node:18-alpine

WORKDIR /app

COPY package*.json ./
RUN npm ci --only=production

COPY . .

EXPOSE 5000

CMD ["npm", "start"]
```

#### بناء وتشغيل

```bash
# بناء الصورة
docker build -t seha-backend .

# تشغيل محلياً
docker run -e SUPABASE_URL=xxx -p 5000:5000 seha-backend

# دفع إلى Docker Hub
docker tag seha-backend username/seha-backend
docker push username/seha-backend
```

---

## 🎨 نشر Frontend

### خيار 1: Vercel (الأفضل لـ Next.js)

#### الخطوات:

1. **تثبيت Vercel CLI**
   ```bash
   npm install -g vercel
   ```

2. **النشر الأول**
   ```bash
   cd frontend
   vercel
   ```

3. **إضافة Environment Variables في Vercel Dashboard**
   ```
   NEXT_PUBLIC_API_URL=your-backend-url
   NEXT_PUBLIC_API_TIMEOUT=30000
   ```

4. **النشر التلقائي**
   - ربط مع GitHub
   - كل push سيُنشر تلقائياً

### خيار 2: Netlify

#### الخطوات:

1. **إنشاء حساب Netlify**
   - اذهب إلى https://netlify.com
   - سجل مع GitHub

2. **ربط المشروع**
   - "New site from Git"
   - اختر Repository
   - اختر branch: `main`

3. **إعدادات الـ Build**
   ```
   Build command: npm run build
   Publish directory: .next
   ```

4. **إضافة Environment Variables**
   - Site settings → Build & deploy
   - Environment → Edit variables

### خيار 3: Docker + Cloud Provider (AWS/GCP/Azure)

#### AWS EC2

```bash
# 1. إنشاء Instance
# 2. الاتصال عبر SSH
# 3. تثبيت Docker
sudo apt update
sudo apt install docker.io
sudo systemctl start docker

# 4. دفع الصورة
docker push your-docker-image

# 5. تشغيل الحاوية
docker run -d -p 80:3000 your-docker-image
```

---

## 📊 Database Setup

### Supabase (الموصى به)

1. **إنشاء Supabase Project**
   - اذهب إلى https://supabase.com
   - إنشاء project جديد
   - نسخ credentials

2. **تشغيل Migrations**
   ```bash
   cd backend
   npm run migrate
   ```

3. **إعداد Security**
   - تفعيل Row Level Security (RLS)
   - إنشاء Policies
   - إعداد Backup

---

## 🔒 إعدادات الأمان

### HTTPS

```bash
# تفعيل SSL في Vercel
# تلقائي ✅

# تفعيل SSL في Heroku
heroku config:set SECURE=true
```

### CORS

```typescript
// في backend/src/app.ts
app.use(cors({
  origin: [
    'https://yourdomain.com',
    'https://www.yourdomain.com'
  ],
  credentials: true,
  optionsSuccessStatus: 200
}))
```

### Rate Limiting

```bash
npm install express-rate-limit
```

```typescript
import rateLimit from 'express-rate-limit'

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100 // limit each IP to 100 requests per windowMs
})

app.use('/api/', limiter)
```

### Secrets Management

```bash
# استخدام .env.production
# لا تضع secrets في الكود!

# في Platform (Vercel/Heroku/Railway):
# استخدم Dashboard لإضافة Secrets
```

---

## 🔍 Monitoring & Logging

### Backend Logging

```bash
npm install winston
```

```typescript
import winston from 'winston'

const logger = winston.createLogger({
  level: 'info',
  format: winston.format.json(),
  transports: [
    new winston.transports.File({ filename: 'error.log', level: 'error' }),
    new winston.transports.File({ filename: 'combined.log' })
  ]
})
```

### Frontend Monitoring

```bash
npm install sentry-next
```

```typescript
// pages/_document.tsx
import * as Sentry from '@sentry/nextjs'

Sentry.init({
  dsn: process.env.NEXT_PUBLIC_SENTRY_DSN,
  environment: process.env.NODE_ENV,
})
```

---

## 🎯 Domain & DNS

### إعداد Domain

```bash
# 1. شراء domain (GoDaddy, Namecheap, etc)
# 2. إضافة في Vercel:
#    - Domains
#    - Add domain
#    - تحديث NS records

# 3. إضافة في الـ Backend provider
```

### DNS Records

```
Type     Name    Value
---      ---     ----
A        @       Vercel IP
CNAME    www     cname.vercel-dns.com
MX       @       mail.yourdomain.com
TXT      @       verification-code
```

---

## ✅ اختبار ما بعد النشر

### Backend Health Check

```bash
curl https://api.yourdomain.com/api/health

# Expected Response:
# { "status": "ok", "timestamp": "2024-01-15T10:30:00Z" }
```

### Frontend Check

```bash
# اختبر من المتصفح
https://yourdomain.com

# تحقق من:
- [ ] الصفحة الرئيسية تحمل بسرعة
- [ ] الروابط تعمل
- [ ] الأشكال توفر
- [ ] لا توجد أخطاء في Console
```

### API Integration Test

```bash
# تجربة تسجيل دخول
curl -X POST https://api.yourdomain.com/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"nin":"1234567890","password":"test123"}'
```

---

## 📈 Performance Optimization

### Frontend

```bash
# تحليل Bundle Size
npm run build
npm install -D webpack-bundle-analyzer

# تحسين الصور
npm install next-image-export-optimizer

# تفعيل Compression
npm install compression
```

### Backend

```bash
# تفعيل Compression
npm install compression

# تفعيل Caching
npm install redis

# تحسين Database
# - إضافة Indexes
# - إعداد Connection Pooling
```

---

## 🔄 Update & Maintenance

### التحديثات الآمنة

```bash
# 1. تحديث Dependencies
npm update
npm audit fix

# 2. الاختبار المحلي
npm test

# 3. Push إلى Staging
git push staging main

# 4. اختبار Staging
# 5. Merge إلى Main
# 6. Auto-deploy إلى Production
```

### Backup Strategy

```bash
# Database Backup
# - اليومي: كل 24 ساعة
# - الأسبوعي: الأحد
# - الشهري: اليوم الأول

# في Supabase:
# - Automatic backups (مفعل افتراضياً)
# - Manual backups عند الحاجة
```

---

## 🆘 Troubleshooting

### Backend لا يستجيب

```bash
# 1. تحقق من الحالة
curl https://api.yourdomain.com/api/health

# 2. تحقق من Logs
vercel logs

# 3. تحقق من البيئة
heroku config

# 4. أعد التشغيل
heroku restart
```

### Database لا تعمل

```bash
# تحقق من الاتصال
SUPABASE_URL=... npm test

# تحقق من Permissions
# - Row Level Security مفعل؟
# - Roles صحيح؟
```

### Frontend بطيء

```bash
# تحليل Performance
lighthouse https://yourdomain.com

# تحقق من:
# - Bundle Size
# - Image Optimization
# - Caching Headers
```

---

## 📞 Emergency Contacts

- **Vercel Support**: https://vercel.com/support
- **Supabase Support**: https://supabase.com/docs
- **GitHub Issues**: https://github.com/6abart-art/Seha/issues

---

## ✨ النشر الناجح!

بعد النشر:
- ✅ تحقق من الصحة الأساسية
- ✅ راقب الأخطاء الأولى
- ✅ احصل على تعليقات المستخدمين
- ✅ كن جاهزاً للتحديثات السريعة

**مبروك! تطبيقك الآن مباشر! 🎉**

---

**صُنع بـ ❤️ بواسطة فريق Seha**

*آخر تحديث: يناير 2024*
