import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <div className="myn-placeholder">
      <span className="myn-placeholder-tag">404</span>
      <h2>Page not found</h2>
      <p>That page doesn't exist. Try the shop instead.</p>
      <Link to="/" className="myn-btn myn-btn-primary" style={{ marginTop: 24 }}>Back Home</Link>
    </div>
  )
}
