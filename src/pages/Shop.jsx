import { useEffect, useState } from 'react'
import ProductCard from '../components/ProductCard.jsx'
import { PRODUCTS } from '../data/products.js'
import { getProducts } from '../api/products.js'

export default function Shop() {
  const [products, setProducts] = useState(PRODUCTS)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    getProducts()
      .then(setProducts)
      .catch(() => setProducts(PRODUCTS))
      .finally(() => setLoading(false))
  }, [])

  return (
    <section className="myn-section">
      <div className="myn-container">
        <header style={{ marginBottom: 40 }}>
          <span style={{ fontSize: 11, letterSpacing: '0.3em', color: 'var(--myn-brown)' }}>THE STORE</span>
          <h1 style={{ margin: '8px 0' }}>Shop All</h1>
          <p style={{ color: 'var(--myn-text-muted)' }}>{loading ? 'Loading pieces...' : `${products.length} pieces`}</p>
        </header>

        <div className="myn-grid">
          {products.map(p => <ProductCard key={p.id} product={p} />)}
        </div>
      </div>
    </section>
  )
}
