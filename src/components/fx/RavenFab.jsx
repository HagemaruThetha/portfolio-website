import { Mail } from 'lucide-react'
import { Link } from 'react-router-dom'

// A floating contact button, always within reach
export default function RavenFab() {
  return (
    <Link className="raven-fab" to="/contact" aria-label="Contact me">
      <Mail size={20} strokeWidth={1.6} aria-hidden="true" />
      <span className="raven-fab__label">Contact me</span>
    </Link>
  )
}
