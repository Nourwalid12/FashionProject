// PERSON A — Inspiration / Lookbook feed
// TODO: outfit-of-the-day posts with hotspots that link to the products worn,
//       editorial articles, user-shared outfits.
export default function Inspiration() {
  const looks = [
    { title: 'The Off-Duty Edit', tag: 'WEEKEND', image: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=800&q=80' },
    { title: 'Quiet Luxury', tag: 'EDITORIAL', image: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?w=800&q=80' },
    { title: 'Layered for Cooler Days', tag: 'AUTUMN', image: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=800&q=80' },
    { title: 'Soft Neutrals', tag: 'EVERYDAY', image: 'https://images.unsplash.com/photo-1488161628813-04466f872be2?w=800&q=80' }
  ]
  return (
    <section className="myn-section">
      <div className="myn-container">
        <header style={{ textAlign: 'center', marginBottom: 50 }}>
          <span style={{ fontSize: 11, letterSpacing: '0.3em', color: 'var(--myn-brown)' }}>INSPIRATION</span>
          <h1 style={{ margin: '12px 0' }}>The Lookbook</h1>
          <p style={{ color: 'var(--myn-text-muted)' }}>Curated outfits and styling stories from our editors.</p>
        </header>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
          {looks.map(l => (
            <div key={l.title} style={{
              background: `url(${l.image}) center/cover`,
              aspectRatio: '4/5', borderRadius: 'var(--myn-radius)',
              display: 'flex', alignItems: 'flex-end', padding: 28,
              color: '#fff'
            }}>
              <div>
                <span style={{ fontSize: 11, letterSpacing: '0.3em' }}>{l.tag}</span>
                <h3 style={{ color: '#fff', margin: '8px 0 0' }}>{l.title}</h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
