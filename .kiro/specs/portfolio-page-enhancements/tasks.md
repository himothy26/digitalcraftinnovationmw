# Implementation Plan: Portfolio Page Enhancements

## Overview

Six targeted enhancements to the Digital Craft React + Vite portfolio site: portfolio card image/gradient fallback system, site-wide blurred `BackgroundLayer`, section-based routing with five dedicated page routes, shared layout restructure in `App.jsx`, Navbar cleanup (remove `MagneticButton`, replace anchors with `Link`, remove subtitle), and a `public/IMAGES.md` documentation file. All changes are purely frontend JSX/CSS — no new dependencies required.

## Tasks

- [x] 1. Refactor `App.jsx` — move `BrowserRouter` to outermost level and clean up layout
  - [x] 1.1 Move `BrowserRouter` outside `<main>` to wrap the full provider tree
    - Remove the `<BrowserRouter>` from inside `<main id="main-content">` and place it as the outermost wrapper inside the provider stack
    - Remove the leftover `<Hero />`, `<About />`, `<Services />`, `<Portfolio />`, `<Contact />`, `<Footer />` elements and their `<Suspense>` wrappers that appear after `<Routes>`
    - Remove the `minHeight`/`background` wrapper `<div>` — `BackgroundLayer` will handle the visual background
    - Move `<Navbar />` and `<Footer />` outside and as siblings of `<main>`, so they are always mounted regardless of route
    - Wrap `<Routes>` in `<main id="main-content">` to preserve the skip-link accessibility target
    - _Requirements: 3.3, 4.1, 4.2, 4.3, 4.4_

  - [ ]* 1.2 Write unit tests for App layout structure
    - Verify `Navbar` and `Footer` render outside `<Routes>` (always present in the DOM)
    - Verify `<main id="main-content">` wraps the route outlet
    - _Requirements: 4.1, 4.2, 4.3_

- [x] 2. Create `BackgroundLayer` component and wire it into `App.jsx`
  - [x] 2.1 Create `src/components/BackgroundLayer.jsx`
    - Implement a fixed, full-viewport `<div>` with `position: 'fixed'`, `inset: 0`, `zIndex: -1`, `pointerEvents: 'none'`
    - Apply `backgroundImage: "url('/bg.jpg')"`, `backgroundSize: 'cover'`, `backgroundPosition: 'center'`, `filter: 'blur(10px)'`, `transform: 'scale(1.05)'`
    - Add a child `<div>` overlay using `background: 'var(--bg)'` at `opacity: 0.72` for theme-aware integration
    - Add `aria-hidden="true"` to the outer element
    - _Requirements: 2.1, 2.2, 2.3, 2.4, 2.6_

  - [x] 2.2 Add `BackgroundLayer` to `App.jsx`
    - Import and render `<BackgroundLayer />` inside `BrowserRouter`, as a sibling of `Navbar` and `<main>`, so it persists across all route transitions without re-mounting
    - _Requirements: 2.1, 2.5_

  - [ ]* 2.3 Write unit tests for `BackgroundLayer`
    - Verify `aria-hidden="true"` is present
    - Verify `pointerEvents: 'none'` is applied to the outer element
    - Verify the child overlay renders with `background: 'var(--bg)'`
    - _Requirements: 2.4, 2.6_

- [x] 3. Create new page components for section-based routing
  - [x] 3.1 Create `src/pages/HeroPage.jsx`
    - Import `Hero` from `../components/Hero`
    - Call `window.scrollTo(0, 0)` in a `useEffect` on mount
    - Render only `<Hero />`
    - _Requirements: 3.1, 3.4_

  - [x] 3.2 Create `src/pages/AboutPage.jsx`
    - Import `About` from `../components/About`
    - Call `window.scrollTo(0, 0)` in a `useEffect` on mount
    - Render only `<About />`
    - _Requirements: 3.1, 3.5_

  - [x] 3.3 Create `src/pages/ServicesPage.jsx`
    - Import `Services` from `../components/Services`
    - Call `window.scrollTo(0, 0)` in a `useEffect` on mount
    - Render only `<Services />`
    - _Requirements: 3.1, 3.6_

  - [x] 3.4 Create `src/pages/PortfolioPage.jsx`
    - Import `Portfolio` from `../components/Portfolio`
    - Call `window.scrollTo(0, 0)` in a `useEffect` on mount
    - Render only `<Portfolio />`
    - _Requirements: 3.1, 3.7_

