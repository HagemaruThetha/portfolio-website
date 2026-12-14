import { Cable, Landmark, ShieldCheck, ScrollText } from 'lucide-react'
import { whyMe } from '../../data/cv.js'

const icons = [Cable, Landmark, ShieldCheck, ScrollText]

// Why House Zhafran: four reasons under a glowing horizon
export default function WhySection() {
  return (
    <section className="band why">
      <div className="why__horizon" aria-hidden="true" />
      <div className="container">
        <div className="why__head" data-reveal>
          <p className="why__kicker">Why House Zhafran</p>
          <h2 className="why__title">Why hire this sworn sword</h2>
        </div>
        <div className="why__grid">
          {whyMe.map((w, i) => {
            const Icon = icons[i]
            return (
              <article key={w.title} className={`card why-card why-card--${i}`} data-spotlight>
                <span className="why-card__icon">
                  <Icon size={18} strokeWidth={1.5} aria-hidden="true" />
                </span>
                <h3>{w.title}</h3>
                <p>{w.text}</p>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}

