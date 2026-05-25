# Design Document — Portfolio Page Enhancements

## Overview

This document describes the technical architecture for six targeted enhancements to the Digital Craft portfolio site (React 19 + Vite, React Router DOM v6, Framer Motion, CSS custom properties). All changes are purely frontend — no backend, no new dependencies.

The six areas of change are:

1. Portfolio card images with gradient fallbacks
2. Site-wide blurred `BackgroundLayer` component
3. Section-based routing (five dedicated page routes)
4. Shared layout restructure in `App.jsx`
5. Navbar cleanup (remove MagneticButton, replace anchors with `Link`)
6. `public/IMAGES.md` documentation file

---

## Architecture

### Component Tree (after changes)

```
main.jsx
└── App
    ├── ErrorBoundary
    ├── ThemeProvider
    │   └── LanguageProvider
    │       ├── BrowserRouter          ← moved to outermost routing level
    │       │   ├── SkipLink
    │       │   ├── CustomCursor
    │       │   ├── ThemeSwitcherEnhanced
    │       │   ├── PerformanceDashboard
    │       │   ├── FloatingIcons
    │       │   ├── BackgroundLayer    ← NEW: fixed, full-viewport, zIndex -1
    │       │   ├── Navbar             ← outside Routes, always mounted
    │       │   ├── <main id="main-content">
    │       │   │   └── Routes
    │       │   │       ├── / → HeroPage
    │       │   │       ├── /about → AboutPage        ← NEW
    │       │   │       ├── /services → ServicesPage  ← NEW
    │       │   │       ├── /portfolio → PortfolioPage ← NEW
    │       │   │       ├── /contact → ContactPage
    │       │   │       └── * → NotFound
    │       │   └── Footer             ← outside Routes, always mounted
```

### File Changes Summary

| File | Action |
|---|---|
| `src/App.jsx` | Restructure: move `BrowserRouter` up, add `BackgroundLayer`, move `Navbar`/`Footer` outside `Routes`, replace old route set |
| `src/components/BackgroundLayer.jsx` | **New** — fixed background image with blur + theme overlay |
| `src/pages/HeroPage.jsx` | **New** — wraps `Hero`, scrolls to top on mount |
| `src/pages/AboutPage.jsx` | **New** — wraps `About`, scrolls to top on mount |
| `src/pages/ServicesPage.jsx` | **New** — wraps `Services`, scrolls to top on mount |
| `src/pages/PortfolioPage.jsx` | **New** — wraps `Portfolio`, scrolls to top on mount |
| `src/pages/ContactPage.jsx` | Existing — already correct pattern, no changes needed |
| `src/components/Portfolio.jsx` | Add `getGradient` helper, `onError` handler, fallback title overlay |
| `src/components/Navbar.jsx` | Remove `MagneticButton`, replace `<a>` with `<Link>`, remove subtitle |
| `public/IMAGES.md` | **New** — folder structure and naming convention documentation |

---

## Component Designs

### 1. `BackgroundLayer` Component

**File:** `src/components/BackgroundLayer.jsx`

**Purpose:** Render a fixed, full-viewport blurred background image that persists across all routes without re-mounting.

**Structure:**

```jsx
// src/components/BackgroundLayer.jsx
export default function BackgroundLayer() {
  return (
    <div
      aria-hidden="true"
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: -1,
        pointerEvents: 'none',
        backgroundImage: "url('/bg.jpg')",
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        filter: 'blur(10px)',
        // Scale slightly to hide blur edge artifacts
        transform: 'scale(1.05)',
      }}
    >
      {/* Theme-aware overlay — integrates blur with light/dark themes */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: 'var(--bg)',
          opacity: 0.72,
        }}
      />
    </div>
  )
}
```

**Key decisions:**
- `scale(1.05)` prevents the blur from revealing transparent edges at the viewport boundary.
- The child overlay `<div>` uses `var(--bg)` at `opacity: 0.72` so it adapts to both light and dark themes automatically without JS.
- `aria-hidden="true"` keeps the decorative element out of the accessibility tree.
- `pointerEvents: 'none'` on the outer element ensures no click/hover events are captured.
- The blur value is `10px` (exceeds the 8px minimum from requirements).

---

### 2. `App.jsx` Restructure

**File:** `src/App.jsx`

