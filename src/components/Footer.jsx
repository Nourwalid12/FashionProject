import { Link } from 'react-router-dom'

const FEATURES = [
  {
    title: 'Free Shipping',
    sub: 'On orders over $75',
    icon: (
      <svg fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
        <path d="M3 7h11v10H3V7z" strokeLinejoin="round" />
        <path d="M14 10h4l3 3v4h-7" strokeLinejoin="round" />
        <circle cx="7" cy="18" r="2" />
        <circle cx="17" cy="18" r="2" />
      </svg>
    )
  },
  {
    title: 'Easy Returns',
    sub: '30-day return policy',
    icon: (
      <svg fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
        <path d="M4 12a8 8 0 0 1 14-5.3L20 9" strokeLinecap="round" />
        <path d="M20 4v5h-5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M20 12a8 8 0 0 1-14 5.3L4 15" strokeLinecap="round" />
        <path d="M4 20v-5h5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    )
  },
  {
    title: 'Secure Payments',
    sub: '100% secure checkout',
    icon: (
      <svg fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
        <path d="M12 3l8 4v5c0 5-3.5 8-8 9-4.5-1-8-4-8-9V7l8-4z" strokeLinejoin="round" />
        <path d="m9 12 2 2 4-4" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    )
  },
  {
    title: 'Customer Support',
    sub: "We're here to help",
    icon: (
      <svg fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
        <circle cx="12" cy="9" r="4" />
        <path d="M4 21c1-4 4-6 8-6s7 2 8 6" strokeLinecap="round" />
      </svg>
    )
  }
]

export default function Footer() {
  return (
    <footer className="myn-footer">
      <div className="myn-container">

        <div className="myn-footer-features">
          {FEATURES.map(f => (
            <div className="myn-feature" key={f.title}>
              <div className="myn-feature-icon">{f.icon}</div>
              <div>
                <p className="myn-feature-title">{f.title}</p>
                <p className="myn-feature-sub">{f.sub}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="myn-footer-cols">
          <div>
            <div className="myn-logo" style={{ marginBottom: 14 }}>MYN
              <span className="myn-logo-sub">MAKE YOUR NEXTFIT</span>
            </div>
            <p style={{ fontSize: 13, color: 'var(--myn-text-muted)', maxWidth: 280, lineHeight: 1.7 }}>
              Curated fashion for every moment. Mix, match, and make every fit your own.
            </p>
          </div>

          <div>
            <h4>Shop</h4>
            <ul>
              <li><Link to="/new-in">New In</Link></li>
              <li><Link to="/shop">All Products</Link></li>
              <li><Link to="/categories">Categories</Link></li>
              <li><Link to="/planner">Outfit Planner</Link></li>
            </ul>
          </div>

          <div>
            <h4>Help</h4>
            <ul>
              <li><a href="#">Shipping</a></li>
              <li><a href="#">Returns</a></li>
              <li><a href="#">FAQ</a></li>
              <li><a href="#">Contact</a></li>
            </ul>
          </div>

          <div>
            <h4>Company</h4>
            <ul>
              <li><Link to="/about">About</Link></li>
              <li><Link to="/inspiration">Inspiration</Link></li>
              <li><a href="#">Sustainability</a></li>
              <li><a href="#">Careers</a></li>
            </ul>
          </div>
        </div>

        <div className="myn-footer-bottom">
          <span>© {new Date().getFullYear()} MYN. All rights reserved.</span>
          <span>Privacy · Terms · Cookies</span>
        </div>
      </div>
    </footer>
  )
}
