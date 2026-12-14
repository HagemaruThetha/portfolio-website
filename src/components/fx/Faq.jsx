import { useState } from 'react'
import { Plus } from 'lucide-react'
import { SectionTitle } from '../ui.jsx'
import { faq } from '../../data/cv.js'

// Questions from the Realm: an accordion, one answer open at a time
export default function Faq() {
  const [open, setOpen] = useState(0)
  const half = Math.ceil(faq.length / 2)
  const columns = [faq.slice(0, half), faq.slice(half)]
  return (
    <section className="band">
      <div className="container">
        <SectionTitle title="Questions from the Realm" />
        <div className="faq">
          {columns.map((col, c) => (
            <div key={c} className="faq__col">
              {col.map((item, j) => {
                const i = c * half + j
                const isOpen = open === i
                return (
                  <div key={item.q} className={`faq__item${isOpen ? ' is-open' : ''}`}>
                    <button
                      type="button"
                      className="faq__q"
                      aria-expanded={isOpen}
                      aria-controls={`faq-${i}`}
                      onClick={() => setOpen(isOpen ? -1 : i)}
                    >
                      {item.q}
                      <Plus className="faq__icon" size={16} strokeWidth={1.6} aria-hidden="true" />
                    </button>
                    <div id={`faq-${i}`} className="faq__a" role="region" hidden={!isOpen}>
                      <p>{item.a}</p>
                    </div>
                  </div>
                )
              })}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