- [x] 4. Register all five routes in `App.jsx`
  - [x] 4.1 Add route definitions for all five sections plus the catch-all
    - Import `HeroPage`, `AboutPage`, `ServicesPage`, `PortfolioPage` (and the existing `ContactPage`, `NotFound`)
    - Define routes: `path="/"` → `HeroPage`, `path="/about"` → `AboutPage`, `path="/services"` → `ServicesPage`, `path="/portfolio"` → `PortfolioPage`, `path="/contact"` → `ContactPage`, `path="*"` → `NotFound`
    - Remove the old `path="/projects"` route that no longer applies
    - _Requirements: 3.1, 3.2, 3.9_

  - [ ]* 4.2 Write unit tests for route definitions
    - Verify each path renders the correct page component
    - Verify the catch-all `*` route renders `NotFound`
    - _Requirements: 3.1, 3.2, 3.9_

- [-] 5. Checkpoint — Ensure all tests pass
  - Ensure all tests pass, ask the user if questions arise.

- [x] 6. Update `Navbar.jsx` — replace anchors with `Link`, remove `MagneticButton`, remove subtitle
  - [x] 6.1 Remove `MagneticButton` import and its JSX element
    - Delete the `import MagneticButton from './MagneticButton'` line
    - Remove the `<MagneticButton href="/projects" ...>` JSX block entirely
    - Remove the `.hire-btn` CSS rule from the `<style>` block inside the component
    - _Requirements: 5.1, 5.2, 5.3, 5.4_

  - [x] 6.2 Replace `<motion.a>` nav links with `<Link>` from `react-router-dom`
    - Add `import { Link } from 'react-router-dom'` at the top of `Navbar.jsx`
    - Replace each desktop `<motion.a href="#${l.key}">` with a `<motion.div>` wrapper containing a `<Link to={`/${l.key}`}>` element, preserving the existing `initial`/`animate`/`transition` props on the wrapper
    - Replace each mobile menu `<motion.a href="#${l.key}">` with a `<Link to={`/${l.key}`}>` element, keeping `onClick={() => setMenuOpen(false)}` to close the menu on navigation
    - _Requirements: 7.1, 7.3, 7.4_

  - [x] 6.3 Replace the logo `<motion.a href="#">` with a `MotionLink` pointing to `/`
    - Create `const MotionLink = motion.create(Link)` after the imports
    - Replace `<motion.a href="#" className="logo" whileHover={...}>` with `<MotionLink to="/" className="logo" whileHover={...}>`, preserving all existing style and animation props
    - Ensure no subtitle text (e.g. "Digital Craft Innovation") is rendered adjacent to or below the logo text
    - _Requirements: 6.1, 6.2, 6.3, 7.2_

  - [ ]* 6.4 Write property test for nav link → route mapping
    - **Property 3: Nav links map to correct routes**
    - For each entry in the `links` array with key `k`, assert the rendered desktop and mobile link elements point to `/${k}`
    - **Validates: Requirements 7.1**

  - [ ]* 6.5 Write unit tests for Navbar changes
    - Verify `MagneticButton` is not rendered at any viewport width
    - Verify the logo link points to `/`
    - Verify clicking a mobile menu link calls `setMenuOpen(false)`
    - _Requirements: 5.1, 5.3, 5.4, 6.1, 7.2, 7.3_

- [x] 7. Refactor `Portfolio.jsx` — extract `PortfolioCard`, add gradient fallback logic
  - [x] 7.1 Add `GRADIENT_PALETTE` constant and `getGradient` helper
    - Define the module-level `GRADIENT_PALETTE` array with exactly six distinct `linear-gradient` values as specified in the design
    - Implement `function getGradient(id) { return GRADIENT_PALETTE[id % GRADIENT_PALETTE.length] }` as a pure helper
    - _Requirements: 1.3_

  - [x] 7.2 Extract `PortfolioCard` sub-component with `imgError` state
    - Create a `PortfolioCard({ project, index, theme })` function component above the `Portfolio` default export
    - Add `const [imgError, setImgError] = useState(false)` inside `PortfolioCard`
    - In the image area: when `imgError` is `false`, render the `backgroundImage` div plus a hidden `<img src={project.image} alt="" aria-hidden="true" onError={() => setImgError(true)} style={{ display: 'none' }} />` to detect load errors
    - When `imgError` is `true`, render the gradient fallback `<div>` with `background: getGradient(project.id)` and a centered `<span>` showing `project.title` with `textShadow` for legibility
    - Preserve the `aspectRatio: '16/10'` and `overflow: 'hidden'` on the outer container in both branches
    - Preserve the hover overlay `<motion.div>` and category badge `<div>` in both branches
    - Preserve the card body (title, subtitle, shortText) unchanged
    - _Requirements: 1.1, 1.2, 1.4, 1.5, 1.6_

  - [x] 7.3 Update `Portfolio` default export to use `PortfolioCard`
    - Replace the inline `<motion.div>` card JSX inside the `.map()` with `<PortfolioCard key={project.id} project={project} index={index} theme={theme} />`
    - _Requirements: 1.1, 1.2_

  - [ ]* 7.4 Write property test for gradient palette cycling
    - **Property 1: Gradient palette cycling**
    - For any non-negative integer `id` and palette length `n`, assert `getGradient(id) === GRADIENT_PALETTE[id % n]`
    - Verify the assignment is deterministic and cycles through all palette entries
    - **Validates: Requirements 1.3**

  - [ ]* 7.5 Write property test for card image container invariants
    - **Property 2: Card image container invariants**
    - For any project — regardless of whether `imgError` is `true` or `false` — assert the rendered `PortfolioCard` image container always has `aspectRatio: '16/10'` and `overflow: 'hidden'`
    - **Validates: Requirements 1.5**

  - [ ]* 7.6 Write unit tests for `PortfolioCard`
    - Test that a valid image path renders the `backgroundImage` div and the hidden `<img>` element
    - Test that triggering `onError` on the hidden `<img>` switches to the gradient fallback
    - Test that the gradient fallback renders the project title as centered text
    - _Requirements: 1.1, 1.2, 1.4, 1.6_

