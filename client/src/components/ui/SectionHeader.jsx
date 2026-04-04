import { motion } from 'framer-motion'

const variants = {
  hidden: { opacity: 0, y: 24 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      delay,
      ease: [0.16, 1, 0.3, 1],
    },
  }),
}

/**
 * SectionHeader — gradient label + display heading + subtitle
 * @param {string} label - small mono label above heading
 * @param {string} heading - main heading (can include <br/>)
 * @param {string} sub - subtitle paragraph
 * @param {'left'|'center'|'right'} align
 * @param {boolean} gradient - apply gradient to heading
 */
export default function SectionHeader({
  label,
  heading,
  sub,
  align = 'center',
  gradient = true,
  className = '',
}) {
  const alignClass = {
    left: 'items-start text-left',
    center: 'items-center text-center',
    right: 'items-end text-right',
  }[align]

  return (
    <motion.div
      className={`flex flex-col gap-3 ${alignClass} ${className}`}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-80px 0px 0px 0px' }}
    >
      {label && (
        <motion.span
          className="section-label"
          custom={0}
          variants={variants}
        >
          {label}
        </motion.span>
      )}

      {heading && (
        <motion.h2
          className={`display-lg text-balance ${gradient ? 'gradient-text' : 'text-text-primary'}`}
          custom={0.1}
          variants={variants}
          dangerouslySetInnerHTML={{ __html: heading }}
        />
      )}

      {sub && (
        <motion.p
          className="text-text-secondary text-base leading-relaxed max-w-xl text-balance"
          style={{ fontFamily: 'DM Sans' }}
          custom={0.2}
          variants={variants}
        >
          {sub}
        </motion.p>
      )}
    </motion.div>
  )
}
