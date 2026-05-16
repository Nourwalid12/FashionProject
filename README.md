<<<<<<< HEAD
# MYN — Make Your Nextfit

Full-stack fashion web app. Frontend scaffold for a 3-person team.

## Quick start

```bash
cd fashionapp
npm install
npm run dev
```

Then open http://localhost:5173

## Backend setup

The backend starter is inside `backend/`.

```bash
cd backend
npm install
npm run dev
```

Then open http://localhost:5000

Before connecting MongoDB, copy `.env.example` to `.env` and replace `MONGO_URI` with your MongoDB connection link.

Current backend routes:

- `GET /` checks that the backend is running
- `GET /api/products` returns products from the database
- `GET /api/products/:id` returns one product
- `POST /api/products` creates a product

## Tech stack

- React 18 + Vite
- React Router v6
- React Bootstrap + Bootstrap 5
- Axios (ready for backend integration)
- Context API for cart / wishlist / auth state (persisted to localStorage)

## File structure

```
fashionapp/
├── index.html
├── package.json
├── vite.config.js
└── src/
    ├── main.jsx              # entry — wraps app in providers
    ├── App.jsx               # all 13 routes
    ├── index.css             # MYN design tokens & global styles
    ├── components/
    │   ├── Navbar.jsx        # ✅ DONE
    │   ├── Footer.jsx        # ✅ DONE
    │   └── ProductCard.jsx   # ✅ DONE
    ├── context/
    │   ├── AuthContext.jsx       # ✅ DONE — login/signup/logout
    │   ├── CartContext.jsx       # ✅ DONE — addToCart/removeFromCart/updateQty
    │   └── WishlistContext.jsx   # ✅ DONE — toggle/has/remove
    ├── data/
    │   └── products.js       # ✅ 20 mock products — swap for API later
    └── pages/                # 13 pages, see ownership below
```

## Page ownership

### Person A — Foundation & content

You already have the scaffold done. Your pages:

- `pages/Home.jsx` ✅ (fully built — refine if you want)
- `pages/NewIn.jsx` — add filters, "just dropped" badges
- `pages/Inspiration.jsx` — lookbook posts with hotspots
- `pages/About.jsx` — brand story polish, team section

### Person B — Store flow

- `pages/Shop.jsx` — filter sidebar (category/size/color/price), sort dropdown
- `pages/ProductDetail.jsx` — image gallery, related products
- `pages/Categories.jsx` — wire each category to `/shop?category=...`
- `pages/Wishlist.jsx` — already works; add "move all to bag" button
- **Backend:** `GET /api/products`, `GET /api/products/:id`, `GET /api/categories`

### Person C — User flow & planner

- `pages/Login.jsx` — error messages, "forgot password" link
- `pages/Profile.jsx` — Orders / Saved Outfits / Account tabs
- `pages/Cart.jsx` — already works; add "you might also like" rail
- `pages/Checkout.jsx` — replace `alert()` with POST /api/orders + confirmation page
- `pages/Planner.jsx` — **build the drag & drop** (HTML5 drag API or `react-dnd`)
- **Backend:** `POST /api/auth/signup`, `POST /api/auth/login` (JWT), `POST /api/orders`, `GET /api/orders/me`, outfit save/load

## Using the shared contexts

Any page can access cart, wishlist, or auth state in one line:

```jsx
import { useCart } from '../context/CartContext.jsx'

function MyPage() {
  const { items, addToCart, count, subtotal } = useCart()
  // ...
}
```

Same pattern for `useWishlist()` and `useAuth()`.

## Design tokens

All colors and type are defined as CSS variables in `src/index.css`. Use them everywhere — don't hardcode hex values:

```css
var(--myn-bg)         /* cream background       #f5efe6 */
var(--myn-brown)      /* primary CTA            #8b5e34 */
var(--myn-dark)       /* primary text           #2a1f17 */
var(--myn-text-muted) /* secondary text         #6b6b6b */
var(--myn-border)     /* subtle border          #e8e2d5 */
var(--myn-accent)     /* warm accent            #c49a6c */
var(--myn-font-display) /* Cormorant Garamond — headings */
var(--myn-font-sans)    /* Inter — body & UI    */
```

Pre-built CSS classes you can drop into any page:

```
.myn-container       max-width + horizontal padding
.myn-section         vertical spacing
.myn-btn-primary     brown CTA button
.myn-btn-outline     ghost button with dark border
.myn-btn-ghost       text-only link button
.myn-grid            responsive product grid
.myn-input           styled text input
.myn-label           uppercase form label
.myn-placeholder     empty-state layout
```

## Git workflow

1. Pull the latest `main`.
2. Create a branch: `git checkout -b feature/<your-name>-<page>` (e.g. `feature/sarah-planner`).
3. Build your pages — only touch files in your ownership column above.
4. Push and open a Pull Request on GitHub.
5. Get one teammate to review before merging.

**Do not edit:** `Navbar.jsx`, `Footer.jsx`, `index.css`, `App.jsx` without telling Person A.

## Mock data → real API

When the backend is ready, replace the imports in each page:

```jsx
// Before
import { PRODUCTS } from '../data/products.js'

// After
import axios from 'axios'
useEffect(() => {
  axios.get('/api/products').then(r => setProducts(r.data))
}, [])
```

The mock file has exactly the shape the backend should return, so this swap is one-for-one.

## Backend (Person B + C, Week 3)

Create a sibling folder `/server`:

```
server/
├── package.json
├── index.js          # Express app
├── models/           # User.js, Product.js, Order.js, Outfit.js
├── routes/           # auth.js, products.js, orders.js, outfits.js
└── middleware/auth.js
```

Set `VITE_API_URL=http://localhost:5000` in `fashionapp/.env`.

## Deployment

- **Frontend:** push `fashionapp/` to Vercel (free).
- **Backend:** push `server/` to Render (free) — update `VITE_API_URL` to the Render URL.

---

Made with ❤️ for the MYN team.
=======
# FashionProject
>>>>>>> ee62bed1f852372ee02a436567802ed76cf4228b
