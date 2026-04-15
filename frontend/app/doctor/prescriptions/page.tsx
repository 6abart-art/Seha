'use client'

import { motion } from 'framer-motion'
import { Navbar } from '@/components/navbar'
import { useState } from 'react'

export default function DoctorPrescriptions() {
  const [prescriptions] = useState([
    {
      id: 1,
      patientName: 'أحمد محمد',
      patientId: '1234567890',
      date: '2024-01-15',
      medications: ['باراسيتامول', 'أموكسيسيلين'],
      status: 'مكتملة',
    },
    {
      id: 2,
      patientName: 'فاطمة علي',
      patientId: '1234567891',
      date: '2024-01-16',
      medications: ['الإيبوبروفين'],
      status: 'قيد الانتظار',
    },
  ])

  return (
    <main className="min-h-screen bg-background">
      <Navbar />

      {/* Header */}
      <section className="pt-32 pb-12 px-4">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-12"
          >
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
              بوابة الطبيب
            </h1>
            <p className="text-lg text-muted-foreground">
              إدارة الوصفات الطبية بأمان وسهولة
            </p>
          </motion.div>

          {/* Action Button */}
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-8 py-3 bg-primary text-primary-foreground rounded-lg font-semibold transition-smooth hover:opacity-90"
          >
            إنشاء وصفة جديدة
          </motion.button>
        </div>
      </section>

      {/* Prescriptions Table */}
      <section className="py-12 px-4">
        <div className="container">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="bg-card rounded-xl border border-border overflow-hidden"
          >
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="border-b border-border bg-muted/50">
                  <tr>
                    <th className="px-6 py-4 text-right text-sm font-semibold text-foreground">
                      اسم المريض
                    </th>
                    <th className="px-6 py-4 text-right text-sm font-semibold text-foreground">
                      رقم الهوية
                    </th>
                    <th className="px-6 py-4 text-right text-sm font-semibold text-foreground">
                      التاريخ
                    </th>
                    <th className="px-6 py-4 text-right text-sm font-semibold text-foreground">
                      الحالة
                    </th>
                    <th className="px-6 py-4 text-right text-sm font-semibold text-foreground">
                      الإجراءات
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {prescriptions.map((prescription) => (
                    <motion.tr
                      key={prescription.id}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      whileHover={{ backgroundColor: 'rgba(20, 184, 166, 0.05)' }}
                      className="transition-colors"
                    >
                      <td className="px-6 py-4 text-sm text-foreground font-medium">
                        {prescription.patientName}
                      </td>
                      <td className="px-6 py-4 text-sm text-muted-foreground font-mono">
                        {prescription.patientId}
                      </td>
                      <td className="px-6 py-4 text-sm text-muted-foreground">
                        {prescription.date}
                      </td>
                      <td className="px-6 py-4 text-sm">
                        <span
                          className={`px-3 py-1 rounded-full text-xs font-medium ${
                            prescription.status === 'مكتملة'
                              ? 'bg-green-100 text-green-800'
                              : 'bg-yellow-100 text-yellow-800'
                          }`}
                        >
                          {prescription.status}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-sm">
                        <div className="flex gap-2">
                          <button className="px-3 py-1 text-primary hover:bg-primary/10 rounded transition-colors">
                            عرض
                          </button>
                          <button className="px-3 py-1 text-primary hover:bg-primary/10 rounded transition-colors">
                            تعديل
                          </button>
                        </div>
                      </td>
                    </motion.tr>
                  ))}
                </tbody>
              </table>
            </div>
          </motion.div>
        </div>
      </section>
    </main>
  )
}
