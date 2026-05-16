// PERSON C — Login / Signup
// TODO: form validation, error messages, "forgot password" link.
//       Replace AuthContext.login with axios POST /api/auth/login when backend is ready.
import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'

export default function Login() {
  const [mode, setMode] = useState('login') // 'login' | 'signup'
  const [form, setForm] = useState({ name: '', email: '', password: '' })
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const { login, signup } = useAuth()
  const navigate = useNavigate()

  const submit = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)
    try {
      if (mode === 'login') await login(form.email, form.password)
      else await signup(form.name, form.email, form.password)
      navigate('/profile')
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <section className="myn-section">
      <div className="myn-container" style={{ maxWidth: 420 }}>
        <header style={{ textAlign: 'center', marginBottom: 30 }}>
          <h1 style={{ fontSize: 36 }}>{mode === 'login' ? 'Welcome back' : 'Create an account'}</h1>
          <p style={{ color: 'var(--myn-text-muted)' }}>
            {mode === 'login' ? 'Sign in to your MYN account.' : 'Join MYN to save outfits and check out faster.'}
          </p>
        </header>

        <form onSubmit={submit} style={{ display: 'grid', gap: 14 }}>
          {mode === 'signup' && (
            <div>
              <label className="myn-label">Name</label>
              <input className="myn-input" required value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} />
            </div>
          )}
          <div>
            <label className="myn-label">Email</label>
            <input className="myn-input" type="email" required value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} />
          </div>
          <div>
            <label className="myn-label">Password</label>
            <input className="myn-input" type="password" required minLength="6" value={form.password} onChange={e => setForm({ ...form, password: e.target.value })} />
          </div>

          {error && <p style={{ color: '#c0392b', fontSize: 13, margin: 0 }}>{error}</p>}

          <button type="submit" className="myn-btn myn-btn-primary" disabled={loading} style={{ width: '100%', justifyContent: 'center', marginTop: 6 }}>
            {loading ? 'Please wait...' : mode === 'login' ? 'Sign In' : 'Create Account'}
          </button>
        </form>

        <p style={{ textAlign: 'center', marginTop: 24, fontSize: 13 }}>
          {mode === 'login' ? "Don't have an account? " : 'Already have an account? '}
          <button onClick={() => setMode(mode === 'login' ? 'signup' : 'login')}
            style={{ background: 'none', border: 'none', color: 'var(--myn-brown)', cursor: 'pointer', textDecoration: 'underline' }}>
            {mode === 'login' ? 'Sign up' : 'Sign in'}
          </button>
        </p>
      </div>
    </section>
  )
}
