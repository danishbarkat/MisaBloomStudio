import { useState } from 'react'
import { NavLink } from 'react-router-dom'
import { INSTAGRAM_URL, WHATSAPP_URL } from '../data/constants'
import './Header.css'

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header className="site-header">
      <div className="container site-header-inner">
        <NavLink to="/" className="site-logo" onClick={() => setMenuOpen(false)}>
          <span className="site-logo-ring">
            <img src="/logo%20Misa.png" alt="MisaBloom Studio" />
          </span>
        </NavLink>
        <nav className={`site-nav ${menuOpen ? 'open' : ''}`}>
          <NavLink to="/" end onClick={() => setMenuOpen(false)}>Home</NavLink>
          <NavLink to="/shop" onClick={() => setMenuOpen(false)}>Shop</NavLink>
          <NavLink to="/about" onClick={() => setMenuOpen(false)}>About</NavLink>
          <NavLink to="/contact" onClick={() => setMenuOpen(false)}>Contact</NavLink>
        </nav>
        <div className="site-header-actions">
          <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" aria-label="Follow us on Instagram" className="nav-social nav-instagram">
            <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.4" cy="6.7" r="1" fill="currentColor" stroke="none" /></svg>
          </a>
          <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" aria-label="Chat with us on WhatsApp" className="nav-social nav-whatsapp">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.5 11.6a8.3 8.3 0 0 1-12.25 7.3L3.5 20.4l1.45-4.55A8.3 8.3 0 1 1 20.5 11.6Z" /><path d="M8.5 7.7c.2-.45.4-.45.72-.45h.48c.18 0 .4.04.52.42l.72 1.75c.1.28.06.44-.06.65l-.36.52c-.12.16-.24.3-.08.58.16.28.7 1.15 1.5 1.85 1.04.92 1.91 1.2 2.2 1.34.28.14.44.12.6-.08l.78-.92c.2-.24.4-.2.66-.1l1.67.8c.27.13.45.2.52.33.07.13.07.78-.18 1.52-.25.74-1.43 1.41-1.98 1.49-.5.08-1.14.12-1.84-.1-.43-.14-.99-.33-1.7-.64-3-1.3-4.95-4.33-5.1-4.53-.15-.2-1.22-1.62-1.22-3.1 0-1.48.77-2.2 1.04-2.5Z" fill="currentColor" stroke="none" /></svg>
          </a>
          <button
            className="nav-toggle glass-icon"
            aria-label="Toggle menu"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </div>
    </header>
  )
}