The current `App.jsx` has two problems:
1. `BrowserRouter` is nested inside `<main>`, which means `Navbar` (rendered outside `BrowserRouter`) cannot use `Link` components.
2. Leftover `<Hero />`, `<About />`, etc. elements are rendered after `<Routes>` unconditionally.

**New structure:**

```jsx
// src/App.jsx
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { ThemeProvider } from './contexts/ThemeContext'
import { LanguageProvider } from './contexts/LanguageContext'
import ErrorBoundary from './components/ErrorBoundary'
import BackgroundLayer from './components/BackgroundLayer'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import SkipLink from './components/SkipLink'
import CustomCursor from './components/CustomCursor'
import ThemeSwitcherEnhanced from './components/ThemeSwitcherEnhanced'
import PerformanceDashboard from './components/PerformanceDashboard'
import FloatingIcons from './components/FloatingIcons'
import HeroPage from './pages/HeroPage'
import AboutPage from './pages/AboutPage'
import ServicesPage from './pages/ServicesPage'
import PortfolioPage from './pages/PortfolioPage'
import ContactPage from './pages/ContactPage'
import NotFound from './pages/NotFound'
import { useEffect } from 'react'
import { performanceMonitor } from './utils/performance'

export default function App() {
  useEffect(() => {
    performanceMonitor.mark('app-start')
    const handleLoad = () => {
      performanceMonitor.mark('app-loaded')
      performanceMonitor.measure('app-load-time', 'app-start', 'app-loaded')
    }
    if (document.readyState === 'complete') {
      handleLoad()
    } else {
      window.addEventListener('load', handleLoad)
      return () => window.removeEventListener('load', handleLoad)
    }
  }, [])

  return (
    <ErrorBoundary>
      <ThemeProvider>
        <LanguageProvider>
          <BrowserRouter>
            <SkipLink />
            <CustomCursor />
            <ThemeSwitcherEnhanced />
            <PerformanceDashboard />
            <FloatingIcons />
            <BackgroundLayer />
            <Navbar />
            <main id="main-content">
              <Routes>
                <Route path="/" element={<HeroPage />} />
                <Route path="/about" element={<AboutPage />} />
                <Route path="/services" element={<ServicesPage />} />
                <Route path="/portfolio" element={<PortfolioPage />} />
                <Route path="/contact" element={<ContactPage />} />
                <Route path="*" element={<NotFound />} />
              </Routes>
            </main>
            <Footer />
          </BrowserRouter>
        </LanguageProvider>
      </ThemeProvider>
    </ErrorBoundary>
  )
}
```

**Key decisions:**
- `BrowserRouter` is now the outermost routing wrapper, inside the provider stack but wrapping everything that needs routing — this allows `Navbar` and `Footer` to use `Link` components.
- `Navbar` and `Footer` are siblings of `<main>`, not inside `Routes`, so they never unmount during navigation.
- The `<main id="main-content">` wrapper is preserved for the existing skip-link accessibility target.
- The `minHeight`/`background` wrapper div from the old code is removed — `BackgroundLayer` handles the visual background now.

---

### 3. New Page Components

All new page components follow the same pattern as the existing `ContactPage.jsx`: import the section component, call `window.scrollTo(0, 0)` on mount, render only that section.

**`src/pages/HeroPage.jsx`:**

```jsx
import { useEffect } from 'react'
import Hero from '../components/Hero'

export default function HeroPage() {
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  return <Hero />
}
```

**`src/pages/AboutPage.jsx`:**

```jsx
import { useEffect } from 'react'
import About from '../components/About'

export default function AboutPage() {
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  return <About />
}
```

**`src/pages/ServicesPage.jsx`:**

```jsx
import { useEffect } from 'react'
import Services from '../components/Services'

export default function ServicesPage() {
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  return <Services />
}
```

**`src/pages/PortfolioPage.jsx`:**

```jsx
import { useEffect } from 'react'
import Portfolio from '../components/Portfolio'

export default function PortfolioPage() {
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  return <Portfolio />
}
```

`ContactPage.jsx` already follows this pattern and requires no changes.

---

### 4. Portfolio Card Image / Fallback Logic

**File:** `src/components/Portfolio.jsx`

#### Gradient Palette

A module-level constant defines six distinct gradients. The palette is indexed by `project.id % GRADIENT_PALETTE.length` so the assignment is deterministic and cycles without repetition for adjacent cards (since adjacent projects have consecutive ids).

