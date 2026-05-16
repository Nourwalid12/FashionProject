import { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { getProduct } from '../data/products.js'
import { getProductById } from '../api/products.js'
import { useCart } from '../context/CartContext.jsx'
import { useWishlist } from '../context/WishlistContext.jsx'

export default function ProductDetail() {
  const { id } = useParams()
  const [product, setProduct] = useState(() => getProduct(id))
  const [loading, setLoading] = useState(true)
  const { addToCart } = useCart()
  const { toggle, has } = useWishlist()
  const [size, setSize] = useState(product?.sizes?.[0])
  const [color, setColor] = useState(product?.colors?.[0])

  useEffect(() => {
    setLoading(true)
    getProductById(id)
      .then((backendProduct) => {
        setProduct(backendProduct)
        setSize(backendProduct.sizes?.[0])
        setColor(backendProduct.colors?.[0])
      })
      .catch(() => {
        const localProduct = getProduct(id)
        setProduct(localProduct)
        setSize(localProduct?.sizes?.[0])
        setColor(localProduct?.colors?.[0])
      })
      .finally(() => setLoading(false))
  }, [id])

  if (!product) {
    return (
      <div className="myn-placeholder">
        <h2>{loading ? 'Loading product...' : 'Product not found'}</h2>
        <Link to="/shop" className="myn-btn myn-btn-outline">Back to shop</Link>
      </div>
    )
  }

  return (
    <section className="myn-section">
      <div className="myn-container" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 60 }}>
        <div style={{ background: 'var(--myn-cream)', borderRadius: 'var(--myn-radius)', overflow: 'hidden' }}>
          <img src={product.image} alt={product.name} style={{ width: '100%' }} />
        </div>
        <div>
          <p style={{ fontSize: 12, letterSpacing: '0.2em', color: 'var(--myn-text-muted)' }}>{product.category.toUpperCase()}</p>
          <h1 style={{ fontSize: 36, marginTop: 8 }}>{product.name}</h1>
          <p style={{ fontSize: 22, color: 'var(--myn-brown)' }}>${product.price.toFixed(2)}</p>
          <p style={{ color: 'var(--myn-text-muted)', margin: '20px 0' }}>{product.description}</p>

          {product.colors.length > 0 && (
            <div style={{ margin: '20px 0' }}>
              <span className="myn-label">Color</span>
              <div style={{ display: 'flex', gap: 10, marginTop: 6 }}>
                {product.colors.map(c => (
                  <button key={c} onClick={() => setColor(c)} aria-label={c} style={{
                    width: 26, height: 26, borderRadius: '50%', background: c,
                    border: color === c ? '2px solid var(--myn-dark)' : '1px solid var(--myn-border)',
                    cursor: 'pointer'
                  }} />
                ))}
              </div>
            </div>
          )}

          {product.sizes.length > 0 && (
            <div style={{ margin: '20px 0' }}>
              <span className="myn-label">Size</span>
              <div style={{ display: 'flex', gap: 8, marginTop: 6, flexWrap: 'wrap' }}>
                {product.sizes.map(s => (
                  <button key={s} onClick={() => setSize(s)} style={{
                    padding: '10px 18px', fontSize: 13, cursor: 'pointer',
                    background: size === s ? 'var(--myn-dark)' : '#fff',
                    color: size === s ? '#fff' : 'var(--myn-dark)',
                    border: '1px solid ' + (size === s ? 'var(--myn-dark)' : 'var(--myn-border)'),
                    borderRadius: 'var(--myn-radius-sm)'
                  }}>{s}</button>
                ))}
              </div>
            </div>
          )}

          <div style={{ display: 'flex', gap: 12, marginTop: 30 }}>
            <button className="myn-btn myn-btn-primary" onClick={() => addToCart(product, 1, { size, color })}>
              Add to Bag
            </button>
            <button className="myn-btn myn-btn-outline" onClick={() => toggle(product)}>
              {has(product.id) ? 'Saved' : 'Save'}
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
