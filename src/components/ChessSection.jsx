import { ChessKnight } from 'lucide-react'
import { SectionTitle } from './ui.jsx'
import { chess } from '../data/cv.js'

// The position after 1. e4 e5 2. Nf3 Nc6 3. Bc4 (the Italian Game), rank 8 first
const BOARD = [
  'r.bqkbnr',
  'pppp.ppp',
  '..n.....',
  '....p...',
  '..B.P...',
  '.....N..',
  'PPPP.PPP',
  'RNBQK..R',
]

const GLYPH = { k: '♚', q: '♛', r: '♜', b: '♝', n: '♞', p: '♟' }
// The last move, Bc4, came from f1
const HIGHLIGHT = new Set(['f1', 'c4'])
const FILES = 'abcdefgh'

function Board() {
  const size = 40
  return (
    <svg className="chess-board" viewBox={`0 0 ${size * 8} ${size * 8}`} role="img" aria-label={`Chessboard showing the ${chess.opening}: ${chess.moves}`}>
      {BOARD.map((row, r) =>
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
                className={`chess-sq ${dark ? 'chess-sq--dark' : 'chess-sq--light'}${HIGHLIGHT.has(square) ? ' chess-sq--move' : ''}`}
              />
              {piece !== '.' && (
                <text
                  x={f * size + size / 2}
                  y={r * size + size * 0.76}
                  textAnchor="middle"
                  className={`chess-piece ${white ? 'chess-piece--white' : 'chess-piece--black'}`}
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
  return (
    <section className="band">
      <div className="container split">
        <SectionTitle title={chess.title} icon={ChessKnight} />
        <div className="split__body">
          <article className="card chess" data-spotlight>
            <figure className="chess__board">
              <Board />
              <figcaption className="mono">
                {chess.opening} · {chess.moves}
              </figcaption>
            </figure>
            <div className="chess__text">
              <p className="chess__lead">{chess.lead}</p>
              <p>{chess.text}</p>
            </div>
          </article>
        </div>
      </div>
    </section>
  )
}
