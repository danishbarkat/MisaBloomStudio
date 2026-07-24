import { WHATSAPP_URL, INSTAGRAM_URL } from '../data/constants'
import './Footer.css'

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container site-footer-inner">
        <img src="/logo Misa.jpeg" alt="MisaBloom Studio" className="footer-logo" />
        <p className="footer-tagline">Blooming beauty, one stitch at a time.</p>
        <div className="footer-links">
          <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">WhatsApp</a>
          <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer">Instagram @misa.bloomstudio</a>
        </div>
        <p className="footer-copy">&copy; {new Date().getFullYear()} MisaBloom Studio. Handmade with love.</p>
      </div>
    </footer>
  )
}
