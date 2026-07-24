import WhatsAppButton from '../components/WhatsAppButton'
import './About.css'

export default function About() {
  return (
    <div className="about-page">
      <section className="section container about-hero">
        <h1>Handmade with love, stitch by stitch.</h1>
        <p>
          MisaBloom Studio is a home-based crochet studio creating one-of-a-kind bouquets, bags,
          gajra and Quran covers. Every piece starts as a single strand of yarn and is shaped by
          hand into something meant to be kept, gifted, and loved for years — no two pieces are
          ever quite the same.
        </p>
      </section>

      <section className="section section-alt about-gallery">
        <div className="container about-gallery-grid">
          <img src="/Gajray.png" alt="MisaBloom crochet workspace" />
          <img src="/Khizra Quran Cover.png" alt="Handmade Quran cover" />
        </div>
      </section>

      <section className="section container about-cta">
        <h2 className="section-title">Have something in mind?</h2>
        <p className="section-subtitle">We love custom orders — colors, sizes, and designs made just for you.</p>
        <WhatsAppButton label="Start a Conversation" />
      </section>
    </div>
  )
}
