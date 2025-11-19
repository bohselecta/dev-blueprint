# Future Dev Blueprint — Content & Structure

Goal: keep copy **tight, friendly, and skim-friendly**. All paragraphs should be short enough to read in 1–2 breaths.

## Page Sections (in order)

### 1. Hero: TL;DR

**Purpose:** explain the whole idea in one screen.

Content (use this copy, light edits only):

- Eyebrow:  

  `Future-friendly engineering`

- Title:  

  `Future Dev Blueprint`

- Subtitle:  

  `Six things humans keep owning when AI helps write the code.`

- 3 bullets under subtitle:

  - `• You: frame the problem, set constraints, design the system.`

  - `• AI: draft options, fill in boilerplate, stress-test ideas.`

  - `• Together: ship faster without hollowing out the craft.`

- A small label row:  

  `For engineers · For leads · For teams experimenting with AI`

- Call-to-action button (scrolls to demo widget):  

  **Button text:** `See the 6-part workflow`  

### 2. Six Pillars Grid

**Purpose:** turn his list into a memorable mental model.

Use this structure:

For each pillar, card shows:

- Tiny label: `Pillar 1`, `Pillar 2`, etc.

- Title

- One-line summary (always visible).

- Hidden expanded text (revealed on click or hover).

Cards (copy):

1. **Pillar 1 – Understand the problem**  

   - One-liner:  

     `Turn "we need AI" into a specific pain you can actually fix.`

   - Expanded:  

     `Talk to real people. Ask where time, money, or sanity is leaking. Write it down in plain language. AI can summarize interviews, but only you can feel what actually hurts.`

2. **Pillar 2 – Tune the requirements**  

   - One-liner:  

     `Decide what "good" looks like this quarter, not in a sci-fi future.`

   - Expanded:  

     `Take the messy wish list and slice it into must-have, nice-to-have, and not-now. Trade scope for focus. Let AI help explore variations, but you choose the bet.`

3. **Pillar 3 – Decide on architecture**  

   - One-liner:  

     `Choose the shape of the system: contexts, boundaries, data flow.`

   - Expanded:  

     `Map who owns what. In Phoenix, that's your contexts. Elsewhere, it's services, modules, or bounded contexts. AI can sketch diagrams—but you decide what's allowed to talk to what.`

4. **Pillar 4 – Design the modules**  

   - One-liner:  

     `Inside each boundary, choose the public API and responsibilities.`

   - Expanded:  

     `Group behaviors that belong together. Keep data and operations close. Let AI propose function sets, types, and schemas, then trim until a junior can understand it in an afternoon.`

5. **Pillar 5 – Pick design patterns**  

   - One-liner:  

     `Match patterns to problems instead of cargo-culting whatever's trendy.`

   - Expanded:  

     `Event-sourcing or plain CRUD? Worker pool or one process per thing? AI can list pros/cons, but only you know the team's skills, appetite for complexity, and how long this system must live.`

6. **Pillar 6 – Work on test plans**  

   - One-liner:  

     `Decide what must never break and how you'll notice when it does.`

   - Expanded:  

     `Think in failure stories: what happens if this silently stops working? AI can spit out test cases from your spec, but humans pick the invariants, alerts, and dashboards that matter.`

Interaction:

- On desktop: hover a card → expand; only one card fully expanded at a time.

- On mobile: tap card to expand/collapse.

### 3. Human vs AI Roles

Two-column comparison.

Left column title: `What humans own`  

Right column title: `What AI can help with`

Left bullets:

- `Framing the problem and why it matters.`

- `Choosing constraints: time, risk, ethics, budget.`

- `Designing architecture and context boundaries.`

- `Making trade-offs over time ("ship now vs perfect later").`

- `Defining what "done" and "bad" look like.`

Right bullets:

- `Drafting multiple options quickly.`

- `Filling in boilerplate code and tests.`

- `Generating documentation, diagrams, and examples.`

- `Spotting patterns or anomalies in logs and traces.`

- `Explaining complex flows back in human language.`

Add a one-sentence caption under the columns:

> `Rule of thumb: if this changes the shape of the system or who apologizes when it fails, a human must stay in charge—even if AI typed most of the code.`

### 4. Interactive Demo: "Allocate Your Hour"

A simple widget (spec in a separate doc) with:

- Short intro text:  

  `Most devs say: "AI saves me time, but I still feel overloaded." This demo shows a better question: *where* do we spend the saved time?`

- Controls:

  - `Time:` slider from 30–120 minutes (default 60).

  - `AI assist level:` three buttons — `None`, `Medium`, `High`.

- Output:

  - A horizontal stacked bar / list showing how that time is split across the 6 pillars under the chosen AI level.

  - Short text blurb:  

    - For example:  

      `With high AI assist, you spend less time typing code and more time on architecture, requirements, and test strategy. That's the point.`

Copy and rules are in `docs/03-interactive-demo.md`.

### 5. For Companies / Leaders

Three cards (grid):

1. **Hire for framing, not just syntax**

   - Text:  

     `When you interview, ask candidates to reshape a vague request into a concrete plan. You can always teach a new library; it's harder to teach "what problem are we really solving?"`

2. **Make architecture visible**

   - Text:  

     `Treat context maps, specs, and design docs as living artifacts. AI tools should plug into those, not replace them with vibes in a chat window.`

3. **Protect deep focus**

   - Text:  

     `That 3–4 hour block of focused work is where understanding and good judgment show up. Let AI shrink the busywork around it, but defend the block itself.`

### 6. Footer

Short, simple footer:

- Left: `Future Dev Blueprint v1.0`

- Right: `Humans shape the system. AI helps build it at speed.`

