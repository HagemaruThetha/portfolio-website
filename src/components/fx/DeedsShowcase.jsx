import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react'
import ArchitectureDiagram from '../ArchitectureDiagram.jsx'
import { TechIcon } from '../TechIcon.jsx'
import { AlertsVisual, ClusterVisual } from './DeedVisuals.jsx'
import { projects } from '../../data/cv.js'

const visuals = {
  'aws-wordpress': ArchitectureDiagram,
  cowrie: ClusterVisual,
  elk: AlertsVisual,
}

const SLIDE_MS = 7000

// Great Deeds: one project at a time, turning on its own like a slow banner
export default function DeedsShowcase() {
  const [index, setIndex] = useState(0)
  const [playing, setPlaying] = useState(
    () => !window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  )
  const [hovering, setHovering] = useState(false)
  const n = projects.length
  const go = (i) => setIndex((i + n) % n)

  useEffect(() => {
    if (!playing || hovering) return
    const t = setTimeout(() => setIndex((i) => (i + 1) % n), SLIDE_MS)
    return () => clearTimeout(t)
  }, [index, playing, hovering, n])

  const p = projects[index]
  const Visual = visuals[p.id]

  return (
    <div
      className="deeds"
      onMouseEnter={() => setHovering(true)}
      onMouseLeave={() => setHovering(false)}
      aria-roledescription="carousel"
      aria-label="Selected projects"
    >
      <div className="deeds__slide" key={p.id} aria-live="polite">
        <div className="deeds__text">
          <p className="deeds__count mono">
            {String(index + 1).padStart(2, '0')} / {String(n).padStart(2, '0')} · {p.area}
          </p>
          <h3 className="deeds__title">{p.title}</h3>
          <p className="deeds__summary">{p.summary}</p>
          <p className="deeds__label">What I did</p>
          <p className="deeds__point">{p.points[0]}</p>
          <ul className="deeds__tools" aria-label="Tools">
            {p.stack.map((t) => (
              <li key={t}>
                <TechIcon name={t} />
                {t}
              </li>
            ))}
          </ul>
          <div className="deeds__links">
            <Link className="text-link" to={`/projects#${p.id}`}>
              Read the full deed
              <ArrowRight size={16} strokeWidth={1.5} aria-hidden="true" />
            </Link>
            <Link className="text-link text-link--quiet" to="/projects">
              All deeds
              <ArrowRight size={16} strokeWidth={1.5} aria-hidden="true" />
            </Link>
          </div>
        </div>
        <div className="deeds__visual">{Visual && <Visual />}</div>
      </div>

      <div className="deeds__controls">
        <div className="deeds__thumbs" role="tablist" aria-label="Choose a project">
          {projects.map((proj, i) => (
            <button
              key={proj.id}
              type="button"
              role="tab"
              aria-selected={i === index}
              aria-label={proj.title}
              className={`deeds__thumb${i === index ? ' is-active' : ''}`}
              onClick={() => go(i)}
            >
              <TechIcon name={proj.stack[0]} size="md" />
              {i === index && playing && !hovering && (
                <span className="deeds__timer" style={{ animationDuration: `${SLIDE_MS}ms` }} />
              )}
            </button>
          ))}
        </div>
        <div className="deeds__buttons">
          <button
            type="button"
            className="icon-btn"
            onClick={() => setPlaying((v) => !v)}
            aria-label={playing ? 'Pause the slides' : 'Play the slides'}
          >
            {playing ? <Pause size={16} strokeWidth={1.6} /> : <Play size={16} strokeWidth={1.6} />}
          </button>
          <button type="button" className="icon-btn" onClick={() => go(index - 1)} aria-label="Previous project">
            <ChevronLeft size={18} strokeWidth={1.6} />
          </button>
          <button type="button" className="icon-btn" onClick={() => go(index + 1)} aria-label="Next project">
            <ChevronRight size={18} strokeWidth={1.6} />
          </button>
        </div>
      </div>
    </div>
  )
}
