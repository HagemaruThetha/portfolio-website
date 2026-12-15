import { useEffect, useState } from 'react'

const lines = ['Resolving zharifzhafran.xyz...', 'Provisioning instance...', 'Loading portfolio...']

// A short boot sequence once per visit, then the gradient curtain lifts
export default function Intro() {
  const [phase, setPhase] = useState(() => {
    try {
      if (sessionStorage.getItem('hz-intro')) return 'done'
    } catch {
      /* storage blocked: show the intro */
    }
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return 'done'
    return 'boot'
  })
  const [shown, setShown] = useState(0)

  // Schedule the whole sequence once; changing phase must not cancel the later steps
  const booting = phase === 'boot'
  useEffect(() => {
    if (!booting) return
    const end = 260 + lines.length * 330
    const timers = lines.map((_, i) => setTimeout(() => setShown(i + 1), 260 + i * 330))
    timers.push(setTimeout(() => setPhase((p) => (p === 'boot' ? 'open' : p)), end + 500))
    timers.push(setTimeout(() => setPhase('done'), end + 1500))
    return () => timers.forEach(clearTimeout)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  useEffect(() => {
    if (phase === 'done') {
      try {
        sessionStorage.setItem('hz-intro', '1')
      } catch {
        /* ignore */
      }
    }
  }, [phase])

  if (phase === 'done') return null

  return (
    <div
      className={`intro${phase === 'open' ? ' is-open' : ''}`}
      role="presentation"
      onClick={() => setPhase('done')}
    >
      <div className="intro__gate intro__gate--left" />
      <div className="intro__gate intro__gate--right" />
      <div className="intro__panel">
        <span className="intro__mark" aria-hidden="true">ZZ</span>
        <ul className="intro__log">
          {lines.map((l, i) => (
            <li key={l} className={i < shown ? 'is-on' : ''}>
              {l}
              <span className="intro__ok">OK</span>
            </li>
          ))}
          <li className={shown === lines.length ? 'is-on intro__welcome' : 'intro__welcome'}>
            Zharif Zhafran · Cloud Engineer
          </li>
        </ul>
        <span className="intro__skip">Click to enter</span>
      </div>
    </div>
  )
}
