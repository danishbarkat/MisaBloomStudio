import { Link } from 'react-router-dom'
import { WHATSAPP_URL, INSTAGRAM_URL } from '../data/constants'
import { useSiteContent } from '../hooks/useSiteContent'
import './Footer.css'

export default function Footer() {
  const { content } = useSiteContent()
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div className="footer-col footer-col-brand">
          <span className="footer-logo-ring">
            <img src="/logo%20Misa.png" alt="MisaBloom Studio" className="footer-logo" />
          </span>
          <p className="footer-tagline">{content.footerTagline}</p>
        </div>

        <div className="footer-col">
          <h4>Shop</h4>
          <Link to="/">Home</Link>
          <Link to="/shop">Shop</Link>
          <Link to="/about">About Us</Link>
          <Link to="/contact">Contact</Link>
        </div>

        <div className="footer-col">
          <h4>Get In Touch</h4>
          <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">WhatsApp</a>
          <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer">Instagram</a>
          <Link to="/admin" className="footer-admin-link">Admin</Link>
        </div>
      </div>

      <div className="container footer-bottom">
        <p className="footer-copy">&copy; {new Date().getFullYear()} MisaBloom Studio &mdash; Handmade with love, one stitch at a time.</p>
      </div>
    </footer>
  )
}
