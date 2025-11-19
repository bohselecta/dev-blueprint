# Future Dev Blueprint — Implementation Plan for Cursor/Claude

You are implementing a static microsite based on the docs above.

## 1. Project Setup

1. Create a new directory (or reuse current) with files:

   - `index.html`

   - `styles.css`

   - `main.js`

   - `docs/` (contains these spec files, untouched)

   - `assets/` (empty or placeholder images for now)

2. For now, assume we'll host as a static site (GitHub Pages, Vercel, etc.).

## 2. Build `index.html`

Use semantic HTML. Rough structure:

```html

<html>

  <head>

    <!-- meta, title, fonts, link to styles.css -->

  </head>

  <body>

    <div class="bg-grid"></div>

    <main class="page">

      <header id="hero">...</header>

      <section id="pillars">...</section>

      <section id="roles">...</section>

      <section id="demo">...</section>

      <section id="leaders">...</section>

      <footer>...</footer>

    </main>

    <script src="main.js"></script>

  </body>

</html>

```

Implementation details:

* Use content from `docs/01-content-structure.md`.

* Ensure heading hierarchy is valid (one `h1`, then `h2` per main section).

* Use `button` elements for interactive controls, not `div`s.

## 3. Implement `styles.css`

Follow the visual spec in `docs/02-visual-design-and-animations.md`.

Checklist:

* Global styles:

  * base font stack, body background, text color.

  * `.page` container with max-width, padding.

  * `.bg-grid` fixed overlay with grid background.

* Utility classes for:

  * hero layout & gradient text.

  * cards (sections).

  * grid for pillars.

  * two-column layout for roles.

  * styling of demo slider and buttons.

  * horizontal stacked bar.

* Add classes for entrance animations:

  * `.reveal` (initial state)

  * `.reveal.is-visible` (final state)

* Add `@media (prefers-reduced-motion: reduce)` to disable some transitions.

## 4. Implement `main.js`

### 4.1 Section reveal on scroll

* Find all elements with `.reveal`.

* Use `IntersectionObserver` to add `is-visible` when they enter viewport.

* Fallback: if `IntersectionObserver` not available, add `is-visible` immediately.

### 4.2 Six Pillars expand interaction

* For each pillar card:

  * Mark up expanded text in a container with class `.pillar-detail`.

  * Default: only the first pillar is expanded.

* On desktop:

  * `mouseenter` sets that card as active; collapse others.

* On mobile:

  * `click` toggles the clicked card; collapse others.

* Add `aria-expanded` attributes on cards for accessibility.

### 4.3 Interactive Demo

Implement according to `docs/03-interactive-demo.md`:

* On DOM ready, set initial state:

  * `minutes = 60`

  * `level = 'medium'`

* Read configuration arrays with base percentages.

* Bind `input` event on range slider, `click` events on AI level buttons.

* Compute per-pillar minutes and percentages.

* Update:

  * segment widths & text

  * legend (e.g., `Understand · 12 min (20%)`)

  * summary text (switch on `level`).

Keep code small and readable; no frameworks.

## 5. Accessibility & Performance

* Ensure good color contrast (check accent colors on dark background).

* Add `focus` styles for interactive elements (buttons, slider).

* Minimize blocking JS; `defer` the `main.js` script.

* Optimize for first contentful paint: inline critical CSS is optional but not required.

## 6. Validation

Once implemented:

1. Open in browser (desktop + mobile).

2. Run through this quick checklist:

* Hero:

  * Copy matches spec.

  * CTA scrolls to demo section.

* Six Pillars:

  * Cards responsive and expand correctly.

  * Hover/ tap states feel snappy.

* Roles section:

  * Columns readable on mobile & desktop.

* Demo:

  * Slider + AI buttons work.

  * Bar updates smoothly.

  * Summary text changes with AI level.

* Leaders section:

  * 3 cards present with correct copy.

* Animations:

  * Sections fade/slide in as you scroll.

  * No janky performance.

  * With `prefers-reduced-motion: reduce`, major animations are disabled.

3. Validate HTML & CSS using browser dev tools (no major console errors).

When everything passes, the site is ready for deployment and for me to share as a "head-nodding, hard hitter" demo of how we think about future dev work.

