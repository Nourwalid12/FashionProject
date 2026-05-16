import { Link } from 'react-router-dom'
import ProductCard from '../components/ProductCard.jsx'
import { PRODUCTS, CATEGORIES, BRANDS, getNew } from '../data/products.js'

export default function Home() {
  const newArrivals = getNew().concat(PRODUCTS).slice(0, 6)

  return (
    <>
      {/* HERO */}
      <section style={{
        background: 'var(--myn-bg)',
        padding: '60px 0 0',
        position: 'relative',
        overflow: 'hidden'
      }}>
        <div className="myn-container" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 40, alignItems: 'center', minHeight: 520 }}>
          <div>
            <h1 style={{ margin: '0 0 24px' }}>Make Your<br />Next Fit.</h1>
            <p style={{ fontSize: 17, color: 'var(--myn-text-muted)', maxWidth: 420, lineHeight: 1.7 }}>
              Find styles that match your vibe and story. Curated looks for every moment.
            </p>
            <div style={{ display: 'flex', gap: 20, marginTop: 36, alignItems: 'center' }}>
              <Link to="/shop" className="myn-btn myn-btn-primary">Explore Collection</Link>
              <Link to="/new-in" className="myn-btn myn-btn-ghost">
                Shop Now <span style={{ fontSize: 16 }}>→</span>
              </Link>
            </div>
          </div>
          <div style={{
            background: 'url(https://images.unsplash.com/photo-1488161628813-04466f872be2?w=900&q=80) center/cover',
            aspectRatio: '4/5',
            borderRadius: 'var(--myn-radius)',
            maxHeight: 560,
            width: '100%'
          }} />
        </div>

        {/* CATEGORY STRIP overlapping hero */}
        <div className="myn-container" style={{ marginTop: -40, position: 'relative', zIndex: 2 }}>
          <div style={{
            background: '#fff',
            borderRadius: 'var(--myn-radius)',
            padding: '24px 32px',
            display: 'grid',
            gridTemplateColumns: 'repeat(4, 1fr)',
            gap: 24,
            boxShadow: '0 1px 3px rgba(0,0,0,0.04)'
          }}>
            {CATEGORIES.map(c => (
              <Link key={c.slug} to="/categories" style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
                <div style={{
                  width: 70, height: 70, borderRadius: 6,
                  background: `url(${c.image}) center/cover`, flexShrink: 0
                }} />
                <div>
                  <p style={{ margin: 0, fontWeight: 500, fontSize: 14 }}>{c.name}</p>
                  <p style={{ margin: 0, fontSize: 12, color: 'var(--myn-text-muted)' }}>{c.sub}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* EDITORIAL BLOCKS */}
      <section className="myn-section">
        <div className="myn-container" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 18 }}>
          <EditorialCard
            tag=""
            title="New Season,"
            title2="New Stories"
            text="Discover pieces that speak to your style and become part of your journey."
            link="/new-in"
            linkLabel="Shop New In"
            image="https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=600&q=80"
          />
          <EditorialCard
            dark
            tag="LIMITED TIME"
            title="The Art of"
            title2="Slow Fashion"
            text="Thoughtfully made pieces that last beyond seasons."
            link="/inspiration"
            linkLabel="Discover More"
          />
          <EditorialCard
            tag=""
            title="Curated Looks"
            title2="For Every Mood"
            text="From everyday essentials to statement pieces, find looks that feel uniquely you."
            link="/inspiration"
            linkLabel="View Looks"
            image="https://images.unsplash.com/photo-1483985988355-763728e1935b?w=600&q=80"
          />
        </div>
      </section>

      {/* NEW ARRIVALS */}
      <section style={{ padding: '0 0 64px' }}>
        <div className="myn-container">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 32 }}>
            <h2 style={{ margin: 0 }}>New Arrivals</h2>
            <Link to="/shop" className="myn-btn myn-btn-ghost" style={{ padding: 0 }}>View All →</Link>
          </div>
          <div className="myn-grid">
            {newArrivals.map(p => <ProductCard key={p.id} product={p} />)}
          </div>
        </div>
      </section>

      {/* BRAND STRIP */}
      <section style={{ background: 'var(--myn-bg-soft)', padding: '40px 0', borderRadius: 'var(--myn-radius)' }}>
        <div className="myn-container" style={{
          display: 'flex', justifyContent: 'space-around', alignItems: 'center',
          flexWrap: 'wrap', gap: 24
        }}>
          {BRANDS.map(b => (
            <span key={b} style={{
              fontFamily: 'var(--myn-font-display)',
              fontSize: 22, color: 'var(--myn-text-muted)', letterSpacing: '0.05em'
            }}>{b}</span>
          ))}
        </div>
      </section>
    </>
  )
}

function EditorialCard({ tag, title, title2, text, link, linkLabel, image, dark }) {
  const bg = dark ? 'var(--myn-brown)' : 'var(--myn-bg-soft)'
  const color = dark ? '#fff' : 'var(--myn-dark)'
  const sub = dark ? 'rgba(255,255,255,0.8)' : 'var(--myn-text-muted)'
  return (
    <div style={{
      background: bg,
      borderRadius: 'var(--myn-radius)',
      padding: 28,
      minHeight: 280,
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'space-between',
      position: 'relative',
      overflow: 'hidden',
      color
    }}>
      {tag && <span style={{ fontSize: 11, letterSpacing: '0.25em', color: dark ? '#fff' : 'var(--myn-brown)' }}>{tag}</span>}
      <div style={{ position: 'relative', zIndex: 1 }}>
        <h3 style={{ color, fontSize: 28, margin: '12px 0 16px' }}>{title}<br />{title2}</h3>
        <p style={{ color: sub, fontSize: 13, maxWidth: 260, marginBottom: 24 }}>{text}</p>
        <Link to={link} style={{
          fontSize: 12, letterSpacing: '0.15em', textTransform: 'uppercase',
          color, borderBottom: `1px solid ${color}`, paddingBottom: 4
        }}>{linkLabel} →</Link>
      </div>
      {image && (
        <div style={{
          position: 'absolute', right: -40, bottom: 0, top: 0, width: '55%',
          background: `url(${image}) center/cover`, opacity: 0.85,
          maskImage: 'linear-gradient(to left, black 50%, transparent)',
          WebkitMaskImage: 'linear-gradient(to left, black 50%, transparent)'
        }} />
      )}
    </div>
  )
}
