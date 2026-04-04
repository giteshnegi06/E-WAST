import { motion } from 'framer-motion'
import { clsx } from 'clsx'

/**
 * Card — glass morphism card with hover lift
 */
export function Card({ children, className = '', hover = true, blood = false, onClick, style }) {
  return (
    <motion.div
      className={clsx(
        'glass-card p-6',
        hover && !blood && 'cursor-default',
        blood && 'glass-card-blood',
        onClick && 'cursor-pointer',
        className
      )}
      whileHover={hover ? { y: -2 } : undefined}
      transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
      onClick={onClick}
      style={style}
    >
      {children}
    </motion.div>
  )
}

/**
 * StatCard — large number stat with label and optional icon
 */
export function StatCard({ number, suffix = '', label, icon: Icon, delay = 0, highlight = false }) {
  return (
    <motion.div
      className={clsx(
        'glass-card p-6 flex flex-col gap-3',
        highlight && 'border-accent/20'
      )}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay, ease: [0.16, 1, 0.3, 1] }}
    >
      {Icon && (
        <div className="w-10 h-10 flex items-center justify-center rounded-xl bg-accent/10 border border-accent/15">
          <Icon size={20} className="text-accent" />
        </div>
      )}
      <div>
        <div className={clsx('stat-number', highlight ? 'gradient-text-accent' : 'text-text-primary')}>
          {number}
          <span className="text-accent" style={{ fontSize: '0.6em' }}>{suffix}</span>
        </div>
        <div className="text-sm text-text-secondary mt-1" style={{ fontFamily: 'DM Sans' }}>
          {label}
        </div>
      </div>
    </motion.div>
  )
}
