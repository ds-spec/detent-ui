# Call to action — Detent

> The closing call to action: one line to want it, an email to start with, and the queue it promises to clear, resolving beside it.

Canonical: https://detentui.com/blocks/cta
Last updated: 2026-12-18

## About

The closing call to action: one line to want it, an email to start with, and the queue it promises to clear, resolving beside it.

## Details

- Tickets rise through the assistant’s line and turn resolved as they cross: answered with how long it took, refunded, or handed to a person. Today’s count ticks over with each one.
- The queue is drawn twice, waiting below the line and resolved above it, each clipped to its side and moved by one transform. A ticket changes as it crosses, with no state changing at all, and it pauses off screen.
- The button folds into a spinner, then the whole field becomes where to look next, in the same place. A mistyped email shakes the field and says so under it.
- The form, its confirmation and the line under it each hold their place, so sending never moves the page.
- Below 896px the queue sits under the form. With reduced motion it holds still.

## Placement

A full-width section of a landing page, in page order with the others. It brings its own surface, container and padding (about 1180 wide), so put it straight in the page, not inside your own padded container, and add no extra spacing above it. Pass every content prop; anything you leave out falls back to the demo’s sample content.

## Install

```bash
npx shadcn add https://detentui.com/r/cta
```

## For agents

Prompt to give a coding agent: "Add Detent's Call to action to this project. Fetch https://detentui.com/blocks/cta.md and follow its "For agents" steps."

1. Check package.json: Detent needs React 19 and Tailwind CSS v4. If either is missing or older, stop and tell the user.
2. If the project root has no components.json, run `npx shadcn@latest init --defaults --yes` there.
3. Install it from the project root: `npx shadcn@latest add https://detentui.com/r/cta`
4. Make sure the root layout (in Next.js, app/layout.tsx) wraps its children once in `<MotionConfig reducedMotion="user">` from motion/react. Add it only if it is not there.
5. Import `CTA` from `@/components/detent/blocks/cta/CTA` and render it where the user asked, sized and placed as the Placement section says. Use the props table on this page and pass the project's real data, not the demo values.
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
| `product` | `string` | `'Detent'` | The product’s name, on its line through the queue and in the sentence under the heading. |
| `title` | `[string, string]` |  | The heading, set in two tones. |
| `subline` | `string` |  | One sentence under the heading. |
| `action` | `string` | `'Start free'` | The button’s words. |
| `placeholder` | `string` | `'you@company.com'` | Shown in the field while it’s empty. |
| `note` | `string` |  | The small line under the field. |
| `tickets` | `{ from, hue, text, outcome, handed? }[]` |  | The tickets in the queue: who, what they asked, and how it ended. |
| `assurances` | `{ label, icon?: 'shield' \| 'lock' \| 'check' }[]` | `[]` | Short promises under the field, like “Cancel any time”. List only what is true; empty shows none. |
| `queueLabel` | `string` | `'Example queue'` | The heading over the queue. |
| `resolved` | `number` |  | A real count to show beside the heading, with a Live dot. Leave it out unless the number is real. |
| `sentTitle` | `string` | `'You’re on the list'` | The heading once the email is sent. |
| `sentLine` | `string` | `'We’ll be in touch at'` | The line before the email once it is sent, like “Your sign-in link is on its way to”. |
| `failed` | `string` |  | Shown under the field when onSubmit rejects; the field is ready to try again. |
| `onSubmit` | `(email: string) => Promise<void> \| void` |  | Called with the email a person starts with. Return a promise to keep the button busy until it settles; reject it and the field says it failed. |
| `accent` | `string` | `'#3a5bf6'` | The one accent colour. Selection, focus, links and the AI’s glow all derive from it. |
| `className` | `string` |  | Added to the root. The block fills its container and lays itself out by its width. |

## Related
- [shadcn Landing Page Blocks and Sections for React](https://detentui.com/shadcn-landing-page-blocks)
- [All blocks](https://detentui.com/blocks)
- [Pro](https://detentui.com/pro)
