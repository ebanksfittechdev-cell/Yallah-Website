import { useOpenStatus } from '../lib/useOpenStatus.js'
import './OpenStatus.css'

export default function OpenStatus({ className = '' }) {
  const s = useOpenStatus()
  const tone = s.open ? (s.closingSoon ? 'soon' : 'open') : 'closed'
  return (
    <p className={`status status--${tone} ${className}`} role="status">
      <span className="status__dot" aria-hidden="true" />
      <strong>{s.label}</strong>
      {s.detail && <span className="status__detail">· {s.detail}</span>}
    </p>
  )
}
