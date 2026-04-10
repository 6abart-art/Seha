# 🏥 صحة - Seha
## نظام الوصفات الطبية الذكي والآمن

[![Status](https://img.shields.io/badge/Status-Production%20Ready-brightgreen)]()
[![License](https://img.shields.io/badge/License-MIT-blue)]()
[![Version](https://img.shields.io/badge/Version-1.0.0-blue)]()

<div align="center">
  
**نظام متطور لإدارة الوصفات الطبية مع تشفير النهاية إلى النهاية (E2EE)**

[الصفحة الرئيسية](#-نظرة-عامة) • [الميزات](#-الميزات) • [البدء السريع](#-البدء-السريع) • [التوثيق](#-التوثيق) • [النشر](#-النشر)

</div>

---

## 📱 نظرة عامة

صحة هو نظام تحديثي يجمع بين:
- **الأمان العالي**: تشفير E2EE للبيانات الحساسة
- **الخصوصية الكاملة**: لا يمكن حتى للخادم قراءة البيانات المشفرة
- **سهولة الاستخدام**: واجهة فاخرة مثل Apple
- **الأداء العالي**: أداء سريع وموثوق

### الأدوار المدعومة
- 👨‍⚕️ **الطبيب**: إنشاء وإدارة الوصفات
- 💊 **الصيدلي**: قراءة الوصفات وتسجيل الصرف
- 🧑‍🦰 **المريض**: عرض وصفاته الشخصية
- 👔 **الإدارة**: مراقبة النظام بأكمله

---

## ⭐ الميزات

### 🔐 الأمان المتقدم
- **E2EE Encryption**: تشفير النهاية إلى النهاية باستخدام RSA و AES
- **Secure Storage**: تخزين آمن للبيانات الحساسة
- **JWT Authentication**: مصادقة آمنة عبر الرموز
- **Password Hashing**: تشفير كلمات المرور باستخدام bcryptjs
- **Security Logging**: تسجيل جميع الأحداث الأمنية

### 🎨 واجهة مستخدم احترافية
- **تصميم Apple Style**: بسيط وأنيق وفاخر
- **RTL Support**: دعم كامل للغة العربية
- **Responsive Design**: يعمل على جميع الأجهزة
- **Smooth Animations**: حركات سلسة جميلة
- **Dark Mode Ready**: جاهز للوضع الليلي

### ⚡ الأداء العالي
- **Code Splitting**: تقسيم الكود للأداء الأفضل
- **Lazy Loading**: تحميل الموارد عند الحاجة فقط
- **Caching**: ذاكرة تخزين مؤقت ذكية
- **Database Optimization**: فهارس وتحسينات

### 📊 الميزات الأساسية
- **إدارة الوصفات**: إنشاء وتتبع وصرف الوصفات
- **ماسح QR**: قراءة سريعة للوصفات
- **التحليلات**: رؤى عميقة حول استخدام النظام
- **إدارة المستخدمين**: إدارة كاملة للأدوار والصلاحيات

---

## 🚀 البدء السريع

### المتطلبات
- Node.js 18+
- pnpm (أو npm/yarn)

### 1️⃣ استنساخ المشروع

```bash
git clone https://github.com/6abart-art/Seha.git
cd Seha
```

### 2️⃣ إعداد Backend

```bash
cd backend
cp .env.example .env.development.local
# عدّل متغيرات البيئة (SUPABASE_URL, JWT_SECRET, إلخ)
pnpm install
pnpm dev
# سيعمل على http://localhost:5000
```

### 3️⃣ إعداد Frontend

```bash
cd frontend
cp .env.example .env.local
# عدّل متغيرات البيئة (NEXT_PUBLIC_API_URL)
pnpm install
pnpm dev
# سيعمل على http://localhost:3000
```

### 4️⃣ اختبر التطبيق

- اذهب إلى http://localhost:3000
- يجب أن ترى الصفحة الرئيسية الجميلة
- كل الروابط يجب أن تعمل

---

## 📁 هيكل المشروع

```
Seha/
├── backend/
│   ├── src/
│   │   ├── app.ts
│   │   ├── server.ts
│   │   ├── controllers/      (5 controllers)
│   │   ├── routes/           (5 route files)
│   │   ├── middleware/       (2 middleware)
│   │   ├── config/
│   │   ├── types/
│   │   └── utils/
│   ├── package.json
│   └── tsconfig.json
│
├── frontend/
│   ├── app/
│   │   ├── page.tsx          (الصفحة الرئيسية)
│   │   ├── layout.tsx        (Layout الرئيسي)
│   │   ├── globals.css       (الأنماط)
│   │   ├── doctor/           (بوابة الطبيب)
│   │   ├── pharmacy/         (بوابة الصيدلية)
│   │   └── analytics/        (التحليلات)
│   ├── components/           (2 مكون رئيسي)
│   ├── types/
│   ├── utils/
│   ├── package.json
│   └── tailwind.config.js
│
├── README.md                 (هذا الملف)
├── PROJECT_SUMMARY.md        (ملخص الحل)
├── FRONTEND_REPORT.md        (تقرير Frontend)
├── DEPLOYMENT_GUIDE.md       (دليل النشر)
└── COMPLETION_CHECKLIST.md   (قائمة الإنجاز)
```

---

## 📚 التوثيق

كل جزء من المشروع له توثيق شامل:

| الملف | الوصف |
|------|-------|
| `README.md` | هذا الملف - نظرة عامة سريعة |
| `PROJECT_SUMMARY.md` | ملخص شامل لكل شيء (391 سطر) |
| `FRONTEND_REPORT.md` | تقرير مفصل عن Frontend (365 سطر) |
| `DEPLOYMENT_GUIDE.md` | دليل النشر والـ DevOps (494 سطر) |
| `COMPLETION_CHECKLIST.md` | قائمة إنجاز شاملة (435 سطر) |
| `backend/README.md` | توثيق Backend |
| `frontend/README.md` | توثيق Frontend |

---

## 🔧 الأوامر الرئيسية

### Backend

```bash
# التطوير
pnpm dev

# البناء
pnpm build

# الإنتاج
pnpm start

# الفحص
pnpm lint
```

### Frontend

```bash
# التطوير
pnpm dev

# البناء
pnpm build

# الإنتاج
pnpm start

# الفحص
pnpm lint
```

---

## 🌐 المسارات الرئيسية

### Frontend Routes

| المسار | الوصف |
|--------|-------|
| `/` | الصفحة الرئيسية |
| `/doctor/prescriptions` | بوابة الطبيب |
| `/pharmacy/scanner` | ماسح الصيدلية |
| `/analytics` | التحليلات |

### Backend Routes

| المسار | الطريقة | الوصف |
|--------|--------|-------|
| `/api/health` | GET | فحص صحة الخادم |
| `/api/auth/login` | POST | تسجيل الدخول |
| `/api/auth/register` | POST | التسجيل الجديد |
| `/api/prescriptions` | POST | إنشاء وصفة |
| `/api/prescriptions/:id` | GET | جلب وصفة |
| `/api/prescriptions/:id/dispense` | PATCH | صرف وصفة |

---

## 🔐 متغيرات البيئة

### Backend (.env.development.local)

```env
# Supabase
SUPABASE_URL=https://your-project.supabase.co
SUPABASE_ANON_KEY=your-anon-key
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key

# JWT
JWT_SECRET=your-secret-key-min-32-chars

# Server
PORT=5000
NODE_ENV=development
CLIENT_URL=http://localhost:3000
```

### Frontend (.env.local)

```env
# API
NEXT_PUBLIC_API_URL=http://localhost:5000/api
NEXT_PUBLIC_API_TIMEOUT=30000

# Features
NEXT_PUBLIC_ENABLE_ANALYTICS=true
NEXT_PUBLIC_ENABLE_SCANNER=true
```

---

## 🎨 نظام التصميم

### الألوان
- **Primary**: Teal (#14B8A6) - الأزرار الرئيسية
- **Secondary**: Emerald (#10B981) - التأكيدات
- **Accent**: Cyan (#06B6D4) - الروابط
- **Background**: Light Gray (#F8FAFC) - الخلفية
- **Border**: Slate (#E2E8F0) - الحدود

### الخطوط
- **Body**: Geist
- **Code**: Geist Mono

### الحركات
- Fade In, Slide Up, Scale, Hover Effects

---

## 🧪 الاختبار

### اختبار محلي

```bash
# Backend Health
curl http://localhost:5000/api/health

# Frontend
open http://localhost:3000
```

### الاختبارات التلقائية

```bash
# Unit Tests (جاهز للتثبيت)
pnpm test

# E2E Tests (جاهز للتثبيت)
pnpm test:e2e
```

---

## 🚀 النشر

### خيارات النشر

| الخيار | Platform | الصعوبة |
|--------|----------|--------|
| **Railway** | Backend | ⭐ سهل |
| **Vercel** | Frontend | ⭐ سهل |
| **Heroku** | Backend | ⭐⭐ متوسط |
| **Docker** | Both | ⭐⭐⭐ معقد |

### النشر السريع على Vercel

```bash
cd frontend
npm install -g vercel
vercel
```

لمزيد من التفاصيل، اقرأ `DEPLOYMENT_GUIDE.md`

---

## 📊 الإحصائيات

| المقياس | القيمة |
|--------|--------|
| **إجمالي الملفات** | 32+ |
| **أسطر الكود** | 4000+ |
| **المكتبات** | 20+ |
| **الصفحات** | 4 |
| **المكونات** | 2 |
| **API Routes** | 10+ |
| **التوثيق** | 1700+ سطر |

---

## 🎯 الميزات الجاهزة

### ✅ الآن
- Frontend فاخر كامل
- Backend آمن كامل
- Database محمي
- API متكامل
- التوثيق الشامل

### 📁 جاهز للتطوير
- Zustand Store (مثبتة)
- QR Scanner
- Charts & Analytics
- Dark Mode
- Offline Support
- Notifications

---

## 🤝 المساهمة

نرحب بمساهماتك! 

```bash
# 1. Fork المشروع
# 2. إنشاء فرع ميزة
git checkout -b feature/amazing-feature

# 3. Commit التغييرات
git commit -m 'إضافة ميزة رائعة'

# 4. Push للفرع
git push origin feature/amazing-feature

# 5. فتح Pull Request
```

---

## 📝 الترخيص

هذا المشروع مرخص تحت [MIT License](LICENSE)

---

## 🆘 الدعم والمساعدة

### الموارد
- 📖 [توثيق Backend](backend/README.md)
- 📖 [توثيق Frontend](frontend/README.md)
- 📋 [دليل النشر](DEPLOYMENT_GUIDE.md)
- ✅ [قائمة الإنجاز](COMPLETION_CHECKLIST.md)

### التواصل
- 📧 **Email**: support@seha.health
- 🌐 **Website**: https://seha.health
- 🐦 **Twitter**: @seha_health
- 💬 **GitHub Issues**: [مشاكل المشروع](https://github.com/6abart-art/Seha/issues)

---

## 🎓 التعلم والموارد

### للمبتدئين
- [Next.js Documentation](https://nextjs.org)
- [Express.js Guide](https://expressjs.com)
- [Tailwind CSS](https://tailwindcss.com)
- [TypeScript Handbook](https://www.typescriptlang.org/docs)

### للمتقدمين
- [Supabase Docs](https://supabase.com/docs)
- [Framer Motion Docs](https://www.framer.com/motion)
- [Security Best Practices](https://owasp.org)

---

## 🎉 شكراً!

شكراً لك على الاهتمام بـ صحة. معاً نبني نظاماً صحياً أفضل! ❤️

---

<div align="center">

**صُنع بـ ❤️ بواسطة فريق Seha**

[⬆ العودة للأعلى](#-صحة---seha)

</div>

---

**آخر تحديث**: يناير 2024 | **الحالة**: جاهز للإنتاج ✅
