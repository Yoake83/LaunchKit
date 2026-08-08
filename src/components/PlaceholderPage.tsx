import { Link } from 'react-router-dom'
import './PlaceholderPage.css'

export default function PlaceholderPage({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string
  title: string
  description: string
}) {
  return (
    <div className="placeholder-page">
      <div className="placeholder-card">
        <span className="placeholder-eyebrow mono">{eyebrow}</span>
        <h1>{title}</h1>
        <p>{description}</p>
        <Link to="/" className="placeholder-back">← Back to home</Link>
      </div>
    </div>
  )
}
