# Future Dev Blueprint — Product Overview

## Purpose

Turn the static `future-dev-blueprint.html` into a **tiny, high-impact microsite** that:

- Explains a **6-part future dev workflow** (from his snippet:  

  understanding the problem, tuning requirements, deciding on architecture, designing modules, picking patterns, working on test plans).

- Makes it **instantly scannable** for people low on time/focus.

- Includes a **simple interactive demo** that lets visitors "feel" the shift from

  "I type code" → "I shape systems, AI helps."

This is NOT a SaaS product; just a beautiful, self-contained site + demo that I can send to people or host anywhere (GitHub Pages, Vercel, etc).

## Audience

1. **Senior engineers / architects** (Elixir/Phoenix folks included).

2. **Engineering managers / leaders** wondering what to do with AI.

3. **Vibe coders & AI+ devs** who need language to defend what they're doing.

These people are busy. We design for:

- 15–60 seconds of attention for the core idea.

- Optional deeper reading & playing if they stay.

## High-level Experience

- A single-page site (`index.html`) with:

  1. **Hero TL;DR** – "Future Dev Blueprint" + 3 bullets, < 15 seconds to grok.

  2. **Six Pillars** – grid of cards, hover/click to expand details.

  3. **Human vs AI Roles** – two-column comparison.

  4. **Interactive Demo** – "Allocate your hour" slider that shows how to spend time across the six categories with/without AI.

  5. **For Companies** – 3 cards with "how to look at engineers differently."

  6. Subtle **vaporwave aesthetic** that feels like a polished deck slide, not a meme.

- No external SaaS; only:

  - Static HTML

  - Local CSS

  - Small vanilla JS module for interactions

## Tech Constraints

- **No build system required** (but you MAY use one if helpful).

  - Baseline: `index.html`, `styles.css`, `main.js`.

- **No external JS libs** unless they're tiny and MIT-licensed; try to use vanilla JS + CSS transitions.

- OK to use **Google Fonts** or similar for typography.

- Site must be **responsive** (mobile first), work without JS (except the demo widget).

## Files to create / update

- `index.html` — main page

- `styles.css` — shared styles (can migrate existing inline CSS)

- `main.js` — interactions & demo widget

- `assets/` — svg/pngs (to be added later as per graphics spec)

This doc + the others in `docs/` are the single source of truth for implementation.

