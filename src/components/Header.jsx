import { NavLink } from 'react-router-dom'
import { INSTAGRAM_URL } from '../data/constants'
import WhatsAppButton from './WhatsAppButton'
import './Header.css'

export default function Header() {
  return (
    <header className="site-header">
      <div className="container site-header-inner">
        <NavLink to="/" className="site-logo">
          <img src="/logo Misa.jpeg" alt="MisaBloom Studio" />
        </NavLink>
        <nav className="site-nav">
          <NavLink to="/" end>Home</NavLink>
          <NavLink to="/shop">Shop</NavLink>
          <NavLink to="/about">About</NavLink>
          <NavLink to="/contact">Contact</NavLink>
        </nav>
        <div className="site-header-actions">
          <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="insta-icon">
            IG
          </a>
          <WhatsAppButton label="WhatsApp Us" className="btn btn-whatsapp btn-sm" />
        </div>
      </div>
    </header>
  )
}
