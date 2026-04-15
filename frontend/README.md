# صحة - Seha Frontend

نظام إدارة الوصفات الطبية الذكي والآمن - واجهة أمامية حديثة وفاخرة.

## 🎯 نظرة عامة

صحة هو نظام متطور لإدارة الوصفات الطبية مع تشفير النهاية إلى النهاية (E2EE)، يوفر الأمان والخصوصية الكاملة لبيانات المرضى والأطباء والصيدليات.

## 🛠️ التقنيات المستخدمة

- **Next.js 14** - Framework React حديث
- **TypeScript** - لغة برمجة موثوقة وآمنة
- **Tailwind CSS** - تصميم حديث وسريع
- **Framer Motion** - حركات وتأثيرات سلسة
- **RTL Support** - دعم اللغة العربية

## 📦 المتطلبات

- Node.js 18+
- pnpm (أو npm/yarn)

## 🚀 البدء السريع

### 1. تثبيت المكتبات

```bash
cd frontend
pnpm install
```

### 2. إعداد متغيرات البيئة

```bash
cp .env.example .env.local
```

ثم عدّل `.env.local` حسب احتياجاتك:

```env
NEXT_PUBLIC_API_URL=http://localhost:5000/api
```

### 3. تشغيل خادم التطوير

```bash
pnpm dev
```

يمكنك الآن زيارة التطبيق على: http://localhost:3000

## 📁 بنية المشروع

```
frontend/
├── app/
│   ├── layout.tsx              # Layout الرئيسي
│   ├── page.tsx                # الصفحة الرئيسية
│   ├── globals.css             # أنماط عامة
│   ├── doctor/
│   │   └── prescriptions/      # بوابة الطبيب
│   ├── pharmacy/
│   │   └── scanner/            # ماسح الصيدلية
│   └── analytics/              # التحليلات
├── components/
│   ├── navbar.tsx              # شريط التنقل
│   └── service-card.tsx        # بطاقات الخدمات
├── utils/                      # دوال مساعدة
├── hooks/                      # React Hooks مخصصة
├── types/                      # تعريفات TypeScript
├── public/                     # الملفات الثابتة
├── next.config.js              # إعدادات Next.js
├── tailwind.config.js          # إعدادات Tailwind
├── tsconfig.json               # إعدادات TypeScript
└── package.json                # المكتبات والإعدادات
```

## 🎨 نظام التصميم

### الألوان

- **الأساسي**: Teal (#14B8A6)
- **الثانوي**: Emerald (#10B981)
- **التركيز**: Cyan (#06B6D4)
- **الخلفية**: Light Gray (#F8FAFC)

### الخطوط

- **الرئيسية**: Geist
- **الكود**: Geist Mono

## 📱 الصفحات

### 1. الرئيسية (/)
- عرض الخدمات الرئيسية
- شرح المميزات
- دعوة للعمل (CTA)

### 2. بوابة الطبيب (/doctor/prescriptions)
- إدارة الوصفات الطبية
- عرض الوصفات المكتملة والمعلقة
- إنشاء وصفات جديدة

### 3. ماسح الصيدلية (/pharmacy/scanner)
- قراءة رموز QR
- معالجة الوصفات
- تحديث حالة الصرف

### 4. التحليلات (/analytics)
- إحصائيات شاملة
- رسوم بيانية توضيحية
- متابعة الأداء

## 🔒 الأمان

- تشفير النهاية إلى النهاية (E2EE)
- بيانات آمنة على الخادم
- دعم HTTPS
- Secure headers مع Helmet

## 🚢 النشر

### على Vercel (موصى به)

```bash
# تثبيت Vercel CLI
npm i -g vercel

# النشر
vercel
```

### Docker

```bash
# بناء الصورة
docker build -t seha-frontend .

# تشغيل الحاوية
docker run -p 3000:3000 seha-frontend
```

## 📝 الإعدادات المهمة

### Next.js

- **Internationalization**: دعم RTL للعربية
- **Image Optimization**: تحسين الصور تلقائياً
- **Code Splitting**: تقسيم الكود للأداء الأفضل

### Tailwind CSS

- **Dark Mode**: دعم الوضع الليلي
- **Custom Colors**: ألوان مخصصة للعلامة التجارية
- **RTL**: دعم كامل للنصوص من اليمين إلى اليسار

## 🤝 المساهمة

نرحب بمساهماتك! الرجاء:

1. Fork المشروع
2. إنشاء فرع للميزة (`git checkout -b feature/amazing-feature`)
3. Commit التغييرات (`git commit -m 'إضافة ميزة رائعة'`)
4. Push للفرع (`git push origin feature/amazing-feature`)
5. فتح Pull Request

## 📄 الترخيص

هذا المشروع مرخص تحت MIT License.

## 📧 التواصل

- البريد الإلكتروني: support@seha.health
- الموقع: https://seha.health
- تويتر: @seha_health

---

صُنع بـ ❤️ بواسطة فريق صحة
