// PERSON C — Checkout (mock)
// TODO: form validation, on submit POST /api/orders, clearCart, navigate to /order-confirmation
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useCart } from '../context/CartContext.jsx'

export default function Checkout() {
  const { items, subtotal, clearCart } = useCart()
  const navigate = useNavigate()
  const [form, setForm] = useState({ name: '', email: '', address: '', city: '', zip: '', card: '' })

  const update = (k) => (e) => setForm({ ...form, [k]: e.target.value })

  const submit = (e) => {
    e.preventDefault()
    // TODO: replace with axios POST /api/orders
    alert(`Order placed!\n\nTotal: $${subtotal.toFixed(2)}\nThank you, ${form.name}.`)
    clearCart()
    navigate('/')
  }

  if (items.length === 0) {
    return (
      <div className="myn-placeholder">
        <h2>Nothing to check out</h2>
        <p>Add something to your bag first.</p>
      </div>
    )
  }

  return (
    <section className="myn-section">
      <div className="myn-container" style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: 40 }}>
        <form onSubmit={submit}>
          <h1 style={{ marginBottom: 30 }}>Checkout</h1>

          <h3 style={{ fontFamily: 'var(--myn-font-sans)', fontSize: 14, textTransform: 'uppercase', letterSpacing: '0.15em' }}>Shipping</h3>
          <div style={{ display: 'grid', gap: 14 }}>
            <div>
              <label className="myn-label">Full name</label>
              <input className="myn-input" required value={form.name} onChange={update('name')} />
            </div>
            <div>
              <label className="myn-label">Email</label>
              <input className="myn-input" type="email" required value={form.email} onChange={update('email')} />
            </div>
            <div>
              <label className="myn-label">Address</label>
              <input className="myn-input" required value={form.address} onChange={update('address')} />
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: 14 }}>
              <div>
                <label className="myn-label">City</label>
                <input className="myn-input" required value={form.city} onChange={update('city')} />
              </div>
              <div>
                <label className="myn-label">Zip</label>
                <input className="myn-input" required value={form.zip} onChange={update('zip')} />
              </div>
            </div>
          </div>

          <h3 style={{ fontFamily: 'var(--myn-font-sans)', fontSize: 14, textTransform: 'uppercase', letterSpacing: '0.15em', marginTop: 30 }}>Payment</h3>
          <div>
            <label className="myn-label">Card number (mock)</label>
            <input className="myn-input" required placeholder="4242 4242 4242 4242" value={form.card} onChange={update('card')} />
          </div>

          <button type="submit" className="myn-btn myn-btn-primary" style={{ marginTop: 30, width: '100%', justifyContent: 'center' }}>
            Place Order — ${subtotal.toFixed(2)}
          </button>
        </form>

        <aside style={{ background: 'var(--myn-bg-soft)', padding: 24, borderRadius: 'var(--myn-radius)', height: 'fit-content' }}>
          <h3 style={{ fontFamily: 'var(--myn-font-sans)', fontSize: 14, textTransform: 'uppercase', letterSpacing: '0.15em' }}>Order</h3>
          {items.map(i => (
            <div key={i.key} style={{ display: 'flex', justifyContent: 'space-between', padding: '6px 0', fontSize: 13 }}>
              <span>{i.name} × {i.qty}</span>
              <span>${(i.price * i.qty).toFixed(2)}</span>
            </div>
          ))}
          <div style={{ borderTop: '1px solid var(--myn-border)', marginTop: 14, paddingTop: 14, display: 'flex', justifyContent: 'space-between', fontWeight: 500 }}>
            <span>Total</span><span>${subtotal.toFixed(2)}</span>
          </div>
        </aside>
      </div>
    </section>
  )
}
