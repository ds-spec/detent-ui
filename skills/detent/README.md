# Detent: product UI taste for your coding agent

Ask any coding agent for a dashboard and you get the same one: four KPI cards with sparklines, a purple bar chart, a table. This skill gives it the judgement that makes the same screen read as a product someone paid a design team for.

![The same one-line prompt, built by a plain agent and by an agent with the Detent skill](assets/before-after.png)

```bash
npx skills add ds-spec/detent-ui
```

Works in Claude Code, Cursor, Codex, Copilot and any agent that reads skills. Free, MIT, no account. The same line installs `ui-review` too.

## What it changes

- **The first screen holds the decision.** A status line that says how things stand, the lead number with why it moved, and whatever is waiting on a person, with buttons named for the action.
- **Numbers explain themselves.** One number, its change in words, the reason in one sentence, and the drivers behind it. Not a row of tiles.
- **No template tells.** It knows the patterns that read as "AI-generated" at a glance (sparkline KPI rows, saturated purple charts, glow-and-grid heroes, "New" pills, the same headline formula twice) and leaves them out.
- **It looks at its own work.** It screenshots the page in light, dark and on a phone, reviews it against the same rules, and fixes what it finds before saying it's done.
- **It uses real components where they help.** Detent's free components (explained metrics, comparison charts, forecasts, breakdowns) install as source you own, for the interactions a generated page can't invent. It reads each piece's real API, so it never guesses a prop.
- **It fits into your app.** In a project with its own design system it keeps your colours, fonts and brand, and proves your existing pages look exactly the same afterwards.

## Three ways to use it

```text
Build me an agent dashboard.
This pricing page looks generic. Make it look better.
Review my dashboard at localhost:3000. What reads as a template?
```

**Build** plans the first screen before writing code. **Improve** reviews what's there, then fixes it in order without throwing away your design. **Review** gives a blunt verdict, the three changes that matter most and every template tell it found, and changes nothing.

## Tested blind

The same one-line prompt, built three ways, judged by reviewers who didn't know which was which:

| | Plain agent | With the skill (free) | With Detent Pro |
|---|---|---|---|
| Agent dashboard | 3rd: "could be any SaaS" | 2nd | 1st: "the diagnosis is already done" |

## Detent Pro

Pro ($149 one-time) adds page plans (the exact layout, the piece in each section and the checks for done, for the common kinds of product page) and Pro components like the Agent dashboard block and Run waterfall. The skill tells your agent when a plan exists for what you're building. [detentui.com/pro](https://detentui.com/pro)

## The Detent skills

| Skill | What it does | Install |
| --- | --- | --- |
| `detent` | Entry point: inspects the project, settles the decisions that are yours in one question, sets Detent up, builds and improves screens | `npx skills add ds-spec/detent-ui` |
| `ui-review` | A measured, read-only design review: screenshots, type and colour measurements, every template tell with file and line, a score out of 16 and the three fixes that matter | `npx skills add ds-spec/detent-ui` |

## What's inside

- `SKILL.md`: grounding, the one round of questions, setup, and the Build, Improve and Review steps
- `reference/taste.md`: the product taste rules
- `reference/decisions.md`: the questions that are yours to answer, recorded in `.detent/decisions.md` so no Detent skill asks twice
- `reference/working-with-pieces.md`: the rules that save the most rework with Detent pieces
- `reference/review.md`, `reference/rubric.md`, `reference/kinds.md`, `reference/tells.md`: reviewing and scoring a screen out of 16
- `reference/pieces.md`: every Detent component and block, when to use it and when not to
- `reference/components/`, `reference/blocks/`: the API of every piece (import, example, every prop), generated from the source, so agents never guess a prop
- `reference/installation.md`, `reference/registry.md`: setup, free and Pro
- `reference/existing-projects.md`: adding Detent to an app with its own design system without changing how it looks
- `reference/plans.md`: Detent Pro's page plans
- `scripts/check.mjs`: inspects a project (stack, Detent setup, Pro, clashes with its design system)
- `scripts/namespace.mjs`: keeps Detent's token names out of the project's way
- `scripts/shot.mjs`: dependency-free screenshots (Chrome, Edge or Brave)
- `scripts/measure.mjs`: measures a rendered page (type sizes and weights, accent hues, contrast, cards, KPI-card rows, charts, tap targets)
- `scripts/tells.mjs`: finds template tells in source, with file and line

[detentui.com](https://detentui.com) · MIT
