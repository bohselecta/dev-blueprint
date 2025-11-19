# Future Dev Blueprint — Visual Design & Animations

We keep the **vaporwave vibe** but dial it toward **legible, calm, and grown-up**.

## 1. Overall Look

### Colors

Use a dark, slightly purple navy as the base with neon accents.

Suggested palette:

- Background: `#050317` (page), `#0c1024` (cards)

- Grid overlay lines: `rgba(255,255,255,0.06)`

- Text primary: `#f9f5ff`

- Text muted: `#c4c0ff`

- Accent 1 (magenta): `#ff8cf7`

- Accent 2 (cyan): `#7cf8ff`

- Accent 3 (peach): `#ffd26f`

Use accents sparingly:

- Pill labels and CTA: magenta/cyan.

- Hero title gradient: magenta → peach → cyan.

- Interactive demo bar segments: soft versions of these colors.

### Typography

Use Google Fonts:

- Headings: `"Space Grotesk"`, bold.

- Body: `"Inter"` or `"system-ui"`.

Scale:

- `h1`: 32–44px (clamp, responsive).

- `h2`: 20–24px.

- Body: 14–16px.

Make line-length sensible: max `70ch`.

### Layout

- Single-column on mobile, max-width ~`1080px` on desktop with generous `padding: 24px`.

- Each section inside a "glass" card:

  - `background: rgba(6, 9, 40, 0.9)`

  - `border-radius: 18px`

  - subtle border + glow:

    - `border: 1px solid rgba(255,255,255,0.08)`

    - `box-shadow: 0 18px 48px rgba(0,0,0,0.8)`

### Background Extras

- Add a fixed grid overlay DIV (like in the current HTML) with:

  - background-size ~`40px 40px`

  - mix-blend-mode `screen`

  - low opacity.

Optional: a soft radial gradient at the top center behind the hero.

## 2. Key Components

### 2.1 Hero

- Left-aligned on desktop.

- Elements:

  - small eyebrow text

  - big gradient title

  - 1–2 lines of subtitle

  - bullet list

  - CTA button

Button style:

- Rounded pill, gradient background (magenta → cyan).

- Hover: slightly lift + glow.

### 2.2 Six Pillars Grid

- Use CSS grid:

  - `grid-template-columns: repeat(auto-fit, minmax(260px, 1fr))`

- Card states:

  - Rest: subtle background, small box shadow.

  - Hover/active: slightly brighter background, a 1–2px accent border, scale `1.01`.

Animation:

- When cards scroll into view (IntersectionObserver), fade/slide up gently.

### 2.3 Human vs AI section

- Two-column flex/grid layout with equal-width cards.

- Use a subtle dividing line between columns on desktop; stacked on mobile.

### 2.4 Interactive Demo section

- Make this visually distinct:

  - Slightly different background gradient.

  - Possibly a thin outline glow around the whole widget.

Subcomponents:

- Controls row (slider + AI level buttons).

- Visualization bar (see `docs/03-interactive-demo.md`).

- Text summary paragraph.

### 2.5 Cards for Leaders

- Similar card style to pillars but with a quieter color treatment (less neon).

- Maybe a small icon at top-left (e.g., ⚖️, 🧭, ⏱) using simple emoji or inline SVG.

## 3. Animations

Keep animations light and meaningful. Rules:

- Use CSS transitions for hover & focus.

- Use `prefers-reduced-motion` media query to disable fancy motion for users who opt out.

Suggested animations:

1. **Hero title glow**  

   - Very subtle animated gradient shift (background-position animation, 10–20s loop).

2. **Section entrance**  

   - Use IntersectionObserver in `main.js` to add a class `is-visible` when section enters viewport.

   - CSS for `.is-visible`:

     - start: `opacity:0; transform: translateY(12px);`

     - end: `opacity:1; transform: translateY(0);`

     - transition ~`400ms`.

3. **Pillar card expand**  

   - Animate height + opacity for the expanded text container.

4. **Demo bar updates**  

   - When the slider or AI level changes, animate widths of segments using CSS transitions on `width` over ~`300ms`.

No parallax, no spinning backgrounds. We want "premium deck" vibes, not a rave flyer.

