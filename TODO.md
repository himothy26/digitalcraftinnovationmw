# TODO

## Run dev server (then verify)
- [ ] Install deps: `npm install`
- [ ] Start dev server: `npm run dev`
- [ ] Verify the app loads at the local URL shown in the terminal (Vite typically: http://localhost:5173)
- [ ] Verify key routes/sections:
  - [ ] Home
  - [ ] Services
  - [ ] Pricing
  - [ ] Portfolio
  - [ ] About / Contact (if present)

## Mobile layout fix for `/portfolio`
- [x] Update `src/components/PortfolioGallery.jsx` to make `BentoFeatured` stack on mobile (<=767px) and adjust spacing so content fits.
- [x] Ensure fixed navbar does not cover content on mobile by adding top padding to `main#main-content` (or equivalent).
- [ ] While dev server is running, verify at mobile widths (<=767px) that the portfolio content fits/clips are resolved.

## Production checks
- [ ] Run `npm run build` to ensure build passes.
- [ ] Run `npm run lint` (optional but recommended)
- [ ] Commit and push changes to Git.
- [ ] Deploy to Vercel.


