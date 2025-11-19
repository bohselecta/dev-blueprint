# Future Dev Blueprint

A tiny, high-impact microsite that explains a 6-part future dev workflow and makes it instantly scannable for busy engineers, managers, and teams experimenting with AI.

## Overview

This microsite outlines six core activities of future-proof engineering and provides a practical framework for teams and companies to navigate the shift from "typing code" to "shaping systems." It includes an interactive demo widget that visualizes how time allocation shifts with AI assistance.

## Key Features

- **6 Core Pillars**: Understanding problems, tuning requirements, deciding architecture, designing modules, picking patterns, and working on test plans
- **Human/AI Division of Labor**: Clear comparison of what humans own vs. what AI can help with
- **Interactive Demo**: "Allocate Your Hour" widget showing time distribution across pillars at different AI assist levels
- **Company Guidance**: Three actionable cards for leaders on how to look at engineers differently
- **Vaporwave Aesthetic**: Polished, readable design that feels like a premium deck slide

## Project Structure

```
future-workplace-blueprint/
├── index.html          # Main page
├── styles.css          # All styles (vaporwave design system)
├── main.js             # Interactions & demo widget
├── docs/               # Specification documents
│   ├── 00-product-overview.md
│   ├── 01-content-structure.md
│   ├── 02-visual-design-and-animations.md
│   ├── 03-interactive-demo.md
│   ├── 04-graphics-spec.md
│   └── 05-implementation-plan.md
├── assets/             # Graphics and media (placeholders for now)
├── future-dev-blueprint.html  # Original static version (kept for reference)
└── README.md           # This file
```

## Viewing

Open `index.html` in any modern web browser. No build system or server required—it's a fully self-contained static site.

## Deployment

### Cloudflare Pages (Recommended)

This site is configured for Cloudflare Pages deployment. See [cloudflare-pages.md](./cloudflare-pages.md) for detailed setup instructions.

**Quick steps:**
1. Go to [Cloudflare Dashboard](https://dash.cloudflare.com/) → Workers & Pages
2. Create application → Pages → Connect to Git
3. Select repository: `bohselecta/dev-blueprint`
4. Build settings:
   - Framework preset: None
   - Build command: (empty)
   - Build output directory: `/`
5. Deploy!

### Other Platforms

This site can also be deployed to:
- GitHub Pages
- Vercel
- Netlify
- Any static hosting service

Simply push the files and point the hosting service to `index.html`.

## Philosophy

> AI doesn't erase engineering jobs. It reshapes them. The work that survives—and becomes more valuable—is the work nobody can outsource to a model: understanding, framing, and steering.

## Tech Stack

- **HTML5**: Semantic structure
- **CSS3**: Custom properties, grid, flexbox, animations
- **Vanilla JavaScript**: No frameworks, just clean JS
- **Google Fonts**: Space Grotesk (headings) + Inter (body)

## Accessibility

- ARIA labels and roles throughout
- Keyboard navigation support
- Focus states for all interactive elements
- Respects `prefers-reduced-motion`
- Semantic HTML structure

## License

This work is provided as-is for educational and reference purposes.

