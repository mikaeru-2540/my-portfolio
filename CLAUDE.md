# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Language

Always reply in Thai (ภาษาไทย), regardless of the language the user writes in. This applies to chat responses and explanations. Keep code, identifiers, commit messages, and file contents in their existing language (English).

## Commands

```bash
npm install       # install dependencies
npm run dev       # start Vite dev server (HMR)
npm run build     # production build to dist/
npm run preview   # serve the production build locally
```

There is no test runner, linter, or formatter configured.

## Architecture

Single-page React 18 site built with Vite, deployed to GitHub Pages.

- `src/main.jsx` mounts `<App />` into `#root` (React StrictMode).
- `src/App.jsx` is the entire page. It is one file containing every section
  component (`Navigation`, `Hero`, `ImageCardsSection`, `SplitSection`,
  `WideCardsSection`, `TestimonialsSection`, `CtaSection`, `Footer`) plus a
  shared `Button` component. Section content lives in plain arrays at module
  scope (e.g. `imageCards`, `testimonials`, `footerColumns`) that the components
  `.map()` over — edit copy and imagery there, not in JSX.
- Images/icons in `src/assets/` are imported as ES modules so Vite fingerprints
  and bundles them.

### Styling

Plain CSS, no framework or CSS modules. Class names follow BEM
(`block__element--modifier`).

- `src/index.css` — design tokens as CSS custom properties on `:root` (spacing
  scale, colors, radii, layout widths), mapped from Figma variables. Change
  design values here.
- `src/App.css` — all component styles, consuming those tokens.

### Deployment

`.github/workflows/deploy.yml` builds and deploys to GitHub Pages on push to
`main`. Because the site is served from a project path, `vite.config.js` sets
`base: '/my-portfolio/'` — this must match the repo name or asset URLs break in
production.
