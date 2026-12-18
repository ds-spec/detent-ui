# Testimonials — Detent

> Testimonials with receipts: one customer at a time writes their quote in, with the number that moved beside it, over a wall of short quotes that each carry a result.

Canonical: https://detentui.com/blocks/testimonials
Last updated: 2026-12-18

## About

Testimonials with receipts: one customer at a time writes their quote in, with the number that moved beside it, over a wall of short quotes that each carry a result.

## Details

- The featured quote streams in the way an answer does. Every word lands in the accent and cools to ink, and the line that matters gets a highlighter pass once it’s written.
- Every claim has its receipt. Beside the quote, what moved and by how much, before and with the product. On the wall, each short quote ends in its result.
- A ring fills round the current customer while their quote is up, then hands to the next. Pick someone and the rotation stops for good; the arrow keys move along them.
- All the quotes share one cell, so the tallest sets the card’s height and turning never resizes it. The highlight is a painted background, so it moves nothing either.
- The wall flows into one, two or three columns by width, and the featured card’s receipt moves under the quote below 896px.

## Keyboard shortcuts

| Keys | Action |
| --- | --- |
| ← → | Next or previous customer |

## Placement

A full-width section of a landing page, in page order with the others. It brings its own surface, container and padding (about 1180 wide), so put it straight in the page, not inside your own padded container, and add no extra spacing above it. Pass every content prop; anything you leave out falls back to the demo’s sample content.

## Install

```bash
npx shadcn add https://detentui.com/r/testimonials
```

## For agents

Prompt to give a coding agent: "Add Detent's Testimonials to this project. Fetch https://detentui.com/blocks/testimonials.md and follow its "For agents" steps."

1. Check package.json: Detent needs React 19 and Tailwind CSS v4. If either is missing or older, stop and tell the user.
2. If the project root has no components.json, run `npx shadcn@latest init --defaults --yes` there.
3. Install it from the project root: `npx shadcn@latest add https://detentui.com/r/testimonials`
4. Make sure the root layout (in Next.js, app/layout.tsx) wraps its children once in `<MotionConfig reducedMotion="user">` from motion/react. Add it only if it is not there.
5. Import `Testimonials` from `@/components/detent/blocks/testimonials/Testimonials` and render it where the user asked, sized and placed as the Placement section says. Use the props table on this page and pass the project's real data, not the demo values.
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
| `product` | `string` | `'Detent'` | The product’s name, on the after side of each receipt. |
| `stories` | `Story[]` |  | The featured customers: name, role, company, hue, quote, and the metric with its before and after. In a quote, {braces} mark the phrase to highlight. |
| `quotes` | `Short[]` |  | The wall: name, role, company, hue, a short quote and its result. |
| `eyebrow` | `string` | `'Customers'` | The small accent line above the heading. |
| `title` | `[string, string]` |  | The heading, set in two tones. |
| `accent` | `string` | `'#3a5bf6'` | The one accent colour. Selection, focus, links and the AI’s glow all derive from it. |
| `className` | `string` |  | Added to the root. The block fills its container and lays itself out by its width. |

## Related
- [shadcn Landing Page Blocks and Sections for React](https://detentui.com/shadcn-landing-page-blocks)
- [All blocks](https://detentui.com/blocks)
- [Pro](https://detentui.com/pro)