```jsx
const GRADIENT_PALETTE = [
  'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
  'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
  'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
  'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)',
  'linear-gradient(135deg, #fa709a 0%, #fee140 100%)',
  'linear-gradient(135deg, #a18cd1 0%, #fbc2eb 100%)',
]

// Pure helper — deterministic, no side effects
function getGradient(id) {
  return GRADIENT_PALETTE[id % GRADIENT_PALETTE.length]
}
```

#### Per-Card State

Each card tracks whether its image has failed to load using a `useState` hook keyed to the project id. The `onError` handler sets the failed state, which switches the background from `backgroundImage: url(...)` to the gradient fallback.

```jsx
// Inside the map over filteredProjects:
const [imgError, setImgError] = useState(false)

const imageAreaStyle = imgError
  ? { background: getGradient(project.id) }
  : {
      backgroundImage: `url(${project.image})`,
      backgroundSize: 'cover',
      backgroundPosition: 'center',
      filter: theme === 'light' ? 'saturate(1.05)' : 'saturate(0.95)',
      transform: 'scale(1.02)',
    }
```

Because `useState` cannot be called inside a `.map()` callback directly, each card is extracted into a `PortfolioCard` sub-component that owns its own `imgError` state.

#### `PortfolioCard` Sub-Component

```jsx
function PortfolioCard({ project, index, theme }) {
  const [imgError, setImgError] = useState(false)
  const gradient = getGradient(project.id)

  return (
    <motion.div
      key={project.id}
      layout
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, delay: index * 0.04 }}
      style={{
        borderRadius: '18px',
        overflow: 'hidden',
        border: '1px solid var(--border)',
        background: 'var(--bg-card)',
      }}
    >
      {/* Image area — fixed aspect ratio regardless of content */}
      <div style={{ position: 'relative', aspectRatio: '16/10', overflow: 'hidden' }}>
        {imgError ? (
          // Gradient fallback with centered title overlay
          <div
            style={{
              position: 'absolute',
              inset: 0,
              background: gradient,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <span
              style={{
                color: '#fff',
                fontWeight: 700,
                fontSize: 'clamp(0.9rem, 2vw, 1.1rem)',
                textAlign: 'center',
                padding: '0 1rem',
                textShadow: '0 1px 4px rgba(0,0,0,0.4)',
              }}
            >
              {project.title}
            </span>
          </div>
        ) : (
          // Image with hidden img element to trigger onError
          <>
            <div
              style={{
                position: 'absolute',
                inset: 0,
                backgroundImage: `url(${project.image})`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                filter: theme === 'light' ? 'saturate(1.05)' : 'saturate(0.95)',
                transform: 'scale(1.02)',
              }}
            />
            {/* Hidden img element solely to detect load errors */}
            <img
              src={project.image}
              alt=""
              aria-hidden="true"
              onError={() => setImgError(true)}
              style={{ display: 'none' }}
            />
          </>
        )}

        {/* Hover overlay — shown on both image and gradient states */}
        <motion.div
          initial={{ opacity: 0 }}
          whileHover={{ opacity: 1 }}
          transition={{ duration: 0.2 }}
          style={{
            position: 'absolute',
            inset: 0,
            background: 'rgba(0,0,0,0.35)',
            backdropFilter: 'blur(4px)',
          }}
        />

        {/* Category badge */}
        <div
          style={{
            position: 'absolute',
            top: '0.9rem',
            left: '0.9rem',
            padding: '0.45rem 0.85rem',
            borderRadius: '999px',
            background: 'rgba(0,0,0,0.55)',
            border: '1px solid rgba(255,255,255,0.15)',
            color: 'white',
            fontWeight: 800,
            fontSize: '0.78rem',
            textTransform: 'uppercase',
            letterSpacing: '0.06em',
            backdropFilter: 'blur(10px)',
          }}
        >
          {project.category}
        </div>
      </div>

      {/* Card body */}
      <div style={{ padding: '1.2rem 1.2rem 1.4rem' }}>
        <h3 style={{ fontSize: '1.15rem', fontWeight: 900, color: 'var(--text-primary)', marginBottom: '0.25rem' }}>
          {project.title}
        </h3>
        <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', fontWeight: 650, marginBottom: '0.65rem' }}>
          {project.subtitle}
        </p>
        <p style={{ fontSize: '0.95rem', color: 'var(--text-secondary)', lineHeight: 1.65 }}>
          {project.shortText}
        </p>
      </div>
    </motion.div>
  )
}
```

