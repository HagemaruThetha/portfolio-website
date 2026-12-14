import { useEffect, useRef } from 'react'

// Words light up from dim to gold as the paragraph scrolls through the view
export default function ScrollFillText({ text, className = '' }) {
  const ref = useRef(null)
  const words = text.split(' ')

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const spans = el.querySelectorAll('.fill-word')
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      spans.forEach((s) => s.classList.add('is-lit'))
      return
    }
    let frame
    const update = () => {
      const r = el.getBoundingClientRect()
      const vh = window.innerHeight
      // 0 when the block's top hits 85% of the screen, 1 when its bottom reaches 45%
      const p = Math.min(1, Math.max(0, (vh * 0.85 - r.top) / (r.height + vh * 0.4)))
      const lit = Math.round(p * spans.length)
      spans.forEach((s, i) => s.classList.toggle('is-lit', i < lit))
      frame = null
    }
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [text])

  return (
    <p ref={ref} className={`fill-text ${className}`}>
      {words.map((w, i) => (
        <span key={i} className="fill-word">
          {w}{' '}
        </span>
      ))}
    </p>
  )
}
