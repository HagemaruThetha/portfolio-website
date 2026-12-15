// The hero ribbon, drawn after the "Ribbon" gradient in Danny Stuart's
// "Gradients made from code": one curved crescent sweeping from the bottom left
// to the top right, red through its body, a blue rim on its upper edge and a
// pale glow where the tip catches the light. Grain sits on top.
// A lens: thin at the bottom-left tip, widest in the middle, thin again at the top right
const BODY =
  'M150 1000 C 170 690 430 330 1010 30 C 860 250 780 660 150 1000 Z'

export default function HeroRibbon() {
  return (
    <div className="hero-ribbon" aria-hidden="true">
      <svg className="hero-ribbon__svg" viewBox="0 0 1000 1000" preserveAspectRatio="xMidYMid slice">
        <defs>
          <linearGradient id="rb-body" x1="0.15" y1="0.35" x2="0.7" y2="0.85">
            <stop offset="0" stopColor="#ff5a36" />
            <stop offset="0.35" stopColor="#f0402a" />
            <stop offset="0.7" stopColor="#c8261c" />
            <stop offset="1" stopColor="#6e0c0a" />
          </linearGradient>
          <linearGradient id="rb-rim" x1="0" y1="1" x2="1" y2="0">
            <stop offset="0" stopColor="#2f86ff" />
            <stop offset="0.5" stopColor="#3f9bff" />
            <stop offset="0.82" stopColor="#6db8ff" />
            <stop offset="1" stopColor="#ffb3a0" />
          </linearGradient>
          <radialGradient id="rb-tip" cx="0.86" cy="0.06" r="0.13">
            <stop offset="0" stopColor="#ffd2c2" stopOpacity="0.75" />
            <stop offset="1" stopColor="#ffd2c2" stopOpacity="0" />
          </radialGradient>
          <filter id="rb-soft" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="16" />
          </filter>
          <filter id="rb-softer" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="34" />
          </filter>
          <filter id="rb-grain" x="0" y="0" width="100%" height="100%">
            <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="2" stitchTiles="stitch" />
            <feColorMatrix type="saturate" values="0" />
            <feComponentTransfer>
              <feFuncA type="table" tableValues="0 0.55" />
            </feComponentTransfer>
            <feComposite in2="SourceGraphic" operator="in" />
          </filter>
        </defs>

        <g className="hero-ribbon__shape">
          {/* Wide bloom around the whole ribbon */}
          <path d={BODY} fill="url(#rb-body)" filter="url(#rb-softer)" opacity="0.45" />
          {/* Blue rim: the body nudged up and left, so its edge shows above the red */}
          <path className="hero-ribbon__rim" d={BODY} fill="url(#rb-rim)" filter="url(#rb-soft)" />
          {/* Red body */}
          <path className="hero-ribbon__body" d={BODY} fill="url(#rb-body)" filter="url(#rb-soft)" />
          {/* Pale light at the tip */}
          <rect width="1000" height="1000" fill="url(#rb-tip)" />
          {/* Grain, only where the ribbon is */}
          <path d={BODY} fill="#fff" filter="url(#rb-grain)" opacity="0.5" style={{ mixBlendMode: 'soft-light' }} />
        </g>
      </svg>
    </div>
  )
}
