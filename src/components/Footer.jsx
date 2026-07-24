import { Link } from 'react-router-dom'
import { WHATSAPP_URL, INSTAGRAM_URL } from '../data/constants'
import { useSiteContent } from '../hooks/useSiteContent'
import './Footer.css'

export default function Footer() {
  const { content } = useSiteContent()
  return (
    <footer className="site-footer">
      <div className="container site-footer-inner">
        <span className="footer-logo-ring">
          <img src="/logo Misa.jpeg" alt="MisaBloom Studio" className="footer-logo" />
        </span>
        <p className="footer-tagline">{content.footerTagline}</p>
        <div className="footer-links">
          <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">WhatsApp</a>
          <span className="footer-dot">&bull;</span>
          <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer">Instagram @misa.bloomstudio</a>
          <span className="footer-dot">&bull;</span>
          <Link to="/admin" className="footer-admin-link">Admin</Link>
        </div>
        <p className="footer-copy">&copy; {new Date().getFullYear()} MisaBloom Studio &mdash; Handmade with love, one stitch at a time.</p>
      </div>
    </footer>
  )
}
