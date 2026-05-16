// PERSON B — Wishlist page
import { Link } from 'react-router-dom'
import ProductCard from '../components/ProductCard.jsx'
import { useWishlist } from '../context/WishlistContext.jsx'

export default function Wishlist() {
  const { items } = useWishlist()

  if (items.length === 0) {
    return (
      <div className="myn-placeholder">
        <span className="myn-placeholder-tag">WISHLIST</span>
        <h2>No saved items yet</h2>
        <p>Tap the heart on any product to save it for later.</p>
        <Link to="/shop" className="myn-btn myn-btn-primary" style={{ marginTop: 24 }}>Browse Shop</Link>
      </div>
    )
  }

  return (
    <section className="myn-section">
      <div className="myn-container">
        <header style={{ marginBottom: 40 }}>
          <h1>Your Wishlist</h1>
          <p style={{ color: 'var(--myn-text-muted)' }}>{items.length} saved {items.length === 1 ? 'piece' : 'pieces'}</p>
        </header>
        <div className="myn-grid">
          {items.map(p => <ProductCard key={p.id} product={p} />)}
        </div>
      </div>
    </section>
  )
}
