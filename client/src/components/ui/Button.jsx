import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { clsx } from 'clsx'

const base = 'inline-flex items-center justify-center gap-2 font-display font-semibold rounded-xl transition-all duration-200 outline-none focus-visible:ring-2 focus-visible:ring-accent/50 disabled:opacity-40 disabled:cursor-not-allowed select-none'

const sizeMap = {
  sm: 'text-xs px-3.5 py-2',
  md: 'text-sm px-5 py-2.5',
  lg: 'text-base px-7 py-3.5',
  xl: 'text-lg px-9 py-4',
}

const variantMap = {
  primary: 'btn-primary',
  ghost: 'btn-ghost',
  blood: 'btn-blood',
  outline: 'bg-transparent text-accent border border-accent/30 hover:border-accent/60 hover:bg-accent/5',
  danger: 'bg-red-500/10 text-red-400 border border-red-500/20 hover:bg-red-500/20',
}

/**
 * Button — multi-variant, supports as="a" or as Link
 */
export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  to,
  href,
  icon: Icon,
  iconRight: IconRight,
  disabled = false,
  loading = false,
  className = '',
  style,
  fullWidth = false,
  ...props
}) {
  const classes = clsx(
    base,
    sizeMap[size],
    variantMap[variant],
    fullWidth && 'w-full',
    className
  )

  const content = (
    <>
      {loading && (
        <svg className="animate-spin h-4 w-4" fill="none" viewBox="0 0 24 24">
          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
        </svg>
      )}
      {Icon && !loading && <Icon size={16} strokeWidth={2} />}
      {children}
      {IconRight && <IconRight size={16} strokeWidth={2} />}
    </>
  )

  if (to) {
    return (
      <Link to={to} className={classes} style={style}>
        {content}
      </Link>
    )
  }

  if (href) {
    return (
      <a href={href} className={classes} style={style} target="_blank" rel="noopener noreferrer">
        {content}
      </a>
    )
  }

  return (
    <motion.button
      className={classes}
      style={style}
      disabled={disabled || loading}
      whileHover={{ scale: disabled ? 1 : 1.01 }}
      whileTap={{ scale: disabled ? 1 : 0.98 }}
      {...props}
    >
      {content}
    </motion.button>
  )
}