**Key decisions:**
- A hidden `<img>` element (not the CSS `backgroundImage`) is used to detect load errors, because `backgroundImage` does not fire `onError` events in React.
- `aria-hidden="true"` on the hidden img keeps it out of the accessibility tree.
- The `aspectRatio: '16/10'` and `overflow: 'hidden'` styles are on the outer container `<div>`, not on the image/gradient element, so they are invariant regardless of which branch renders.
- The gradient title overlay uses `textShadow` to ensure legibility against all six gradient color schemes.

---

### 5. Navbar Changes

**File:** `src/components/Navbar.jsx`

#### Changes required:
1. Remove `MagneticButton` import and usage.
2. Replace `<motion.a href="#...">` nav links with `<Link to="/...">` from `react-router-dom`.
3. Replace `<motion.a href="#">` logo with `<Link to="/">` (wrapped in `motion` via `motion(Link)` or using `as` prop).
4. Close mobile menu on link click (already done for mobile links; ensure it applies to `Link` components).
5. Remove any subtitle text near the logo.

#### Link replacement pattern

The existing `links` array uses `key` values (`about`, `services`, `portfolio`, `contact`) that map directly to route paths. The desktop and mobile nav links both iterate this array:

```jsx
import { Link } from 'react-router-dom'

// Desktop nav links
{links.map((l, i) => (
  <motion.div
    key={l.key}
    initial={{ opacity: 0, y: -20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.5, delay: i * 0.1 }}
  >
    <Link
      to={`/${l.key}`}
      style={{
        fontSize: '0.85rem',
        color: 'var(--text-secondary)',
        fontWeight: 500,
        transition: 'color 0.3s ease',
        textDecoration: 'none',
      }}
      onMouseEnter={e => e.currentTarget.style.color = 'var(--text-primary)'}
      onMouseLeave={e => e.currentTarget.style.color = 'var(--text-secondary)'}
    >
      {l.label}
    </Link>
  </motion.div>
))}

// Logo
<Link to="/" className="logo" style={{ ... }}>
  DIGITAL<span style={{ fontWeight: 600, marginLeft: '0.4rem' }}>CRAFT</span>
</Link>

// Mobile menu links
{links.map((l, i) => (
  <Link
    key={l.key}
    to={`/${l.key}`}
    onClick={() => setMenuOpen(false)}
    style={{ ... }}
  >
    {l.label}
  </Link>
))}
```

**Note on `motion.a` → `Link`:** Framer Motion's `motion.a` cannot be directly replaced with `motion(Link)` without potential issues in some versions. The recommended approach is to wrap the `Link` in a `motion.div` for animation, or use `motion.create(Link)` (Framer Motion v12 API). For the logo, since `whileHover` is needed, use `motion.create(Link)`:

```jsx
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'

const MotionLink = motion.create(Link)

// Logo usage
<MotionLink
  to="/"
  className="logo"
  whileHover={{ scale: 1.05 }}
  transition={{ type: 'spring', stiffness: 300 }}
  style={{
    display: 'flex',
    alignItems: 'center',
    fontSize: '1.1rem',
    fontWeight: 800,
    color: 'var(--accent)',
    letterSpacing: '-0.02em',
    textDecoration: 'none',
  }}
>
  DIGITAL<span style={{ fontWeight: 600, marginLeft: '0.4rem' }}>CRAFT</span>
</MotionLink>
```

#### MagneticButton removal

The `MagneticButton` import and its JSX element are removed entirely. The `hire-btn` CSS class in the `<style>` block can also be removed. The desktop nav layout uses `justifyContent: 'space-between'` on the navbar container; removing the button means the logo and nav links will fill the space naturally. The logo's `margin-left: auto` (applied via the `.logo` media query rule) handles right-alignment on desktop.

---

### 6. `public/IMAGES.md`

**File:** `public/IMAGES.md`

This file is served as a static asset and documents the image folder structure and naming conventions for developers maintaining the site.

