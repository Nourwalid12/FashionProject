import { useEffect, useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { useCart } from '../context/CartContext.jsx'
import { useWishlist } from '../context/WishlistContext.jsx'

const NAV = [
  { to: '/', label: 'Home', end: true },
  { to: '/shop', label: 'Shop' },
  { to: '/new-in', label: 'New In' },
  { to: '/categories', label: 'Categories' },
  { to: '/inspiration', label: 'Inspiration' },
  { to: '/about', label: 'About' },
  { to: '/planner', label: 'Planner' }
]

export default function Navbar() {
  const { count } = useCart()
  const { count: wishCount } = useWishlist()
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <nav className={`myn-nav ${scrolled ? 'scrolled' : ''}`}>
      <Link to="/" style={{ textDecoration: 'none' }}>
        <div className="myn-logo">MYN
          <span className="myn-logo-sub">MAKE YOUR NEXTFIT</span>
        </div>
      </Link>

      <ul className="myn-nav-links">
        {NAV.map(n => (
          <li key={n.to}>
            <NavLink to={n.to} end={n.end} className={({ isActive }) => isActive ? 'active' : ''}>
              {n.label}
            </NavLink>
          </li>
        ))}
      </ul>

      <div className="myn-nav-icons">
        <button className="myn-nav-icon" aria-label="Search" style={{ background: 'none', border: 'none', padding: 0 }}>
          <svg fill="none" viewBox="0 0 24 24" strokeWidth="1.5">
            <circle cx="11" cy="11" r="7" />
            <path d="m21 21-4.3-4.3" strokeLinecap="round" />
          </svg>
        </button>
        <Link to="/login" className="myn-nav-icon" aria-label="Account">
          <svg fill="none" viewBox="0 0 24 24" strokeWidth="1.5">
            <circle cx="12" cy="8" r="4" />
            <path d="M4 21c0-4 4-7 8-7s8 3 8 7" strokeLinecap="round" />
          </svg>
        </Link>
        <Link to="/wishlist" className="myn-nav-icon" aria-label="Wishlist">
          <svg fill="none" viewBox="0 0 24 24" strokeWidth="1.5">
            <path d="M12 21s-7-4.5-9.5-9C1 9 2.5 5 6 5c2 0 3.5 1.5 4 2.5C10.5 6.5 12 5 14 5c3.5 0 5 4 3.5 7-2.5 4.5-9.5 9-9.5 9z" strokeLinejoin="round" />
          </svg>
          {wishCount > 0 && <span className="myn-nav-badge">{wishCount}</span>}
        </Link>
        <Link to="/cart" className="myn-nav-icon" aria-label="Cart">
          <svg fill="none" viewBox="0 0 24 24" strokeWidth="1.5">
            <path d="M6 7h12l-1 13H7L6 7z" strokeLinejoin="round" />
            <path d="M9 7V5a3 3 0 0 1 6 0v2" strokeLinecap="round" />
          </svg>
          {count > 0 && <span className="myn-nav-badge">{count}</span>}
        </Link>
      </div>
    </nav>
  )
}
