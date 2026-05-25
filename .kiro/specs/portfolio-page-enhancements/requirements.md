# Requirements Document

## Introduction

This feature enhances the existing React/Vite portfolio website (Digital Craft) with six targeted improvements: adding image support with gradient fallbacks to portfolio cards, adding a site-wide blurred background image, splitting all page sections into dedicated React Router routes, updating the shared layout in App.jsx, removing the "Hire Me" MagneticButton from the Navbar, removing the "Digital Craft Innovation" subtitle text from the logo, and producing a documentation file covering folder structure and image naming conventions.

The tech stack is React 19 + Vite, React Router DOM v6, Framer Motion, and CSS custom properties for theming. All changes are purely frontend (JSX/CSS); no backend is involved.

## Glossary

- **App**: The root React component defined in `src/App.jsx` that wraps all providers and the router layout.
- **Navbar**: The fixed top navigation bar component at `src/components/Navbar.jsx`.
- **Portfolio**: The portfolio grid component at `src/components/Portfolio.jsx` that renders filterable project cards.
- **PortfolioCard**: A single project card rendered inside the Portfolio component grid.
- **BackgroundLayer**: A full-viewport fixed `<div>` element that renders the blurred site-wide background image behind all page content.
- **GradientFallback**: A CSS `linear-gradient` applied as the background of a PortfolioCard image area when no image file is present for that project.
- **Route**: A React Router DOM v6 `<Route>` element that maps a URL path to a page component.
- **Layout**: The persistent shell rendered by App that includes Navbar, BackgroundLayer, and Footer, wrapping all route outlets.
- **HeroPage**: The page component rendered at the `/` route, containing only the Hero section.
- **AboutPage**: The page component rendered at the `/about` route, containing only the About section.
- **ServicesPage**: The page component rendered at the `/services` route, containing only the Services section.
- **PortfolioPage**: The page component rendered at the `/portfolio` route, containing only the Portfolio section.
- **ContactPage**: The page component rendered at the `/contact` route, containing only the Contact section.
- **MagneticButton**: The interactive button component at `src/components/MagneticButton.jsx` currently used in the Navbar for the "Hire Me" / "Start Project" call-to-action.
- **LogoText**: The text content rendered inside the `<motion.a>` logo element in the Navbar, currently reading "DIGITAL CRAFT".
- **public/portfolio/**: The directory under `public/` where portfolio project images are stored and served as static assets.
- **public/bg.jpg**: The single shared background image file placed in `public/` and referenced by the BackgroundLayer.

---

## Requirements

### Requirement 1 — Portfolio Card Images with Gradient Fallbacks

**User Story:** As a site visitor, I want to see a project image on each portfolio card, so that I can visually identify each project at a glance; and when no image is available, I want to see a distinct colored gradient so the card still looks polished.

#### Acceptance Criteria

1. WHEN a portfolio project has an `image` path that resolves to an existing file in `public/portfolio/`, THE Portfolio component SHALL render that image as the background of the PortfolioCard image area using `backgroundImage: url(...)`.

2. WHEN a portfolio project has an `image` path that does not resolve to an existing file, THE Portfolio component SHALL render a GradientFallback as the background of the PortfolioCard image area instead of a broken image.

3. THE Portfolio component SHALL assign a unique GradientFallback color scheme to each project based on the project's `id` value, cycling through a predefined palette of at least six distinct `linear-gradient` values so that no two adjacent cards share the same gradient.

4. WHEN a GradientFallback is displayed, THE Portfolio component SHALL render the project's `title` as centered text overlaid on the gradient area, styled to remain legible against all gradient colors.

5. THE Portfolio component SHALL preserve the existing `aspectRatio: '16/10'` and `overflow: 'hidden'` styles on the PortfolioCard image container regardless of whether an image or GradientFallback is shown.

6. WHEN a portfolio image fails to load at runtime (HTTP error or missing file), THE Portfolio component SHALL fall back to the GradientFallback display without rendering a broken image icon.

---

### Requirement 2 — Site-Wide Blurred Background Image

**User Story:** As a site visitor, I want a subtle blurred background image visible on every page, so that the site has a cohesive visual atmosphere across all sections.

#### Acceptance Criteria

1. THE App component SHALL render a BackgroundLayer as a fixed, full-viewport element positioned behind all page content with `position: fixed`, `inset: 0`, and `zIndex: -1`.

2. THE BackgroundLayer SHALL display the image at `/bg.jpg` as its background using `backgroundImage: url('/bg.jpg')`, `backgroundSize: 'cover'`, and `backgroundPosition: 'center'`.

3. THE BackgroundLayer SHALL apply a CSS `filter: blur(...)` of at least `8px` to the background image so that page content remains readable over it.

4. THE BackgroundLayer SHALL apply a semi-transparent color overlay (using `::after` pseudo-element or a child `<div>`) that matches the current theme's `--bg` CSS variable at reduced opacity, so that the blur effect integrates with both light and dark themes.

5. WHILE the site is viewed on any route (`/`, `/about`, `/services`, `/portfolio`, `/contact`), THE BackgroundLayer SHALL remain continuously visible without re-mounting or flickering during route transitions.

6. THE BackgroundLayer SHALL NOT interfere with pointer events on interactive elements above it; `pointer-events: none` SHALL be applied to the BackgroundLayer element.

---

### Requirement 3 — Section-Based Routing

**User Story:** As a site visitor, I want each section of the portfolio to have its own URL, so that I can bookmark or share a direct link to any specific section.

#### Acceptance Criteria

1. THE App component SHALL define the following five Routes using React Router DOM v6 `<Routes>` and `<Route>` elements:
   - `path="/"` → HeroPage
   - `path="/about"` → AboutPage
   - `path="/services"` → ServicesPage
   - `path="/portfolio"` → PortfolioPage
   - `path="/contact"` → ContactPage

2. THE App component SHALL define a catch-all `path="*"` Route that renders the existing NotFound page component.

3. THE App component SHALL remove all non-router JSX that currently appears after the `<Routes>` closing tag (the leftover `<Hero />`, `<About />`, `<Services />`, `<Portfolio />`, `<Contact />`, and `<Footer />` elements with their `<Suspense>` wrappers).

4. THE HeroPage component SHALL render only the Hero component and SHALL call `window.scrollTo(0, 0)` on mount.

5. THE AboutPage component SHALL render only the About component and SHALL call `window.scrollTo(0, 0)` on mount.

6. THE ServicesPage component SHALL render only the Services component and SHALL call `window.scrollTo(0, 0)` on mount.

7. THE PortfolioPage component SHALL render only the Portfolio component and SHALL call `window.scrollTo(0, 0)` on mount.

8. THE ContactPage component SHALL render only the Contact component and SHALL call `window.scrollTo(0, 0)` on mount.

9. IF a visitor navigates to a path not matching any defined Route, THEN THE App component SHALL render the NotFound page component.

---

### Requirement 4 — Shared Layout (Navbar and Footer on All Routes)

**User Story:** As a site visitor, I want the navigation bar and footer to appear on every page, so that I can navigate between sections from anywhere on the site.

#### Acceptance Criteria

1. THE App component SHALL render the Navbar component outside and above the `<Routes>` block so that it is visible on every route without re-mounting during navigation.

2. THE App component SHALL render the Footer component outside and below the `<Routes>` block so that it is visible on every route without re-mounting during navigation.

3. THE App component SHALL wrap the `<Routes>` block in a `<main id="main-content">` element to preserve the existing skip-link accessibility target.

4. THE App component SHALL remove the `<BrowserRouter>` wrapper from inside the `<main>` element and SHALL ensure `<BrowserRouter>` wraps the entire component tree that uses routing, placed at the outermost level inside the provider stack.

5. WHEN a route transition occurs, THE Navbar and Footer SHALL remain mounted and SHALL NOT re-render from scratch.

---

### Requirement 5 — Remove "Hire Me" MagneticButton from Navbar

**User Story:** As the site owner, I want the "Hire Me" / "Start Project" button removed from the navigation bar, so that the navbar is cleaner and the call-to-action is handled elsewhere on the page.

#### Acceptance Criteria

1. THE Navbar component SHALL NOT render the MagneticButton element that currently displays the `t.hireMe` translation string.

2. THE Navbar component SHALL NOT import the MagneticButton component if MagneticButton is no longer used anywhere within Navbar after the removal.

3. WHEN the Navbar is rendered on any viewport width, THE layout of the remaining Navbar elements (logo and desktop nav links) SHALL remain correctly aligned without visual gaps left by the removed button.

4. THE mobile menu SHALL NOT include a "Hire Me" button or any equivalent call-to-action button.

---

### Requirement 6 — Remove "Digital Craft Innovation" Subtitle from Logo

**User Story:** As the site owner, I want the logo to display only "DIGITAL CRAFT" without any subtitle text, so that the header is minimal and uncluttered.

#### Acceptance Criteria

1. THE Navbar component SHALL render the LogoText as "DIGITAL" followed by "CRAFT" with the existing font-weight differentiation, and SHALL NOT render any additional subtitle, tagline, or secondary text adjacent to or below the logo.

2. WHEN the current Navbar source contains any text node or element rendering "Digital Craft Innovation" or equivalent subtitle copy near the logo, THE Navbar component SHALL have that text removed.

3. THE logo link element SHALL retain its existing `href`, `whileHover` animation, and styling after the subtitle is removed.

---

### Requirement 7 — Navbar Links Updated to Route-Based Navigation

**User Story:** As a site visitor, I want the navbar links to navigate to the correct routes, so that clicking "About" takes me to `/about` rather than scrolling to an anchor.

#### Acceptance Criteria

1. THE Navbar component SHALL replace the existing `href="#about"`, `href="#services"`, `href="#portfolio"`, and `href="#contact"` anchor links with React Router DOM `<Link>` or `<NavLink>` components pointing to `/about`, `/services`, `/portfolio`, and `/contact` respectively.

2. THE Navbar component SHALL replace the `href="#"` logo anchor with a React Router DOM `<Link>` pointing to `/`.

3. WHEN a nav link is clicked in the mobile menu, THE Navbar component SHALL close the mobile menu (set `menuOpen` to `false`) after navigation.

4. THE Navbar component SHALL import `Link` or `NavLink` from `react-router-dom` to support the route-based links.

---

### Requirement 8 — Documentation: Folder Structure and Image Naming Conventions

**User Story:** As a developer maintaining the site, I want a documentation file that describes the folder structure and image naming conventions, so that I can add new portfolio images and background images without guessing the correct paths or filenames.

#### Acceptance Criteria

1. THE App SHALL include a Markdown documentation file at `public/IMAGES.md` that describes the folder structure for all static image assets used by the site.

2. THE documentation file SHALL specify that portfolio project images are placed in `public/portfolio/` and SHALL list the expected filename for each current project (e.g., `ecommerce.jpg`, `banking.jpg`, `branding.jpg`, `dashboard.jpg`, `restaurant.jpg`, `ngo.jpg`).

3. THE documentation file SHALL specify that the site-wide background image is placed at `public/bg.jpg` and SHALL describe the recommended image dimensions and format (minimum 1920×1080px, JPEG or WebP).

4. THE documentation file SHALL specify the naming convention for future portfolio images: lowercase, hyphen-separated, descriptive filenames with a `.jpg` or `.webp` extension (e.g., `project-name.jpg`).

5. THE documentation file SHALL include a note explaining that when no image file is present for a portfolio project, the Portfolio component automatically renders a colored gradient fallback.
