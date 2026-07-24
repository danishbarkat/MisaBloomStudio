export default function SectionDivider() {
  return (
    <div className="section-divider" aria-hidden="true">
      <span className="section-divider-line" />
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
        <path
          d="M12 3c1.8 2 1.8 4-.3 5.7C13.8 7 16 6.6 18 8c-1.4 1.8-3.4 2-6 1.3 2 1.4 2.8 3.3 2.2 5.7-2.1-1-3.3-2.6-3.7-4.9-.4 2.3-1.6 3.9-3.7 4.9-.6-2.4.2-4.3 2.2-5.7-2.6.7-4.6.5-6-1.3 2-1.4 4.2-1 6 .7C8.2 7 8.2 5 10 3l1-.6z"
          fill="var(--color-gold)"
        />
      </svg>
      <span className="section-divider-line" />
    </div>
  )
}
