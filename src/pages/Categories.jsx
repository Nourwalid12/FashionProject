// PERSON B — Categories landing
// TODO: clicking a category should navigate to /shop?category=clothing (filter prefilled)
import { Link } from 'react-router-dom'
import { CATEGORIES } from '../data/products.js'

export default function Categories() {
  return (
    <section className="myn-section">
      <div className="myn-container">
        <header style={{ textAlign: 'center', marginBottom: 50 }}>
          <h1>Shop by Category</h1>
          <p style={{ color: 'var(--myn-text-muted)' }}>Curated collections to fit every mood.</p>
        </header>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 20 }}>
          {CATEGORIES.map(c => (
            <Link to="/shop" key={c.slug} style={{ display: 'block', textDecoration: 'none' }}>
              <div style={{
                background: `url(${c.image}) center/cover`,
                aspectRatio: '3/4',
                borderRadius: 'var(--myn-radius)',
                display: 'flex', alignItems: 'flex-end', padding: 24,
                position: 'relative'
              }}>
                <div style={{
                  background: 'rgba(255,255,255,0.92)',
                  padding: '14px 18px', borderRadius: 'var(--myn-radius-sm)', width: '100%'
                }}>
                  <p style={{ margin: 0, fontWeight: 500, color: 'var(--myn-dark)' }}>{c.name}</p>
                  <p style={{ margin: 0, fontSize: 12, color: 'var(--myn-text-muted)' }}>{c.sub}</p>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
