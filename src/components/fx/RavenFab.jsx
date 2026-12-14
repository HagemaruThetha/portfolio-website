import { Bird } from 'lucide-react'
import { Link } from 'react-router-dom'

// A floating wax seal that opens the raven form, always within reach
export default function RavenFab() {
  return (
    <Link className="raven-fab" to="/contact" aria-label="Send a raven">
      <Bird size={22} strokeWidth={1.6} aria-hidden="true" />
      <span className="raven-fab__label">Send a raven</span>
    </Link>
  )
}
