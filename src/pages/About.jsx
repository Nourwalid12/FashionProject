// PERSON A — About page
// TODO: brand story, sustainability commitments, team photos, contact info
export default function About() {
  return (
    <section className="myn-section">
      <div className="myn-container" style={{ maxWidth: 720 }}>
        <span style={{ fontSize: 11, letterSpacing: '0.3em', color: 'var(--myn-brown)' }}>ABOUT MYN</span>
        <h1 style={{ margin: '12px 0 32px' }}>Make Your Next Fit.</h1>
        <p style={{ fontSize: 17, lineHeight: 1.8, color: 'var(--myn-text)' }}>
          MYN is a curated fashion destination built for the modern wardrobe. We believe getting dressed
          should feel effortless, expressive, and a little bit fun.
        </p>
        <p style={{ fontSize: 17, lineHeight: 1.8, color: 'var(--myn-text)' }}>
          Our edit brings together considered pieces from contemporary brands — paired with our own
          outfit-planning tools so you can build looks before you buy.
        </p>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 24, marginTop: 60 }}>
          <Stat number="120+" label="Curated brands" />
          <Stat number="2K+" label="Pieces in rotation" />
          <Stat number="50K+" label="Outfits styled" />
        </div>
      </div>
    </section>
  )
}

function Stat({ number, label }) {
  return (
    <div style={{ textAlign: 'center', padding: '24px 12px', background: 'var(--myn-bg-soft)', borderRadius: 'var(--myn-radius)' }}>
      <p style={{ fontFamily: 'var(--myn-font-display)', fontSize: 36, color: 'var(--myn-brown)', margin: 0 }}>{number}</p>
      <p style={{ fontSize: 12, letterSpacing: '0.15em', textTransform: 'uppercase', color: 'var(--myn-text-muted)', margin: 0 }}>{label}</p>
    </div>
  )
}
