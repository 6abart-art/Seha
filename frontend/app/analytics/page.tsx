'use client'

import { motion } from 'framer-motion'
import { Navbar } from '@/components/navbar'

export default function Analytics() {
  const stats = [
    { label: 'إجمالي الوصفات', value: '2,543', change: '+12%' },
    { label: 'الوصفات المكتملة', value: '2,341', change: '+8%' },
    { label: 'المستخدمين النشطين', value: '843', change: '+15%' },
    { label: 'معدل الأمان', value: '99.9%', change: '+0.1%' },
  ]

  return (
    <main className="min-h-screen bg-background">
      <Navbar />

      <section className="pt-32 pb-12 px-4">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-12"
          >
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
              التحليلات والإحصائيات
            </h1>
            <p className="text-lg text-muted-foreground">
              متابعة شاملة لأداء النظام
            </p>
          </motion.div>

          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="bg-card rounded-xl border border-border p-6"
              >
                <p className="text-sm text-muted-foreground mb-2">{stat.label}</p>
                <div className="flex items-end justify-between">
                  <h3 className="text-3xl font-bold text-foreground">
                    {stat.value}
                  </h3>
                  <span className="text-sm font-medium text-green-600">
                    {stat.change}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Charts Placeholder */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {['الوصفات حسب النوع', 'النشاط الأسبوعي'].map((title, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.2 + index * 0.1 }}
                className="bg-card rounded-xl border border-border p-6"
              >
                <h3 className="font-semibold text-foreground mb-4">{title}</h3>
                <div className="h-64 rounded-lg bg-gradient-to-br from-primary/5 to-secondary/5 flex items-center justify-center">
                  <p className="text-muted-foreground">محتوى الرسم البياني</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </main>
  )
}
