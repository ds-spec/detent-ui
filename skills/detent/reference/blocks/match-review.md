# Match review — Detent

> An invoice laid against its purchase order before it’s paid. Each difference sits on its line with the words that explain it, and is settled on its own.

Canonical: https://detentui.com/blocks/match-review
Last updated: 2026-12-18

## About

An invoice laid against its purchase order before it’s paid. Each difference sits on its line with the words that explain it, and is settled on its own.

## Details

- The invoice is the page. Every line that differs from the order is marked where it is, with the order’s figure beside it and the reason it was flagged: over the rate, more than ordered, or not on the order at all.
- Differences inside the tolerance pass quietly; a rate far over the order or any quantity past it blocks payment. The rules are a prop.
- Each difference is accepted or disputed on its own, and the total to pay recounts as you go. Disputing a line corrects the invoice in place.
- The passages that explain a difference are found in the order and the emails and marked there. Open one from the line and it scrolls to the words.
- The agent suggests what to do with a confidence. When only a person can know, it asks them instead and shows no score until they answer.
- Deciding needs a reason where the action asks for one. Undo takes it back for five seconds, and every step lands in the history.
- From 860px the invoice and its sources sit side by side; below 768px the decision panel stacks under the invoice and keeps its button in reach.

## Keyboard shortcuts

| Keys | Action |
| --- | --- |
| ⌘ Enter | Decide |
| 1–9 | Open a document |
| ] | Show or hide the decision panel |
| Esc | Back to the invoice |

## Placement

Its own route, filling the area below the app header (full width, at least the viewport height). Not inside a card or beside other content.

## Install (Pro required)

```bash
npx shadcn add @detent-pro/match-review
```

## For agents

Prompt to give a coding agent: "Add Detent's Match review to this project. Fetch https://detentui.com/blocks/match-review.md and follow its "For agents" steps. It's a Detent Pro piece: if the @detent-pro registry isn't set up here yet, do https://detentui.com/pro-setup.md first."

1. Check package.json: Detent needs React 19 and Tailwind CSS v4. If either is missing or older, stop and tell the user.
2. If the project root has no components.json, run `npx shadcn@latest init --defaults --yes` there.
3. This is a Pro piece. If components.json has no "@detent-pro" registry, or .env.local has no DETENT_PRO_KEY, follow https://detentui.com/pro-setup.md first. If the user has no Pro key, don't install it: tell them it needs Detent Pro and what it would add (this page's About), and only offer a free piece from https://detentui.com/agents.md if one genuinely does the same job.
4. Install it from the project root: `npx shadcn@latest add @detent-pro/match-review`
5. Make sure the root layout (in Next.js, app/layout.tsx) wraps its children once in `<MotionConfig reducedMotion="user">` from motion/react. Add it only if it is not there.
6. Import `MatchReview` from `@/components/detent/blocks/match/MatchReview` and render it where the user asked, sized and placed as the Placement section says. Use the props table on this page and pass the project's real data, not the demo values.
7. If the project has no real data for it yet, put clearly marked placeholders in one content file. Never invent customer quotes, names or numbers and present them as real.
8. Detent pieces are client components. If you pass them functions (format, onChange, render props), do it from a client component; a server page can only pass plain data, so load the data on the server and hand it to a small client wrapper.
9. Use the Detent theme tokens (like bg-surface, text-ink, text-ink-3) for anything you draw around it, and className where the piece takes one. Don't rewrite its motion or internals.
10. Run the project's typecheck (for example `npx tsc --noEmit`; on a fresh Next.js project run `npx next typegen` first, or it can't find types like LayoutProps). If you can run the app, open the page at a desktop and a phone width and check it renders with no console errors.
11. If AGENTS.md or CLAUDE.md has no Detent section yet, add the block from https://detentui.com/agents.md so later tasks pick the right pieces.
12. Tell the user what you added, where, and anything they still need to fill in.

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `data` | `MatchCase` |  | The invoice and its order: the lines on each side, the documents (invoice, order, emails) with the passages that explain each line, the suggestion, the actions and the history. Defaults to the demo case. |
| `state` | `'live' \| 'loading' \| 'empty' \| 'error'` | `'live'` | Every state in the same frame. Error keeps the order and history readable while the invoice retries. |
| `rules` | `Rules` |  | When a difference passes, warns or blocks payment: a rate tolerance, a rate past which it blocks, and how far over the ordered quantity is allowed. |
| `assistant` | `string` | `'Ledger'` | What the agent that matched the invoice is called, beside its suggestion and in the passages it cited. |
| `you` | `Person` |  | The person deciding, as they appear in the history. |
| `onAsk` | `(question: Question) => void` |  | Called when the person asks the suggested question. Pass data again with answer set and the suggestion updates. |
| `onDecide` | `(decision: MatchDecision \| null) => void` |  | Called with the action, reason, note, each line’s choice and the total once decided, and with null if it’s undone. |
| `onRetry` | `() => void` |  | Called when a person presses Try again while the invoice failed to load. |
| `accent` | `string` | `'#3a5bf6'` | The one accent colour. Selection, focus, links and the AI’s glow all derive from it. |
| `autoplay` | `boolean` | `false` | Plays the scripted demo the site shows: it types, clicks and, in a chat, sends and approves. Leave it off in a real app. It hands over for good the moment someone touches the block. |
| `className` | `string` |  | Added to the root. The block fills its container and lays itself out by its width. |

## Related
- [All blocks](https://detentui.com/blocks)
- [Pro](https://detentui.com/pro)
