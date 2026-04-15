'use client'

import { motion } from 'framer-motion'
import { Navbar } from '@/components/navbar'
import { ServiceCard } from '@/components/service-card'

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.3,
    },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5 },
  },
}

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <Navbar />

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 md:pt-40 md:pb-32">
        <div className="container max-w-5xl">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="text-center"
          >
            {/* Badge */}
            <motion.div
              variants={itemVariants}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-8"
            >
              <span className="w-2 h-2 rounded-full bg-primary" />
              <span className="text-sm font-medium text-primary">
                الجيل الجديد من الصحة الرقمية
              </span>
            </motion.div>

            {/* Main Heading */}
            <motion.h1
              variants={itemVariants}
              className="text-4xl md:text-6xl lg:text-7xl font-bold text-foreground mb-6 leading-tight text-balance"
            >
              نظام الوصفات الطبية <br />
              <span className="bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
                الذكي والآمن
              </span>
            </motion.h1>

            {/* Description */}
            <motion.p
              variants={itemVariants}
              className="text-lg md:text-xl text-muted-foreground mb-10 max-w-2xl mx-auto leading-relaxed"
            >
              صحة هو نظام متطور لإدارة الوصفات الطبية مع تشفير النهاية إلى النهاية،
              يوفر الأمان والخصوصية الكاملة لبيانات المرضى والأطباء والصيدليات.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              variants={itemVariants}
              className="flex flex-col sm:flex-row gap-4 justify-center mb-16"
            >
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 bg-primary text-primary-foreground rounded-xl font-semibold transition-smooth hover:opacity-90 shadow-lg hover:shadow-xl"
              >
                ابدأ الآن
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 border border-border text-foreground rounded-xl font-semibold transition-smooth hover:bg-muted"
              >
                اعرف المزيد
              </motion.button>
            </motion.div>

            {/* Floating Stats */}
            <motion.div
              variants={itemVariants}
              className="grid grid-cols-3 gap-4 md:gap-8 max-w-3xl mx-auto"
            >
              {[
                { number: '100K+', label: 'مستخدم نشط' },
                { number: '99.9%', label: 'معدل الأمان' },
                { number: '24/7', label: 'الدعم الفني' },
              ].map((stat, index) => (
                <motion.div
                  key={index}
                  whileHover={{ y: -5 }}
                  className="text-center p-4 rounded-xl bg-card border border-border hover:border-primary/30 transition-colors"
                >
                  <div className="text-2xl md:text-3xl font-bold text-primary">
                    {stat.number}
                  </div>
                  <div className="text-xs md:text-sm text-muted-foreground mt-2">
                    {stat.label}
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 md:py-32 px-4 bg-muted/30">
        <div className="container">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="mb-16 text-center"
          >
            <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-4">
              خدماتنا الرئيسية
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              حل شامل لجميع احتياجاتك الصحية الرقمية
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
            <ServiceCard
              icon="👨‍⚕️"
              title="بوابة الطبيب"
              description="إنشاء وإدارة الوصفات الطبية بسهولة مع تشفير آمن كامل للبيانات الحساسة"
              href="/doctor/prescriptions"
              gradient="from-blue-500 to-cyan-500"
              index={0}
            />
            <ServiceCard
              icon="💊"
              title="ماسح الصيدلية"
              description="قراءة الوصفات بسهولة عبر QR code والتحقق من صحتها بشكل آني"
              href="/pharmacy/scanner"
              gradient="from-emerald-500 to-teal-500"
              index={1}
            />
            <ServiceCard
              icon="📊"
              title="التحليلات والإحصائيات"
              description="متابعة البيانات والإحصائيات الشاملة مع رؤى عميقة"
              href="/analytics"
              gradient="from-purple-500 to-pink-500"
              index={2}
            />
            <ServiceCard
              icon="🔒"
              title="الأمان والخصوصية"
              description="تشفير النهاية إلى النهاية مع أعلى معايير الحماية الدولية"
              href="#security"
              gradient="from-red-500 to-orange-500"
              index={3}
            />
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 md:py-32 px-4">
        <div className="container">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-4">
              المميزات الرئيسية
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              تقنيات متقدمة لضمان الأمان والكفاءة
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: '🔐',
                title: 'E2EE Encryption',
                description: 'تشفير النهاية إلى النهاية لحماية جميع البيانات',
              },
              {
                icon: '⚡',
                title: 'الأداء العالي',
                description: 'سرعة فائقة مع معالجة البيانات بكفاءة عالية',
              },
              {
                icon: '✅',
                title: 'التوافقية',
                description: 'يعمل مع جميع الأجهزة والمتصفحات الحديثة',
              },
              {
                icon: '📱',
                title: 'الواجهة السلسة',
                description: 'تجربة مستخدم استثنائية على جميع الأجهزة',
              },
              {
                icon: '🤝',
                title: 'التعاون السهل',
                description: 'مشاركة آمنة وسهلة بين الأطباء والصيدليات',
              },
              {
                icon: '📊',
                title: 'التحليلات المتقدمة',
                description: 'رؤى عميقة وتقارير شاملة للبيانات',
              },
            ].map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="p-6 rounded-xl bg-card border border-border hover:border-primary/30 transition-colors"
              >
                <div className="text-3xl mb-4">{feature.icon}</div>
                <h3 className="text-lg font-semibold text-foreground mb-2">
                  {feature.title}
                </h3>
                <p className="text-muted-foreground text-sm">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 md:py-32 px-4 bg-gradient-to-r from-primary/5 via-secondary/5 to-accent/5">
        <div className="container max-w-4xl text-center">
          <motion.h2
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="text-3xl md:text-5xl font-bold text-foreground mb-6"
          >
            جاهز لبدء رحلتك الصحية الرقمية؟
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            viewport={{ once: true }}
            className="text-lg text-muted-foreground mb-10"
          >
            انضم إلى آلاف المستخدمين الذين يثقون في صحة
          </motion.p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-10 py-4 bg-primary text-primary-foreground rounded-xl font-semibold transition-smooth hover:opacity-90 shadow-lg hover:shadow-xl"
          >
            ابدأ مجاناً الآن
          </motion.button>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border py-12 px-4 bg-card">
        <div className="container">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12">
            <div>
              <h4 className="font-semibold text-foreground mb-4">المنتج</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#" className="hover:text-primary transition-colors">الميزات</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">الأسعار</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">الأمان</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-foreground mb-4">الشركة</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#" className="hover:text-primary transition-colors">عنا</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">المدونة</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">الوظائف</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-foreground mb-4">الدعم</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#" className="hover:text-primary transition-colors">المساعدة</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">التوثيق</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">تواصل معنا</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-foreground mb-4">القانونية</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#" className="hover:text-primary transition-colors">الخصوصية</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">الشروط</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">الأمان</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-border pt-8 flex flex-col md:flex-row items-center justify-between text-sm text-muted-foreground">
            <p>&copy; 2024 صحة. جميع الحقوق محفوظة.</p>
            <div className="flex gap-6 mt-4 md:mt-0">
              <a href="#" className="hover:text-primary transition-colors">Twitter</a>
              <a href="#" className="hover:text-primary transition-colors">LinkedIn</a>
              <a href="#" className="hover:text-primary transition-colors">GitHub</a>
            </div>
          </div>
        </div>
      </footer>
    </main>
  )
}
