import { Link } from 'react-router-dom'
import { useWishlist } from '../context/WishlistContext.jsx'

export default function ProductCard({ product }) {
  const { toggle, has } = useWishlist()
  const isWished = has(product.id)

  return (
    <div className="myn-card">
      <Link to={`/shop/${product.id}`} style={{ display: 'block' }}>
        <div className="myn-card-image">
          <img src={product.image} alt={product.name} loading="lazy" />
        </div>
      </Link>
      <button
        className={`myn-card-heart ${isWished ? 'active' : ''}`}
        onClick={(e) => { e.preventDefault(); toggle(product) }}
        aria-label={isWished ? 'Remove from wishlist' : 'Add to wishlist'}
      >
        <svg fill={isWished ? 'currentColor' : 'none'} viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
          <path d="M12 21s-7-4.5-9.5-9C1 9 2.5 5 6 5c2 0 3.5 1.5 4 2.5C10.5 6.5 12 5 14 5c3.5 0 5 4 3.5 7-2.5 4.5-9.5 9-9.5 9z" strokeLinejoin="round" />
        </svg>
      </button>
      <Link to={`/shop/${product.id}`} style={{ display: 'block' }}>
        <p className="myn-card-name">{product.name}</p>
        <p className="myn-card-price">${product.price.toFixed(2)}</p>
        {product.colors?.length > 0 && (
          <div className="myn-card-swatches">
            {product.colors.map(c => (
              <span key={c} className="myn-swatch" style={{ background: c }} />
            ))}
          </div>
        )}
      </Link>
    </div>
  )
}
