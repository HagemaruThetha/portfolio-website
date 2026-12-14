import { useEffect } from 'react'

// Reveal sections, cards and headings as they scroll into view.
// Runs again on every page change so new content is picked up.
export function useReveal(key) {
  useEffect(() => {
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const targets = document.querySelectorAll(
      '[data-reveal], .section-title, .page-header h1, .card, .layer, .entry, .row, .role-link, .focus, .why-card, .faq__item',
    )
    if (calm || !('IntersectionObserver' in window)) {
      targets.forEach((el) => el.classList.add('is-visible'))
      return
    }
    // Stagger siblings that arrive together
    const io = new IntersectionObserver(
      (entries) => {
        let n = 0
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return
          entry.target.style.setProperty('--reveal-delay', `${Math.min(n++, 5) * 70}ms`)
          entry.target.classList.add('is-visible')
          io.unobserve(entry.target)
        })
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.08 },
    )
    targets.forEach((el) => {
      el.classList.add('reveal')
      io.observe(el)
    })
    return () => io.disconnect()
  }, [key])
}

// Torchlight: cards marked data-spotlight glow where the pointer is
export function useSpotlight() {
  useEffect(() => {
    const move = (e) => {
      const card = e.target.closest?.('[data-spotlight]')
      if (!card) return
      const r = card.getBoundingClientRect()
      card.style.setProperty('--mx', `${e.clientX - r.left}px`)
      card.style.setProperty('--my', `${e.clientY - r.top}px`)
    }
    window.addEventListener('pointermove', move, { passive: true })
    return () => window.removeEventListener('pointermove', move)
  }, [])
}
