'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'

interface ServiceCardProps {
  icon: React.ReactNode
  title: string
  description: string
  href: string
  gradient?: string
  index: number
}

export function ServiceCard({
  icon,
  title,
  description,
  href,
  gradient = 'from-primary to-accent',
  index,
}: ServiceCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      viewport={{ once: true }}
      whileHover={{ y: -8 }}
    >
      <Link href={href}>
        <div className="group relative p-8 rounded-2xl bg-card border border-border overflow-hidden transition-smooth hover:border-primary/30 cursor-pointer h-full">
          {/* Background Gradient */}
          <div
            className={`absolute -top-20 -right-20 w-40 h-40 rounded-full bg-gradient-to-br ${gradient} opacity-0 group-hover:opacity-10 transition-opacity duration-500 blur-3xl`}
          />

          {/* Content */}
          <div className="relative z-10">
            {/* Icon */}
            <motion.div
              className="w-16 h-16 rounded-xl bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center mb-6 group-hover:from-primary/30 group-hover:to-secondary/30 transition-colors"
              whileHover={{ rotate: 5, scale: 1.1 }}
              transition={{ type: 'spring', stiffness: 300 }}
            >
              <div className="text-3xl">{icon}</div>
            </motion.div>

            {/* Title */}
            <h3 className="text-xl font-semibold text-card-foreground mb-3 group-hover:text-primary transition-colors">
              {title}
            </h3>

            {/* Description */}
            <p className="text-muted-foreground text-sm leading-relaxed">
              {description}
            </p>

            {/* Arrow */}
            <motion.div
              className="mt-6 inline-flex items-center gap-2 text-primary font-medium text-sm"
              whileHover={{ gap: '0.75rem' }}
            >
              <span>اكتشف المزيد</span>
              <motion.span
                className="text-lg"
                whileHover={{ x: -4 }}
                transition={{ type: 'spring', stiffness: 300 }}
              >
                ←
              </motion.span>
            </motion.div>
          </div>

          {/* Border Shine Effect */}
          <div className="absolute -top-1 -right-1 w-full h-full rounded-2xl border border-transparent bg-gradient-to-br from-white/20 to-transparent opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity duration-500" />
        </div>
      </Link>
    </motion.div>
  )
}