```markdown
# Image Assets — Folder Structure & Naming Conventions

## Site-Wide Background

| File | Path | Notes |
|---|---|---|
| Background image | `public/bg.jpg` | Minimum 1920×1080px, JPEG or WebP |

The background image is displayed on every page via the `BackgroundLayer` component with a CSS blur filter.
Replace `bg.jpg` with a new file of the same name to update the background site-wide.

## Portfolio Project Images

Portfolio images are placed in `public/portfolio/` and served as static assets.

### Current project images

| Project | Expected filename |
|---|---|
| E-Commerce Platform | `ecommerce.jpg` |
| Mobile Banking App | `banking.jpg` |
| Brand Identity Design | `branding.jpg` |
| Analytics Dashboard | `dashboard.jpg` |
| Restaurant App | `restaurant.jpg` |
| NGO Website | `ngo.jpg` |

### Naming convention for new images

- Lowercase only
- Words separated by hyphens
- Descriptive, project-specific name
- Extension: `.jpg` or `.webp`

Examples: `project-name.jpg`, `client-redesign.webp`

### Gradient fallback

When no image file is present for a portfolio project (or if the image fails to load at runtime),
the `Portfolio` component automatically renders a colored gradient as the card background.
No broken image icon will appear — the gradient is applied via an `onError` handler.
```

---

## Data Models

### Project Object (existing, unchanged)

```js
{
  id: Number,          // Used to index into GRADIENT_PALETTE
  title: String,
  subtitle: String,
  shortText: String,
  category: 'web' | 'mobile' | 'branding',
  image: String,       // Path like '/portfolio/ecommerce.jpg'
}
```

### Route Map

| Path | Page Component | Section Component |
|---|---|---|
| `/` | `HeroPage` | `Hero` |
| `/about` | `AboutPage` | `About` |
| `/services` | `ServicesPage` | `Services` |
| `/portfolio` | `PortfolioPage` | `Portfolio` |
| `/contact` | `ContactPage` | `Contact` |
| `*` | — | `NotFound` |

---

## Error Handling

### Image Load Failures

The `PortfolioCard` component handles image load failures via React state:

```
image load attempt
    │
    ├── success → render backgroundImage div
    └── onError → setImgError(true) → render gradient fallback
```

No error is thrown or logged — the fallback is a normal UI state, not an error condition.

### Missing `bg.jpg`

If `public/bg.jpg` does not exist, the `BackgroundLayer` renders as a plain `<div>` with no visible background (the theme overlay is still applied). This is graceful degradation — the site remains fully functional.

### Route Not Found

The catch-all `path="*"` route renders the existing `NotFound` component. No additional error handling is needed.

---

## Correctness Properties

*A property is a characteristic or behavior that should hold true across all valid executions of a system — essentially, a formal statement about what the system should do. Properties serve as the bridge between human-readable specifications and machine-verifiable correctness guarantees.*

**Property Reflection:**

Before listing properties, reviewing for redundancy:
- Property 1 (gradient cycling) and Property 2 (aspect ratio invariant) test different things — no redundancy.
- Property 3 (nav links → routes) is distinct from Property 4 (Navbar/Footer persistence).
- No properties subsume each other. All four are retained.

---

### Property 1: Gradient palette cycling

*For any* non-negative integer project `id` and a gradient palette of length `n`, `getGradient(id)` returns `GRADIENT_PALETTE[id % n]`, ensuring the assignment is deterministic and cycles through all palette entries without skipping.

**Validates: Requirements 1.3**

---

### Property 2: Card image container invariants

*For any* project in the projects array — regardless of whether its image loads successfully or fails — the rendered `PortfolioCard` image container always has `aspectRatio: '16/10'` and `overflow: 'hidden'` applied to the outer container element.

**Validates: Requirements 1.5**

---

### Property 3: Nav links map to correct routes

*For any* link entry in the Navbar `links` array with key `k`, the rendered navigation element (both desktop and mobile) points to the path `/${k}`, so that every link in the array is correctly mapped to its corresponding route.

**Validates: Requirements 7.1**

---

### Property 4: Navbar and Footer persist across route transitions

*For any* sequence of route navigations between the defined routes (`/`, `/about`, `/services`, `/portfolio`, `/contact`), the `Navbar` and `Footer` components remain continuously mounted and are never unmounted and remounted — their React component identity is preserved throughout the navigation sequence.

**Validates: Requirements 4.1, 4.2, 4.5**
