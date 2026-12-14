// Illustrations for the projects without a diagram of their own.
// They show the kind of output each project produced, not real data.

// K-Means on honeypot sessions: three attacker groups on two PCA axes
export function ClusterVisual() {
  const clusters = [
    { cx: 90, cy: 150, color: '#e04a4a', n: 22, spread: 26, name: 'Brute force' },
    { cx: 230, cy: 80, color: '#e2b85c', n: 18, spread: 22, name: 'Recon' },
    { cx: 300, cy: 170, color: '#43b8a6', n: 14, spread: 20, name: 'Malware drop' },
  ]
  // A fixed pseudo random sequence keeps the picture identical on every render
  let seed = 7
  const rand = () => {
    seed = (seed * 9301 + 49297) % 233280
    return seed / 233280
  }
  return (
    <figure className="deed-visual">
      <figcaption className="deed-visual__bar">
        <span>cowrie-sessions · k-means (k = 3)</span>
        <span>Illustration</span>
      </figcaption>
      <svg viewBox="0 0 380 240" className="deed-visual__svg" aria-hidden="true">
        <g stroke="rgba(201,162,74,0.18)">
          {[40, 90, 140, 190].map((y) => (
            <line key={y} x1="30" x2="370" y1={y} y2={y} />
          ))}
        </g>
        <line x1="30" y1="210" x2="370" y2="210" stroke="#9c8c72" />
        <line x1="30" y1="20" x2="30" y2="210" stroke="#9c8c72" />
        <text x="360" y="228" textAnchor="end" className="deed-visual__axis">PC1</text>
        <text x="12" y="30" className="deed-visual__axis">PC2</text>
        {clusters.map((c) => (
          <g key={c.name}>
            {Array.from({ length: c.n }, (_, i) => {
              const a = rand() * Math.PI * 2
              const r = Math.sqrt(rand()) * c.spread
              return <circle key={i} cx={c.cx + Math.cos(a) * r} cy={c.cy + Math.sin(a) * r * 0.8} r="3.2" fill={c.color} opacity="0.85" />
            })}
            <circle cx={c.cx} cy={c.cy} r="6" fill="none" stroke={c.color} strokeWidth="2" />
          </g>
        ))}
      </svg>
      <ul className="deed-visual__legend">
        {clusters.map((c) => (
          <li key={c.name}>
            <i style={{ background: c.color }} />
            {c.name}
          </li>
        ))}
      </ul>
    </figure>
  )
}

// ELK SIEM: a few alerts as they would appear in Kibana
export function AlertsVisual() {
  const rows = [
    ['09:14:02', '203.0.113.24', 'SSH brute force, 412 failed logins', 'High'],
    ['09:16:47', '198.51.100.7', 'Port scan across 1,024 ports', 'Medium'],
    ['09:21:10', '203.0.113.88', 'Login from unusual country', 'Medium'],
    ['09:33:55', '192.0.2.140', 'Malware hash matched on download', 'Critical'],
    ['09:40:18', '198.51.100.61', 'Repeated 404s on admin paths', 'Low'],
  ]
  return (
    <figure className="deed-visual">
      <figcaption className="deed-visual__bar">
        <span>kibana · security alerts</span>
        <span>Illustration</span>
      </figcaption>
      <table className="alerts">
        <thead>
          <tr>
            <th>Time</th>
            <th>Source</th>
            <th>Event</th>
            <th>Severity</th>
          </tr>
        </thead>
        <tbody>
          {rows.map(([t, ip, ev, sev]) => (
            <tr key={t}>
              <td>{t}</td>
              <td>{ip}</td>
              <td>{ev}</td>
              <td>
                <span className={`sev sev--${sev.toLowerCase()}`}>{sev}</span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </figure>
  )
}
