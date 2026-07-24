import WhatsAppButton from '../components/WhatsAppButton'
import Reveal from '../components/Reveal'
import SectionDivider from '../components/SectionDivider'
import './About.css'

export default function About() {
  return (
    <div className="about-page">
      <section className="section container about-hero">
        <Reveal>
          <span className="eyebrow">Our Story</span>
          <h1>Handmade with love, stitch by stitch.</h1>
          <SectionDivider />
          <p>
            MisaBloom Studio is a home-based crochet studio creating one-of-a-kind bouquets, bags,
            gajra and Quran covers. Every piece starts as a single strand of yarn and is shaped by
            hand into something meant to be kept, gifted, and loved for years — no two pieces are
            ever quite the same.
          </p>
        </Reveal>
      </section>

      <section className="section section-alt about-gallery">
        <div className="container about-gallery-grid">
          <Reveal>
            <img src="/Gajray.png" alt="MisaBloom crochet workspace" />
          </Reveal>
          <Reveal delay={100}>
            <img src="/Khizra Quran Cover.png" alt="Handmade Quran cover" />
          </Reveal>
        </div>
      </section>

      <section className="section container about-cta">
        <Reveal>
          <h2 className="section-title">Have something in mind?</h2>
          <p className="section-subtitle">We love custom orders — colors, sizes, and designs made just for you.</p>
          <WhatsAppButton label="Start a Conversation" />
        </Reveal>
      </section>
    </div>
  )
}
