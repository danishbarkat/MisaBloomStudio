import { useEffect, useState } from 'react'
import './SplashScreen.css'

export default function SplashScreen() {
  const [visible, setVisible] = useState(true)
  const [fading, setFading] = useState(false)

  useEffect(() => {
    const fadeTimer = setTimeout(() => setFading(true), 900)
    const removeTimer = setTimeout(() => setVisible(false), 1300)
    return () => {
      clearTimeout(fadeTimer)
      clearTimeout(removeTimer)
    }
  }, [])

  if (!visible) return null

  return (
    <div className={`splash-screen ${fading ? 'splash-fade-out' : ''}`} aria-hidden="true">
      <div className="splash-logo-ring">
        <img src="/logo%20Misa.png" alt="MisaBloom Studio" />
      </div>
      <p className="splash-tagline">Blooming beauty, one stitch at a time.</p>
    </div>
  )
}
