import { WHATSAPP_URL, INSTAGRAM_URL } from '../data/constants'
import './Contact.css'

const steps = [
  { title: 'Message Us', text: "Reach out on WhatsApp or Instagram with what you have in mind." },
  { title: 'Confirm the Details', text: "We'll discuss design, colors, size and price together." },
  { title: 'Handmade & Delivered', text: 'Your piece is crocheted by hand and delivered to your door.' },
]

export default function Contact() {
  return (
    <div className="contact-page container section">
      <h1 className="section-title">Let's Create Something Beautiful</h1>
      <p className="section-subtitle">Reach out — we typically reply within a few hours.</p>

      <div className="contact-cards">
        <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="contact-card whatsapp">
          <h3>WhatsApp</h3>
          <p>Fastest way to order or ask a question.</p>
          <span className="btn btn-whatsapp">Chat Now</span>
        </a>
        <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" className="contact-card instagram">
          <h3>Instagram</h3>
          <p>See our latest work @misa.bloomstudio</p>
          <span className="btn btn-outline">Follow Us</span>
        </a>
      </div>

      <div className="contact-steps">
        {steps.map((step, i) => (
          <div key={step.title} className="contact-step">
            <span className="contact-step-number">{i + 1}</span>
            <h4>{step.title}</h4>
            <p>{step.text}</p>
          </div>
        ))}
      </div>
    </div>
  )
}