- [x] 8. Create `public/IMAGES.md` documentation file
  - [x] 8.1 Write `public/IMAGES.md` with folder structure and naming conventions
    - Document the site-wide background image path (`public/bg.jpg`), recommended dimensions (minimum 1920×1080px), and accepted formats (JPEG or WebP)
    - List the expected filename for each current portfolio project (`ecommerce.jpg`, `banking.jpg`, `branding.jpg`, `dashboard.jpg`, `restaurant.jpg`, `ngo.jpg`) under `public/portfolio/`
    - Specify the naming convention for future images: lowercase, hyphen-separated, descriptive, `.jpg` or `.webp` extension
    - Include a note explaining the automatic gradient fallback behavior when no image file is present
    - _Requirements: 8.1, 8.2, 8.3, 8.4, 8.5_

- [-] 9. Checkpoint — Ensure all tests pass
  - Ensure all tests pass, ask the user if questions arise.

- [x] 10. Integration wiring — verify full app renders correctly end-to-end
  - [x] 10.1 Verify `App.jsx` imports and renders all new components and pages
    - Confirm all new imports (`BackgroundLayer`, `HeroPage`, `AboutPage`, `ServicesPage`, `PortfolioPage`) are present and correct
    - Confirm no orphaned imports remain (e.g. old `Home`, `Projects` page imports that are no longer used)
    - _Requirements: 2.1, 3.1, 4.4_

  - [ ]* 10.2 Write property test for Navbar and Footer persistence across route transitions
    - **Property 4: Navbar and Footer persist across route transitions**
    - For any sequence of navigations between `/`, `/about`, `/services`, `/portfolio`, `/contact`, assert that `Navbar` and `Footer` remain continuously mounted and are never unmounted and remounted
    - **Validates: Requirements 4.1, 4.2, 4.5**

  - [ ]* 10.3 Write integration tests for route navigation
    - Render the full `App` and simulate navigation to each route
    - Verify the correct page component renders for each path
    - Verify `window.scrollTo(0, 0)` is called on each page mount
    - _Requirements: 3.4, 3.5, 3.6, 3.7, 3.8_

- [ ] 11. Final checkpoint — Ensure all tests pass
  - Ensure all tests pass, ask the user if questions arise and then sow all names where the images are supposed to be placed and then open a live preview so i can view the website 
  

## Notes

- Tasks marked with `*` are optional and can be skipped for a faster MVP
- Each task references specific requirements for traceability
- The design uses `motion.create(Link)` (Framer Motion v12 API) for the animated logo link — verify the installed Framer Motion version supports this; if not, wrap `<Link>` in a `<motion.div>` instead
- `ContactPage.jsx` already follows the correct page pattern and requires no changes
- `public/bg.jpg` does not need to exist for the app to function — `BackgroundLayer` degrades gracefully when the file is absent
- Property tests validate universal correctness properties; unit tests validate specific examples and edge cases

## Task Dependency Graph

```json
{
  "waves": [
    { "id": 0, "tasks": ["1.1", "2.1", "3.1", "3.2", "3.3", "3.4", "7.1", "8.1"] },
    { "id": 1, "tasks": ["2.2", "4.1", "7.2", "6.1"] },
    { "id": 2, "tasks": ["7.3", "6.2", "6.3", "10.1"] },
    { "id": 3, "tasks": ["1.2", "2.3", "4.2", "6.4", "6.5", "7.4", "7.5", "7.6"] },
    { "id": 4, "tasks": ["10.2", "10.3"] }
  ]
}
```
