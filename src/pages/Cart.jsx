// PERSON C — Cart page
// Already wired to CartContext. Add empty-state polish and a "you might also like" rail.
import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext.jsx'

export default function Cart() {
  const { items, removeFromCart, updateQty, subtotal } = useCart()

  if (items.length === 0) {
    return (
      <div className="myn-placeholder">
        <span className="myn-placeholder-tag">YOUR BAG</span>
        <h2>Your bag is empty</h2>
        <p>Start adding pieces from the shop.</p>
        <Link to="/shop" className="myn-btn myn-btn-primary" style={{ marginTop: 24 }}>Explore Collection</Link>
      </div>
    )
  }

  return (
    <section className="myn-section">
      <div className="myn-container" style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: 40 }}>
        <div>
          <h1 style={{ marginBottom: 24 }}>Your Bag</h1>
          {items.map(item => (
            <div key={item.key} style={{
              display: 'grid', gridTemplateColumns: '80px 1fr auto', gap: 18, alignItems: 'center',
              padding: '18px 0', borderBottom: '1px solid var(--myn-border)'
            }}>
              <img src={item.image} alt={item.name} style={{ width: 80, height: 80, objectFit: 'cover', borderRadius: 6 }} />
              <div>
                <p style={{ margin: 0, fontWeight: 500 }}>{item.name}</p>
                <p style={{ margin: '4px 0', fontSize: 12, color: 'var(--myn-text-muted)' }}>
                  Size {item.size} {item.color && '· '} <span style={{ display: 'inline-block', width: 10, height: 10, borderRadius: '50%', background: item.color, verticalAlign: 'middle' }} />
                </p>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginTop: 6 }}>
                  <button onClick={() => updateQty(item.key, item.qty - 1)} style={qtyBtn}>−</button>
                  <span style={{ minWidth: 24, textAlign: 'center' }}>{item.qty}</span>
                  <button onClick={() => updateQty(item.key, item.qty + 1)} style={qtyBtn}>+</button>
                  <button onClick={() => removeFromCart(item.key)} style={{ ...qtyBtn, marginLeft: 12, border: 'none', color: 'var(--myn-text-muted)' }}>Remove</button>
                </div>
              </div>
              <p style={{ margin: 0, fontWeight: 500 }}>${(item.price * item.qty).toFixed(2)}</p>
            </div>
          ))}
        </div>

        <aside style={{ background: 'var(--myn-bg-soft)', padding: 24, borderRadius: 'var(--myn-radius)', height: 'fit-content' }}>
          <h3 style={{ fontFamily: 'var(--myn-font-sans)', fontSize: 16, letterSpacing: '0.1em', textTransform: 'uppercase' }}>Summary</h3>
          <div style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 0' }}>
            <span>Subtotal</span><span>${subtotal.toFixed(2)}</span>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 0', color: 'var(--myn-text-muted)' }}>
            <span>Shipping</span><span>Calculated at checkout</span>
          </div>
          <div style={{ borderTop: '1px solid var(--myn-border)', marginTop: 14, paddingTop: 14, display: 'flex', justifyContent: 'space-between', fontSize: 17, fontWeight: 500 }}>
            <span>Total</span><span>${subtotal.toFixed(2)}</span>
          </div>
          <Link to="/checkout" className="myn-btn myn-btn-primary" style={{ width: '100%', justifyContent: 'center', marginTop: 18 }}>
            Checkout →
          </Link>
        </aside>
      </div>
    </section>
  )
}

const qtyBtn = {
  width: 28, height: 28, border: '1px solid var(--myn-border)',
  background: '#fff', cursor: 'pointer', borderRadius: 4
}
