# Evals — Detent

> A candidate prompt against the one in production, case by case, before it ships. Regressions open side by side, and shipping waits for a person to decide each one.

Canonical: https://detentui.com/blocks/evals
Last updated: 2026-12-18

## About

A candidate prompt against the one in production, case by case, before it ships. Regressions open side by side, and shipping waits for a person to decide each one.

## Details

- Each result lands in its row as the run goes, and the pass rate, time and cost count with it, each beside production’s figure.
- Above the table, every case as a pair of scores: a hollow dot where production stood, a solid one where the candidate lands, and the line between them drawn as its result comes in. A column opens its case.
- What got better is marked Fixed, what got worse Regressed, and an undecided regression keeps a red wash on its row; a tab narrows the table to just the regressions.
- A case opens side by side: what the customer wrote, what a good answer does, both versions’ answers and why the grader marked one down.
- A person decides each regression: accept it if the grader was too strict, or block the ship.
- The Ship button waits until every regression is decided, and a blocked one keeps it shut with the reason written under the header.
- Below 1152px the case opens in a sheet over the table; below 768px the totals stack.

## Placement

Its own route, filling the area below the app header (full width, at least the viewport height). Not inside a card or beside other content.

## Install (Pro required)

```bash
npx shadcn add @detent-pro/evals
```

## For agents

Prompt to give a coding agent: "Add Detent's Evals to this project. Fetch https://detentui.com/blocks/evals.md and follow its "For agents" steps. It's a Detent Pro piece: if the @detent-pro registry isn't set up here yet, do https://detentui.com/pro-setup.md first."

1. Check package.json: Detent needs React 19 and Tailwind CSS v4. If either is missing or older, stop and tell the user.
2. If the project root has no components.json, run `npx shadcn@latest init --defaults --yes` there.
3. This is a Pro piece. If components.json has no "@detent-pro" registry, or .env.local has no DETENT_PRO_KEY, follow https://detentui.com/pro-setup.md first. If the user has no Pro key, don't install it: tell them it needs Detent Pro and what it would add (this page's About), and only offer a free piece from https://detentui.com/agents.md if one genuinely does the same job.
4. Install it from the project root: `npx shadcn@latest add @detent-pro/evals`
5. Make sure the root layout (in Next.js, app/layout.tsx) wraps its children once in `<MotionConfig reducedMotion="user">` from motion/react. Add it only if it is not there.
6. Import `Evals` from `@/components/detent/blocks/evals/Evals` and render it where the user asked, sized and placed as the Placement section says. Use the props table on this page and pass the project's real data, not the demo values.
7. If the project has no real data for it yet, put clearly marked placeholders in one content file. Never invent customer quotes, names or numbers and present them as real.
8. Detent pieces are client components. If you pass them functions (format, onChange, render props), do it from a client component; a server page can only pass plain data, so load the data on the server and hand it to a small client wrapper.
9. Use the Detent theme tokens (like bg-surface, text-ink, text-ink-3) for anything you draw around it, and className where the piece takes one. Don't rewrite its motion or internals.
10. Run the project's typecheck (for example `npx tsc --noEmit`; on a fresh Next.js project run `npx next typegen` first, or it can't find types like LayoutProps). If you can run the app, open the page at a desktop and a phone width and check it renders with no console errors.
11. If AGENTS.md or CLAUDE.md has no Detent section yet, add the block from https://detentui.com/agents.md so later tasks pick the right pieces.
12. Tell the user what you added, where, and anything they still need to fill in.

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `cases` | `EvalCase[]` |  | The suite: each case’s input, what’s expected, and both versions’ results. |
| `baseline` | `string` | `'v12'` | The version in production. |
| `candidate` | `string` | `'v13'` | The version being tested. |
| `name` | `string` | `'Refund agent'` | What’s being evaluated, in the header. |
| `threshold` | `number` | `0.7` | The score a case needs to pass, drawn across the chart. |
| `onReview` | `(caseId: string, verdict: 'accept' \| 'block') => void` |  | Called when a person accepts or blocks a regression. |
| `onShip` | `(candidate: string) => void` |  | Called when a person ships the candidate. |
| `accent` | `string` | `'#3a5bf6'` | The one accent colour. Selection, focus, links and the AI’s glow all derive from it. |
| `autoplay` | `boolean` | `false` | Plays the scripted demo the site shows: it types, clicks and, in a chat, sends and approves. Leave it off in a real app. It hands over for good the moment someone touches the block. |
| `className` | `string` |  | Added to the root. The block fills its container and lays itself out by its width. |

## Related
- [AI Agent UI Components for React](https://detentui.com/ai-agent-ui)
- [LLM Observability UI Components for React](https://detentui.com/llm-observability-ui)
- [All blocks](https://detentui.com/blocks)
- [Pro](https://detentui.com/pro)
