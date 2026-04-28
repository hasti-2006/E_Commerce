# Fashion — Quiet Luxury E-Commerce

A modern, fully responsive fashion storefront built with React, TypeScript, and Tailwind CSS. Designed around a minimal "quiet luxury" aesthetic with smooth animations, persistent cart/wishlist, and a complete multi-step checkout flow.

---

## Table of Contents

- [Overview](#overview)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
- [Environment Variables](#environment-variables)
- [Pages & Routes](#pages--routes)
- [State Management](#state-management)
- [Component Architecture](#component-architecture)
- [Design System](#design-system)
- [Mock Data & Images](#mock-data--images)
- [Authentication](#authentication)
- [Responsive Design](#responsive-design)
- [Scripts](#scripts)

---

## Overview

Fashion is a client-side e-commerce SPA that demonstrates a production-quality shopping experience. It ships with 8 mock products across 4 categories, a slide-in cart drawer, wishlist, search with debounce, a 3-step checkout, and client-side auth — all without a backend dependency.

The API layer (`src/lib/api.ts`) is wired up and ready to connect to a real backend via the `VITE_API_URL` environment variable whenever you're ready to go live.

---

## Features

- **Product catalogue** — browse, filter by category, and tag-filter (New, Bestseller, Limited)
- **Product detail** — image gallery with thumbnails, size selector, size guide modal, description/care tabs, related products
- **Quick-add** — add to cart directly from the product grid on hover
- **Cart drawer** — slide-in bag with quantity controls, remove items, subtotal, and checkout CTA
- **Wishlist** — save and manage favourite pieces, persisted across sessions
- **Search** — full-text search with 300 ms debounce and suggestion chips
- **3-step checkout** — bag review → shipping address → payment (demo mode), with order confirmation screen
- **Authentication** — register and sign in with client-side validation, password strength meter, and localStorage persistence
- **Skeleton loaders** — shimmer placeholders on every data-fetching screen
- **Lazy-loaded pages** — all routes are code-split via `React.lazy`
- **Fully responsive** — mobile-first layout from 320 px upward

---

## Tech Stack

| Layer | Library / Tool |
|---|---|
| UI Framework | React 18 |
| Language | TypeScript 5 (strict mode) |
| Routing | React Router DOM v6 |
| State Management | Zustand 4 (with `persist` middleware) |
| Styling | Tailwind CSS v3 |
| Class Utilities | clsx + tailwind-merge (`cn` helper) |
| Build Tool | Vite 5 |
| Fonts | Cormorant Garamond (serif), DM Sans (sans) |

---

## Project Structure

```
src/
├── assets/
│   └── images/          # Product & hero images (image1.jpg … image18.jpg)
│
├── components/
│   ├── cart/
│   │   ├── CartDrawer.tsx       # Slide-in cart panel
│   │   └── CartItem.tsx         # Individual cart row with qty controls
│   ├── layout/
│   │   ├── Navbar.tsx           # Fixed top nav with mobile hamburger menu
│   │   └── Footer.tsx           # Site footer with link columns
│   ├── product/
│   │   ├── ProductCard.tsx      # Grid card with quick-add on hover
│   │   ├── ProductGrid.tsx      # Responsive 2/4-column grid with skeletons
│   │   ├── ProductImageGallery.tsx  # Main image + thumbnail strip
│   │   └── SizeSelector.tsx     # Size button grid with error state
│   └── ui/
│       ├── Badge.tsx            # Tag badge (New / Bestseller / Limited)
│       ├── Button.tsx           # Primary / outline / ghost variants
│       ├── Modal.tsx            # Accessible modal with backdrop & Escape key
│       └── SizeGuideModal.tsx   # Size chart inside Modal
│
├── hooks/
│   ├── useAuth.ts       # Login, register, logout wired to uiStore
│   ├── useCart.ts       # Cart actions wired to cartStore
│   ├── useProducts.ts   # Product filtering (category, tag, search)
│   └── useWishlist.ts   # Wishlist toggle wired to wishlistStore
│
├── lib/
│   ├── authStore.ts     # Client-side register/login with localStorage
│   └── mockData.ts      # 8 MOCK_PRODUCTS with full product shape
│
├── pages/
│   ├── CheckoutPage.tsx       # 3-step checkout flow
│   ├── HomePage.tsx           # Hero, brand values, new arrivals, editorial banner
│   ├── LoginPage.tsx          # Sign in / create account with validation
│   ├── ProductDetailPage.tsx  # Full product view
│   ├── SearchPage.tsx         # Debounced search with suggestions
│   ├── ShopPage.tsx           # Filtered product catalogue
│   └── WishlistPage.tsx       # Saved items grid
│
├── store/
│   ├── cartStore.ts      # Zustand cart store (persisted)
│   ├── uiStore.ts        # Zustand UI + auth store (partially persisted)
│   └── wishlistStore.ts  # Zustand wishlist store (persisted)
│
├── types/
│   ├── cart.ts           # CartItem extends Product + size + qty
│   ├── product.ts        # Product interface
│   └── user.ts           # User interface
│
├── utils/
│   ├── cn.ts             # clsx + tailwind-merge utility
│   └── formatPrice.ts    # INR price formatter
│
├── App.tsx               # Router, layout shell, lazy page imports
├── index.css             # Tailwind directives + global base styles
└── main.tsx              # React DOM entry point
```

---

## Getting Started

### Prerequisites

- Node.js 18+
- npm 9+ (or pnpm / yarn)

### Installation

```bash
# 1. Clone the repository
git clone https://github.com/your-username/fashion-client.git
cd fashion-client

# 2. Install dependencies
npm install

# 3. Copy the environment file
cp .env.local.example .env.local
# or create it manually — see Environment Variables below

# 4. Start the development server
npm run dev
```

The app will be available at `http://localhost:5173`.

---

## Environment Variables

Create a `.env.local` file in the project root:

```env
VITE_API_URL=http://localhost:5000
```

| Variable | Description | Default |
|---|---|---|
| `VITE_API_URL` | Base URL for the backend API | `http://localhost:5000` |

> The app runs fully on mock data without a backend. The API client is wired up and ready — just swap `MOCK_PRODUCTS` in `useProducts.ts` for real API calls when your backend is ready.

---

## Pages & Routes

| Route | Page | Description |
|---|---|---|
| `/` | `HomePage` | Hero section, brand values, new arrivals, editorial banner, collection preview |
| `/shop` | `ShopPage` | Full catalogue with category filter pills |
| `/shop?tag=New` | `ShopPage` | Pre-filtered to New Arrivals |
| `/shop?tag=Bestseller` | `ShopPage` | Pre-filtered to Bestsellers |
| `/product/:id` | `ProductDetailPage` | Full product detail with gallery, size selector, tabs |
| `/wishlist` | `WishlistPage` | Saved products grid |
| `/search` | `SearchPage` | Debounced full-text search |
| `/checkout` | `CheckoutPage` | 3-step checkout (bag → shipping → payment) |
| `/login` | `LoginPage` | Sign in / create account |
| `*` | `NotFoundPage` | 404 fallback |

All pages are **lazy-loaded** and wrapped in a `Suspense` boundary with a spinner fallback.

---

## State Management

Three Zustand stores handle all client state, each persisted to `localStorage`:

### `cartStore` — `fashion_cart`
```
items[]        CartItem[]   — products in the bag with size + qty
addItem()                   — adds or increments qty if size already in cart
removeItem()                — removes by id + size
updateQty()                 — updates qty; removes if qty < 1
clearCart()                 — empties the bag (called on order confirm)
cartCount()                 — total item count (sum of qty)
cartTotal()                 — total price in paise/rupees
```

### `wishlistStore` — `fashion_wishlist`
```
items[]        Product[]    — saved products
toggleItem()                — adds if not saved, removes if already saved
isWishlisted()              — boolean check by product id
```

### `uiStore` — `fashion_ui`
```
cartOpen       boolean      — controls CartDrawer visibility
user           User | null  — authenticated user (persisted)
openCart()                  — opens the cart drawer
closeCart()                 — closes the cart drawer
setUser()                   — sets user after login/register
logout()                    — clears user from store + storage
```

---

## Component Architecture

### Hooks as the interface layer

Business logic lives in `src/hooks/`, not in components. Pages and components call hooks; hooks call stores or the API.

```
Page / Component
    └── useCart()        → cartStore
    └── useWishlist()    → wishlistStore
    └── useAuth()        → uiStore + authStore
    └── useProducts()    → mockData / api
```

### Button variants

```tsx
<Button>Primary</Button>
<Button variant="outline">Outline</Button>
<Button variant="ghost">Ghost</Button>
<Button fullWidth>Full Width</Button>
<Button disabled>Disabled</Button>
```

### Modal

```tsx
<Modal isOpen={open} onClose={() => setOpen(false)} title="Title" maxWidth="max-w-[540px]">
  {/* content */}
</Modal>
```

Closes on backdrop click and `Escape` key. Locks body scroll while open.

---

## Design System

### Colour palette

| Token | Hex | Usage |
|---|---|---|
| `cream` | `#FAF9F7` | Page background, card backgrounds |
| `ink` | `#1a1a1a` | Primary text, buttons, borders (active) |
| `muted` | `#8a8580` | Secondary text, placeholders, icons |
| `border` | `#E8E5E0` | Dividers, input borders, card outlines |

### Typography

| Role | Font | Weight |
|---|---|---|
| Headings, prices | Cormorant Garamond | Light (300) / Normal (400) |
| Body, labels, buttons | DM Sans | Normal (400) / Medium (500) |

### Animations

| Class | Effect |
|---|---|
| `animate-fade-up` | Fade in + slide up 24 px |
| `animate-fade-in` | Opacity fade |
| `animate-slide-in-right` | Slide in from right (cart drawer) |
| `animate-slide-out-right` | Slide out to right (cart drawer close) |
| `animate-stagger-1` … `animate-stagger-6` | Staggered delay for grid items |
| `skeleton-shimmer` | Shimmer loading placeholder |

---

## Mock Data & Images

Eight products are defined in `src/lib/mockData.ts` across four categories:

| ID | Product | Category | Tag | Price |
|---|---|---|---|---|
| 1 | Merino Oversized Coat | outerwear | Bestseller | ₹28,500 |
| 2 | Silk Slip Dress | dresses | New | ₹14,200 |
| 3 | Cashmere Turtleneck | tops | Bestseller | ₹9,800 |
| 4 | Wide-Leg Linen Trousers | bottoms | New | ₹7,600 |
| 5 | Structured Blazer | outerwear | Limited | ₹18,900 |
| 6 | Ribbed Knit Cardigan | tops | — | ₹11,200 |
| 7 | Maxi Pleated Skirt | bottoms | New | ₹8,400 |
| 8 | Silk Blouse | tops | — | ₹10,500 |

### Image mapping

Place your images in `src/assets/images/` following this naming convention:

```
image1  + image2   → Merino Oversized Coat (product + alternate view)
image3  + image4   → Silk Slip Dress
image5  + image6   → Cashmere Turtleneck
image7  + image8   → Wide-Leg Linen Trousers
image9  + image10  → Structured Blazer
image11 + image12  → Ribbed Knit Cardigan
image13 + image14  → Maxi Pleated Skirt
image15 + image16  → Silk Blouse
image17            → Homepage hero (main)
image18            → Homepage editorial banner
```

---

## Authentication

Authentication is fully client-side using `localStorage` — suitable for demos and prototyping.

- Passwords are hashed with a deterministic XOR-fold before storage (not cryptographically secure — replace with bcrypt on a real backend)
- The same error message is returned for both "email not found" and "wrong password" to avoid user enumeration
- Sessions persist across page refreshes via the `uiStore` Zustand persist middleware
- The `api.ts` client supports `Authorization: Bearer <token>` headers for when you connect a real backend

**To connect a real backend**, update `src/hooks/useAuth.ts` to call `api.post('/auth/login', ...)` and `api.post('/auth/register', ...)` instead of `authStore`.

---

## Responsive Design

The layout is mobile-first using Tailwind's `md:` breakpoint (768 px) as the primary desktop threshold.

| Component | Mobile | Desktop |
|---|---|---|
| Product grid | 2 columns | 4 columns |
| Hero section | Stacked (image below copy) | Side-by-side 50/50 |
| Brand values | Stacked vertically | 3-column row |
| Product detail | Single column | 2-column (gallery + info) |
| Checkout layout | Single column | 2-column (form + summary) |
| Footer | 2-column grid | 4-column grid |
| Cart drawer | Full screen width | Fixed 420 px |

---

## Scripts

```bash
# Start development server (http://localhost:5173)
npm run dev

# Type-check + production build (output to dist/)
npm run build

# Preview the production build locally
npm run preview
```
