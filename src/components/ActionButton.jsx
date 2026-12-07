import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import './ActionButton.css'

function ArrowDiagonal() {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 14 14"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M3.25 3.25L10.75 10.75M10.75 10.75V4.5M10.75 10.75H4.5"
        stroke="currentColor"
        strokeWidth="1.65"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export default function ActionButton({
  to,
  href,
  onClick,
  children,
  variant = 'dark',
  className = '',
  type = 'button',
}) {
  const content = (
    <>
      <span className="action-btn__label">{children}</span>
      <span className="action-btn__badge" aria-hidden="true">
        <span className="action-btn__arrow action-btn__arrow--primary">
          <ArrowDiagonal />
        </span>
        <span className="action-btn__arrow action-btn__arrow--clone">
          <ArrowDiagonal />
        </span>
      </span>
    </>
  )

  const classes = `action-btn action-btn--${variant} ${className}`.trim()

  if (to) {
    return (
      <motion.div
        className="action-btn-wrap"
        whileTap={{ scale: 0.98 }}
        transition={{ duration: 0.15 }}
      >
        <Link to={to} className={classes}>
          {content}
        </Link>
      </motion.div>
    )
  }

  if (href) {
    return (
      <motion.div
        className="action-btn-wrap"
        whileTap={{ scale: 0.98 }}
        transition={{ duration: 0.15 }}
      >
        <a href={href} className={classes} target="_blank" rel="noreferrer">
          {content}
        </a>
      </motion.div>
    )
  }

  return (
    <motion.button
      type={type}
      onClick={onClick}
      className={classes}
      whileTap={{ scale: 0.98 }}
      transition={{ duration: 0.15 }}
    >
      {content}
    </motion.button>
  )
}
