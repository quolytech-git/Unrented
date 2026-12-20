import { useState, useEffect } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import ActionButton from './ActionButton'
import { useTools } from '../context/ToolsContext'
import './Navbar.css'

const NAV_ITEMS = [
  { label: 'TOOLS', to: '/work' },
  { label: 'PRICING', to: '/pricing' },
  { label: 'BUILDERS', to: '/builders' },
  { label: 'DEVELOPERS', to: '/developers' },
  { label: 'SERVICES', to: '/services' },
  { label: 'SUPPORT', to: '/support' },
]

export function StarburstIcon({ size = 22 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="kontra-starburst"
      aria-hidden="true"
    >
      <path
        d="M12 1.5V22.5M1.5 12H22.5M4.575 4.575L19.425 19.425M19.425 4.575L4.575 19.425"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
    </svg>
  )
}

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const location = useLocation()
  const { user } = useTools()
  const account = user ? { to: '/account', label: 'MY ACCOUNT' } : { to: '/login', label: 'LOG IN' }

  useEffect(() => {
    setMobileOpen(false)
  }, [location.pathname])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className="navbar-outer">
      <motion.nav
        className={`navbar-glass ${scrolled ? 'navbar-glass--scrolled' : ''}`}
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        aria-label="Primary navigation"
      >
        <Link to="/" className="navbar-brand">
          <span className="navbar-brand__icon">
            <StarburstIcon size={20} />
          </span>
          <span className="navbar-brand__wordmark">Unrented</span>
        </Link>

        <ul className="navbar-links">
          {NAV_ITEMS.map((item) => (
            <li key={item.to}>
              <NavLink
                to={item.to}
                className={({ isActive }) =>
                  `navbar-link ${isActive ? 'navbar-link--active' : ''}`
                }
              >
                <span className="navbar-link__text">{item.label}</span>
                <span className="navbar-link__hover" aria-hidden="true">
                  {item.label}
                </span>
              </NavLink>
            </li>
          ))}
        </ul>

        <div className="navbar-actions">
          <div className="navbar-cta-desktop">
            <Link to={account.to} className="navbar-login">{account.label}</Link>
            {!user && (
              <ActionButton to="/signup" variant="cream">
                GET STARTED
              </ActionButton>
            )}
          </div>
          <button
            type="button"
            className="navbar-toggle"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
          >
            <span className={`navbar-toggle__line ${mobileOpen ? 'open' : ''}`} />
            <span className={`navbar-toggle__line ${mobileOpen ? 'open' : ''}`} />
          </button>
        </div>
      </motion.nav>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            className="navbar-mobile-drawer"
            initial={{ opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.98 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
          >
            <ul className="navbar-mobile-list">
              {NAV_ITEMS.map((item) => (
                <li key={item.to}>
                  <NavLink
                    to={item.to}
                    className={({ isActive }) =>
                      `navbar-mobile-link ${isActive ? 'navbar-mobile-link--active' : ''}`
                    }
                  >
                    {item.label}
                  </NavLink>
                </li>
              ))}
            </ul>
            <div className="navbar-mobile-cta">
              <Link to={account.to} className="navbar-login">{account.label}</Link>
              {!user && (
                <ActionButton to="/signup" variant="cream">
                  GET STARTED
                </ActionButton>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
