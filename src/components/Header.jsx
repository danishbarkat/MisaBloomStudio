import { useState } from 'react'
import { NavLink } from 'react-router-dom'
import { INSTAGRAM_URL } from '../data/constants'
import WhatsAppButton from './WhatsAppButton'
import './Header.css'

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header className="site-header">
      <div className="container site-header-inner">
        <NavLink to="/" className="site-logo" onClick={() => setMenuOpen(false)}>
          <span className="site-logo-ring">
            <img src="/logo Misa.jpeg" alt="MisaBloom Studio" />
          </span>
        </NavLink>
        <nav className={`site-nav ${menuOpen ? 'open' : ''}`}>
          <NavLink to="/" end onClick={() => setMenuOpen(false)}>Home</NavLink>
          <NavLink to="/shop" onClick={() => setMenuOpen(false)}>Shop</NavLink>
          <NavLink to="/about" onClick={() => setMenuOpen(false)}>About</NavLink>
          <NavLink to="/contact" onClick={() => setMenuOpen(false)}>Contact</NavLink>
        </nav>
        <div className="site-header-actions">
          <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="insta-icon glass-icon">
            IG
          </a>
          <WhatsAppButton label="WhatsApp Us" className="btn btn-whatsapp btn-sm" />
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
