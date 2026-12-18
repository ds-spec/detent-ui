# FAQ — Detent

> The questions people ask before they start: search as you type with matches marked in place, topics, answers that open without moving the page, and a person to ask when it isn’t there.

Canonical: https://detentui.com/blocks/faq
Last updated: 2026-12-18

## About

The questions people ask before they start: search as you type with matches marked in place, topics, answers that open without moving the page, and a person to ask when it isn’t there.

## Details

- Type and the list narrows letter by letter, with every match marked where it is. When a question only matched in its answer, a line of that answer comes up under it, so you can see why it’s there.
- Nothing found turns into a way forward: Ask the team carries the search with it.
- Answers open by their own height and the list stacks its rows by transform, so opening one, filtering or switching topic never moves anything else on the page.
- Every answer asks whether it helped, and the reply takes the same place the question did.
- It behaves like an accordion should: up and down move between questions, Home and End go to the ends, Escape clears the search.
- On wide screens the heading, search and contact card stay put beside the list. Below 896px they sit above it.

## Keyboard shortcuts

| Keys | Action |
| --- | --- |
| ↑ ↓ | Move between questions |
| Esc | Clear the search |

## Placement

A full-width section of a landing page, in page order with the others. It brings its own surface, container and padding (about 1180 wide), so put it straight in the page, not inside your own padded container, and add no extra spacing above it. Pass every content prop; anything you leave out falls back to the demo’s sample content.

## Install

```bash
npx shadcn add https://detentui.com/r/faq
```

## For agents

Prompt to give a coding agent: "Add Detent's FAQ to this project. Fetch https://detentui.com/blocks/faq.md and follow its "For agents" steps."

1. Check package.json: Detent needs React 19 and Tailwind CSS v4. If either is missing or older, stop and tell the user.
2. If the project root has no components.json, run `npx shadcn@latest init --defaults --yes` there.
3. Install it from the project root: `npx shadcn@latest add https://detentui.com/r/faq`
4. Make sure the root layout (in Next.js, app/layout.tsx) wraps its children once in `<MotionConfig reducedMotion="user">` from motion/react. Add it only if it is not there.
5. Import `FAQ` from `@/components/detent/blocks/faq/FAQ` and render it where the user asked, sized and placed as the Placement section says. Use the props table on this page and pass the project's real data, not the demo values.
6. If the project has no real data for it yet, put clearly marked placeholders in one content file. Never invent customer quotes, names or numbers and present them as real.
7. Detent pieces are client components. If you pass them functions (format, onChange, render props), do it from a client component; a server page can only pass plain data, so load the data on the server and hand it to a small client wrapper.
8. Use the Detent theme tokens (like bg-surface, text-ink, text-ink-3) for anything you draw around it, and className where the piece takes one. Don't rewrite its motion or internals.
9. Run the project's typecheck (for example `npx tsc --noEmit`; on a fresh Next.js project run `npx next typegen` first, or it can't find types like LayoutProps). If you can run the app, open the page at a desktop and a phone width and check it renders with no console errors.
10. If AGENTS.md or CLAUDE.md has no Detent section yet, add the block from https://detentui.com/agents.md so later tasks pick the right pieces.
11. Tell the user what you added, where, and anything they still need to fill in.

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `autoplay` | `boolean` | `false` | Plays the scripted demo the site shows. Leave it off on a real page. |
| `product` | `string` | `'Detent'` | The product’s name, wherever the default questions name it. |
| `questions` | `{ id, topic, q, a }[]` |  | The questions. Topics come from them, in the order they first appear. |
| `multiple` | `boolean` | `false` | Let more than one answer be open at once. |
| `eyebrow` | `string` | `'Questions'` | The small accent line above the heading. |
| `title` | `[string, string]` |  | The heading, set in two tones. |
| `subline` | `string` |  | One sentence under the heading. |
| `onAsk` | `(query: string) => void` |  | Called with what a person searched for when nothing answers it. |
| `contact` | `{ title, line, action, name? } \| false` |  | The card under the search: its heading, one line on how to reach a person, and the button. Say only what is true of your team. false hides it. |
| `onContact` | `() => void` |  | Called when a person asks to talk to someone. |
| `onFeedback` | `(id: string, helpful: boolean) => void` |  | Called when a person says whether an answer helped. The script doesn’t call it. |
| `accent` | `string` | `'#3a5bf6'` | The one accent colour. Selection, focus, links and the AI’s glow all derive from it. |
| `className` | `string` |  | Added to the root. The block fills its container and lays itself out by its width. |

## Related
- [AI Customer Support UI Components for React](https://detentui.com/ai-customer-support-ui)
- [shadcn Landing Page Blocks and Sections for React](https://detentui.com/shadcn-landing-page-blocks)
- [All blocks](https://detentui.com/blocks)
- [Pro](https://detentui.com/pro)
