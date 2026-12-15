import { useState } from 'react'
import { ChessKnight } from 'lucide-react'
import { SectionTitle } from './ui.jsx'
import { chess } from '../data/cv.js'

const GLYPH = { k: '♚', q: '♛', r: '♜', b: '♝', n: '♞', p: '♟' }
const FILES = 'abcdefgh'

function Board({ opening }) {
  const size = 40
  const moved = new Set([opening.from, opening.to])
  return (
    <svg
      className="chess-board"
      viewBox={`0 0 ${size * 8} ${size * 8}`}
      role="img"
      aria-label={`Chessboard showing the ${opening.name}: ${opening.moves}`}
    >
      {opening.board.map((row, r) =>
        [...row].map((piece, f) => {
          const square = `${FILES[f]}${8 - r}`
          const dark = (r + f) % 2 === 1
          const white = piece !== '.' && piece === piece.toUpperCase()
          return (
            <g key={square}>
              <rect
                x={f * size}
                y={r * size}
                width={size}
                height={size}
                className={`chess-sq ${dark ? 'chess-sq--dark' : 'chess-sq--light'}${moved.has(square) ? ' chess-sq--move' : ''}`}
              />
              {piece !== '.' && (
                <text
                  x={f * size + size / 2}
                  y={r * size + size * 0.76}
                  textAnchor="middle"
                  className={`chess-piece ${white ? 'chess-piece--white' : 'chess-piece--black'}${square === opening.to ? ' is-new' : ''}`}
                >
                  {GLYPH[piece.toLowerCase()]}
                  {'︎'}
                </text>
              )}
            </g>
          )
        }),
      )}
    </svg>
  )
}

export default function ChessSection() {
  const [index, setIndex] = useState(0)
  const opening = chess.openings[index]
  return (
    <section className="band">
      <div className="container split">
        <SectionTitle title={chess.title} icon={ChessKnight} />
        <div className="split__body">
          <article className="card chess" data-spotlight>
            <figure className="chess__board" key={opening.name}>
              <Board opening={opening} />
              <figcaption className="mono">
                {opening.name} · {opening.moves}
              </figcaption>
            </figure>
            <div className="chess__text">
              <p className="chess__lead">{chess.lead}</p>
              <p>{chess.text}</p>
              <p className="chess__label">Favourite openings</p>
              <ul className="openings" role="tablist" aria-label="Favourite openings">
                {chess.openings.map((o, i) => (
                  <li key={o.name}>
                    <button
                      type="button"
                      role="tab"
                      aria-selected={i === index}
                      className={`opening${i === index ? ' is-active' : ''}`}
                      onClick={() => setIndex(i)}
                    >
                      <span className="opening__name">{o.name}</span>
                      <span className="opening__moves mono">{o.moves}</span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </article>
        </div>
      </div>
    </section>
  )
}
