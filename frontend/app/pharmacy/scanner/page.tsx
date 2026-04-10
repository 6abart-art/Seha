'use client'

import { motion } from 'framer-motion'
import { Navbar } from '@/components/navbar'

export default function PharmacyScanner() {
  return (
    <main className="min-h-screen bg-background">
      <Navbar />

      <section className="pt-32 pb-12 px-4">
        <div className="container max-w-2xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-12"
          >
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
              ماسح الصيدلية
            </h1>
            <p className="text-lg text-muted-foreground">
              اقرأ وصفات QR بسهولة وأمان
            </p>
          </motion.div>

          {/* Scanner Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            className="bg-card rounded-2xl border border-border p-8 md:p-12"
          >
            {/* Camera Preview Area */}
            <div className="aspect-square rounded-xl bg-gradient-to-br from-primary/10 to-secondary/10 border-2 border-dashed border-primary/30 flex items-center justify-center mb-8">
              <div className="text-center">
                <div className="text-6xl mb-4">📷</div>
                <p className="text-muted-foreground">منطقة الكاميرا</p>
              </div>
            </div>

            {/* Instructions */}
            <div className="bg-muted/50 rounded-lg p-6 mb-8">
              <h3 className="font-semibold text-foreground mb-4">خطوات الاستخدام:</h3>
              <ol className="space-y-3 text-sm text-muted-foreground">
                <li className="flex gap-3">
                  <span className="flex-shrink-0 w-6 h-6 bg-primary text-white rounded-full flex items-center justify-center text-xs font-bold">
                    1
                  </span>
                  <span>اسمح للتطبيق بالوصول إلى الكاميرا</span>
                </li>
                <li className="flex gap-3">
                  <span className="flex-shrink-0 w-6 h-6 bg-primary text-white rounded-full flex items-center justify-center text-xs font-bold">
                    2
                  </span>
                  <span>وجه الكاميرا نحو رمز QR للوصفة</span>
                </li>
                <li className="flex gap-3">
                  <span className="flex-shrink-0 w-6 h-6 bg-primary text-white rounded-full flex items-center justify-center text-xs font-bold">
                    3
                  </span>
                  <span>يتم قراءة الوصفة تلقائياً وتحقق من البيانات</span>
                </li>
              </ol>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-4">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="flex-1 px-6 py-3 bg-primary text-primary-foreground rounded-lg font-semibold transition-smooth hover:opacity-90"
              >
                تشغيل الكاميرا
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="flex-1 px-6 py-3 border border-border text-foreground rounded-lg font-semibold transition-smooth hover:bg-muted"
              >
                اختبار
              </motion.button>
            </div>
          </motion.div>
        </div>
      </section>
    </main>
  )
}
