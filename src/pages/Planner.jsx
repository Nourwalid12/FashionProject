// PERSON C — Outfit Planner (drag & drop)
// TODO: HTML5 drag from sidebar to canvas. Save outfit (POST /api/outfits).
//       "Add all to bag" button calls addToCart for each item on the canvas.
//       Categorize sidebar tabs: Tops / Bottoms / Shoes / Accessories.
export default function Planner() {
  return (
    <section className="myn-section">
      <div className="myn-container">
        <header style={{ marginBottom: 32 }}>
          <span style={{ fontSize: 11, letterSpacing: '0.3em', color: 'var(--myn-brown)' }}>OUTFIT PLANNER</span>
          <h1 style={{ margin: '8px 0' }}>Build Your Fit</h1>
          <p style={{ color: 'var(--myn-text-muted)' }}>Drag pieces onto the canvas to create a look. Save it or add the whole fit to your bag.</p>
        </header>

        <div style={{ display: 'grid', gridTemplateColumns: '240px 1fr', gap: 24 }}>
          <aside style={{ background: '#fff', border: '1px solid var(--myn-border)', borderRadius: 'var(--myn-radius)', padding: 18, minHeight: 500 }}>
            <p className="myn-label">Closet</p>
            <p style={{ fontSize: 13, color: 'var(--myn-text-muted)' }}>
              TODO (Person C): list draggable clothing items here, grouped by category.
            </p>
          </aside>

          <div style={{
            background: 'var(--myn-bg-soft)',
            border: '2px dashed var(--myn-tan)',
            borderRadius: 'var(--myn-radius)',
            minHeight: 500,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            color: 'var(--myn-text-muted)'
          }}>
            Drop pieces here to build your outfit
          </div>
        </div>

        <div style={{ display: 'flex', gap: 12, marginTop: 24 }}>
          <button className="myn-btn myn-btn-primary">Add All to Bag</button>
          <button className="myn-btn myn-btn-outline">Save Outfit</button>
        </div>
      </div>
    </section>
  )
}
