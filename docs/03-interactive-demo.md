# Future Dev Blueprint — Interactive Demo Spec

## Concept

**Title:** `Allocate Your Hour`

**Goal:** In under 30 seconds, show how AI lets engineers move time away from "just typing" and toward the 6 higher-leverage activities.

We'll assume a single block of time (e.g. an hour) and show how it gets allocated across the six pillars at different AI assist levels.

## UI Layout

Inside the Demo section:

1. **Intro text** (above controls):

> `Move the sliders and switches. Watch how the time shifts from low-leverage typing to higher-leverage thinking.`

2. **Controls row:**

- **Time slider**

  - Label: `Time block`

  - Range: 30–120 minutes, step 15.

  - Value display: `60 min` etc.

- **AI assist level**

  - Label: `AI assist`

  - Three pill buttons: `None`, `Medium`, `High`.

  - `Medium` is default.

3. **Allocation visualization:**

- A horizontal bar (div) with 6 segments, in this fixed order:

  1. Understand problem

  2. Tune requirements

  3. Decide architecture

  4. Design modules

  5. Pick patterns

  6. Test plans

- Each segment:

  - width proportional to minutes

  - tooltip/label showing:

    - pillar name

    - minutes and %

- Below the bar, show a small legend listing the numbers.

4. **Summary text**

Beneath the bar, a short generated sentence depending on AI level:

- **None:**  

  `Without AI, most of your hour disappears into implementation and rework. There's little space left for architecture, requirements, and test strategy.`

- **Medium:**  

  `With a bit of AI help, code and test drafting speed up. You can reclaim time for architecture decisions and better test planning.`

- **High:**  

  `With strong AI assist, you still review and decide—but far more of your hour goes into understanding, scoping, and shaping the system instead of raw typing.`

## Allocation Model (simple heuristic)

No need for complex math; we just want something intuitive.

Treat the 6 pillars as:

1. Understand problem

2. Tune requirements

3. Decide architecture

4. Design modules

5. Pick patterns

6. Test plans

Define base percentages for a **"traditional"** hour (No AI):

- P1 Understand: 10%

- P2 Requirements: 10%

- P3 Architecture: 15%

- P4 Modules: 30%

- P5 Patterns: 15%

- P6 Test plans: 20%

These must sum to 100%.

For **Medium AI**:

- Reduce "modules" and "patterns" time, redistribute to understanding, architecture, and test plans.

Example target:

- P1 Understand: 15%

- P2 Requirements: 12%

- P3 Architecture: 20%

- P4 Modules: 22%

- P5 Patterns: 10%

- P6 Test plans: 21%

For **High AI**:

- Strongly reduce "modules" + "patterns" and boost P1–P3 + test plans.

Example target:

- P1 Understand: 18%

- P2 Requirements: 15%

- P3 Architecture: 22%

- P4 Modules: 16%

- P5 Patterns: 8%

- P6 Test plans: 21%

Implementation detail:

- For a given `totalMinutes` and `level`, compute per-pillar minutes as:

```js

const basePercentages = {

  none:   [10, 10, 15, 30, 15, 20],

  medium: [15, 12, 20, 22, 10, 21],

  high:   [18, 15, 22, 16,  8, 21],

};

```

* Convert to minutes: `Math.round(totalMinutes * pct / 100)` but ensure sum == total via small adjustment on the last pillar.

## JS Implementation Notes

In `main.js`:

* On DOM ready:

  * Grab slider, level buttons, segments, and labels.

  * Attach `input` event to slider.

  * Attach `click` handlers to level buttons.

* Store state in a simple object:

```js

let state = {

  minutes: 60,

  level: 'medium', // 'none' | 'medium' | 'high'

};

```

* `updateDemo()`:

  * Compute minutes per pillar.

  * Set each segment's `style.width` as `%` of total minutes.

  * Update aria-labels and legend text.

  * Update summary text.

Accessibility:

* Ensure controls have labels.

* Bar segments have `aria-label` describing allocation.

* Respect `prefers-reduced-motion` (no wild width animations if it's on).

We do NOT need any external charting library; just simple DIVs, CSS, and JS.

