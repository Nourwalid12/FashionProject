// PERSON C — Profile / Account
// TODO: tabs for Orders / Saved Outfits / Account Details. Fetch from /api/orders/me etc.
import { Link, Navigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'
import { useWishlist } from '../context/WishlistContext.jsx'

export default function Profile() {
  const { user, logout } = useAuth()
  const { items: wishlist } = useWishlist()

  if (!user) return <Navigate to="/login" replace />

  return (
    <section className="myn-section">
      <div className="myn-container">
        <header style={{ marginBottom: 40 }}>
          <span style={{ fontSize: 11, letterSpacing: '0.3em', color: 'var(--myn-brown)' }}>YOUR ACCOUNT</span>
          <h1 style={{ margin: '8px 0' }}>Hello, {user.name}</h1>
          <p style={{ color: 'var(--myn-text-muted)' }}>{user.email}</p>
        </header>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 20 }}>
          <Tile title="Saved Outfits" stat="0" link="/planner" cta="Build one →" />
          <Tile title="Wishlist" stat={wishlist.length} link="/wishlist" cta="View all →" />
          <Tile title="Orders" stat="0" link="#" cta="Order history" />
        </div>

        <button onClick={logout} className="myn-btn myn-btn-outline" style={{ marginTop: 40 }}>Sign Out</button>
      </div>
    </section>
  )
}

function Tile({ title, stat, link, cta }) {
  return (
    <Link to={link} style={{
      display: 'block', background: '#fff', border: '1px solid var(--myn-border)',
      borderRadius: 'var(--myn-radius)', padding: 28, textDecoration: 'none'
    }}>
      <p style={{ fontSize: 12, letterSpacing: '0.15em', textTransform: 'uppercase', color: 'var(--myn-text-muted)', margin: 0 }}>{title}</p>
      <p style={{ fontFamily: 'var(--myn-font-display)', fontSize: 42, color: 'var(--myn-dark)', margin: '8px 0 12px' }}>{stat}</p>
      <p style={{ fontSize: 13, color: 'var(--myn-brown)', margin: 0 }}>{cta}</p>
    </Link>
  )
}
