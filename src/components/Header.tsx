import { NavLink } from 'react-router-dom'
import { useState } from 'react'
import './Header.css'

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const navItems = [
    { to: '/', label: 'Home' },
    { to: '/scripts', label: 'Scripts' },
    { to: '/log', label: 'Log' },
    { to: '/dashboard', label: 'Dashboard' },
  ]

  return (
    <header className="header" role="banner">
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>
      <nav className="header-nav container" aria-label="Main navigation">
        <NavLink to="/" className="header-logo" aria-label="Civic Pressure Home">
          <svg
            className="header-logo-icon"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M12 2L2 7l10 5 10-5-10-5z" />
            <path d="M2 17l10 5 10-5" />
            <path d="M2 12l10 5 10-5" />
          </svg>
          <span className="header-logo-text">Civic Pressure</span>
        </NavLink>

        <button
          className="header-menu-toggle"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-expanded={isMenuOpen}
          aria-controls="main-menu"
          aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
        >
          <span className="header-menu-icon" aria-hidden="true">
            {isMenuOpen ? '✕' : '☰'}
          </span>
        </button>

        <ul
          id="main-menu"
          className={`header-menu ${isMenuOpen ? 'header-menu--open' : ''}`}
          role="menubar"
        >
          {navItems.map(item => (
            <li key={item.to} role="none">
              <NavLink
                to={item.to}
                className={({ isActive }) =>
                  `header-menu-item ${isActive ? 'header-menu-item--active' : ''}`
                }
                onClick={() => setIsMenuOpen(false)}
                role="menuitem"
              >
                {item.label}
              </NavLink>
            </li>
          ))}
          <li role="none" className="header-menu-secondary">
            <NavLink
              to="/about"
              className={({ isActive }) =>
                `header-menu-item header-menu-item--secondary ${isActive ? 'header-menu-item--active' : ''}`
              }
              onClick={() => setIsMenuOpen(false)}
              role="menuitem"
            >
              About
            </NavLink>
          </li>
          <li role="none" className="header-menu-secondary">
            <NavLink
              to="/privacy"
              className={({ isActive }) =>
                `header-menu-item header-menu-item--secondary ${isActive ? 'header-menu-item--active' : ''}`
              }
              onClick={() => setIsMenuOpen(false)}
              role="menuitem"
            >
              Privacy
            </NavLink>
          </li>
        </ul>
      </nav>
    </header>
  )
}
