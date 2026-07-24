import { WHATSAPP_URL, INSTAGRAM_URL } from '../data/constants'
import Reveal from '../components/Reveal'
import SectionDivider from '../components/SectionDivider'
import { useSiteContent } from '../hooks/useSiteContent'
import './Contact.css'

const steps = [
  { title: 'Message Us', text: "Reach out on WhatsApp or Instagram with what you have in mind." },
  { title: 'Confirm the Details', text: "We'll discuss design, colors, size and price together." },
  { title: 'Handmade & Delivered', text: 'Your piece is crocheted by hand and delivered to your door.' },
]

export default function Contact() {
  const { content } = useSiteContent()
  return (
    <div className="contact-page container section">
      <Reveal>
        <span className="eyebrow">Get In Touch</span>
        <h1 className="section-title">{content.contactTitle}</h1>
        <SectionDivider />
        <p className="section-subtitle">{content.contactSubtitle}</p>
      </Reveal>

      <div className="contact-cards">
        <Reveal>
          <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="contact-card whatsapp">
            <span className="contact-card-icon">
              <svg viewBox="0 0 32 32" width="26" height="26" fill="var(--color-whatsapp-dark)">
                <path d="M16.004 3C9.377 3 4 8.373 4 15c0 2.34.66 4.523 1.804 6.386L3 29l7.822-2.75A11.94 11.94 0 0 0 16.004 27C22.63 27 28 21.627 28 15S22.63 3 16.004 3zm0 21.6c-1.93 0-3.73-.55-5.256-1.502l-.377-.234-4.64 1.63 1.552-4.518-.246-.394A9.55 9.55 0 0 1 5.6 15c0-5.744 4.66-10.4 10.404-10.4S26.4 9.256 26.4 15 21.748 24.6 16.004 24.6zm5.71-7.79c-.313-.157-1.85-.913-2.137-1.017-.287-.104-.497-.157-.706.157-.209.313-.81 1.017-.994 1.226-.183.209-.365.235-.678.078-.313-.157-1.322-.487-2.518-1.554-.93-.83-1.56-1.854-1.743-2.167-.183-.313-.02-.482.137-.638.14-.14.313-.365.47-.548.157-.183.209-.313.313-.522.104-.209.052-.392-.026-.548-.078-.157-.706-1.702-.967-2.33-.255-.61-.514-.527-.706-.537l-.6-.01c-.209 0-.548.078-.835.392-.287.313-1.096 1.07-1.096 2.61s1.122 3.026 1.278 3.235c.157.209 2.208 3.37 5.35 4.727.747.322 1.33.515 1.784.66.749.238 1.43.204 1.968.124.6-.09 1.85-.756 2.11-1.487.26-.73.26-1.356.183-1.487-.078-.13-.287-.209-.6-.365z" />
              </svg>
            </span>
            <h3>WhatsApp</h3>
            <p>Fastest way to order or ask a question.</p>
            <span className="btn btn-whatsapp">Chat Now</span>
          </a>
        </Reveal>
        <Reveal delay={100}>
          <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" className="contact-card instagram">
            <span className="contact-card-icon">
              <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="var(--color-rose-dark)" strokeWidth="1.8">
                <rect x="3" y="3" width="18" height="18" rx="5" />
                <circle cx="12" cy="12" r="4.2" />
                <circle cx="17.2" cy="6.8" r="1.1" fill="var(--color-rose-dark)" stroke="none" />
              </svg>
            </span>
            <h3>Instagram</h3>
            <p>See our latest work @misa.bloomstudio</p>
            <span className="btn btn-outline">Follow Us</span>
          </a>
        </Reveal>
      </div>

      <div className="contact-steps">
        {steps.map((step, i) => (
          <Reveal key={step.title} delay={i * 100} className="contact-step">
            <span className="contact-step-number">{i + 1}</span>
            <h4>{step.title}</h4>
            <p>{step.text}</p>
          </Reveal>
        ))}
      </div>
    </div>
  )
}
