import { useEffect, useState } from 'react'
import ProductCard from '../components/ProductCard.jsx'
import { getNew } from '../data/products.js'
import { getNewProducts } from '../api/products.js'

export default function NewIn() {
  const [products, setProducts] = useState(getNew())
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    getNewProducts()
      .then(setProducts)
      .catch(() => setProducts(getNew()))
      .finally(() => setLoading(false))
  }, [])

  return (
    <section className="myn-section">
      <div className="myn-container">
        <header style={{ textAlign: 'center', marginBottom: 50 }}>
          <span style={{ fontSize: 11, letterSpacing: '0.3em', color: 'var(--myn-brown)' }}>JUST IN</span>
          <h1 style={{ margin: '12px 0' }}>New Arrivals</h1>
          <p style={{ color: 'var(--myn-text-muted)' }}>{loading ? 'Loading fresh pieces...' : 'Fresh pieces for the new season.'}</p>
        </header>
        <div className="myn-grid">
          {products.map(p => <ProductCard key={p.id} product={p} />)}
        </div>
      </div>
    </section>
  )
}
