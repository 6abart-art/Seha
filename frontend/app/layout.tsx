import type { Metadata, Viewport } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import './globals.css'

const geistSans = Geist({ subsets: ['latin'] })
const geistMono = Geist_Mono({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'صحة - نظام الوصفات الطبية الذكي',
  description: 'نظام إدارة الوصفات الطبية الآمن والذكي مع تشفير النهاية إلى النهاية',
  keywords: ['طب', 'وصفات', 'صيدلية', 'نظام صحي', 'آمان'],
  authors: [{ name: 'صحة' }],
  creator: 'صحة',
  robots: 'index, follow',
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  userScalable: true,
  themeColor: '#14B8A6',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="ar" dir="rtl">
      <body className={`${geistSans.className} bg-background text-foreground`}>
        {children}
      </body>
    </html>
  )
}
