# Integrations — Detent

> The tools a product connects to, drifting in rows under a capsule of glass that shows each in its own colour. Press one and the glass opens into a panel to connect it; connected tools keep their colour, so the rows fill in as the stack comes together.

Canonical: https://detentui.com/blocks/integrations
Last updated: 2026-12-18

## About

The tools a product connects to, drifting in rows under a capsule of glass that shows each in its own colour. Press one and the glass opens into a panel to connect it; connected tools keep their colour, so the rows fill in as the stack comes together.

## Details

- Three rows of marks drift in ink, each its own way. Whatever passes behind the glass swells, bends at the rim and takes its own colour, with its name under it. The line beneath says what the product does in the tool at its middle.
- Press any tool and the rows ease to a stop with it under the glass, which opens into a frosted panel: what connecting does, what it’s allowed to touch, and Connect. Nothing chases the pointer, so the button stays where it appeared.
- Connected tools keep their colour and a small check wherever they are, and the count at the top rolls up.
- The glass is an SVG filter: the rows drawn again, magnified and in colour, pushed through a displacement map shaped like the capsule’s bevel, its colours parted a little at the rim. Its light follows the pointer.
- Grab the rows to pull them through the glass and let go to watch them coast. Pointing at the stage slows the drift so a name can be read. With reduced motion the rows hold still.

## Keyboard shortcuts

| Keys | Action |
| --- | --- |
| ← → | Move the rows by one tool |
| ↵ | Connect the tool in the glass |
| Esc | Close the panel |

## Placement

A full-width section of a landing page, in page order with the others. It brings its own surface, container and padding (about 1180 wide), so put it straight in the page, not inside your own padded container, and add no extra spacing above it. Pass every content prop; anything you leave out falls back to the demo’s sample content.

## Install

```bash
npx shadcn add https://detentui.com/r/integrations
```

## For agents

Prompt to give a coding agent: "Add Detent's Integrations to this project. Fetch https://detentui.com/blocks/integrations.md and follow its "For agents" steps."

1. Check package.json: Detent needs React 19 and Tailwind CSS v4. If either is missing or older, stop and tell the user.
2. If the project root has no components.json, run `npx shadcn@latest init --defaults --yes` there.
3. Install it from the project root: `npx shadcn@latest add https://detentui.com/r/integrations`
4. Make sure the root layout (in Next.js, app/layout.tsx) wraps its children once in `<MotionConfig reducedMotion="user">` from motion/react. Add it only if it is not there.
5. Import `Integrations` from `@/components/detent/blocks/integrations/Integrations` and render it where the user asked, sized and placed as the Placement section says. Use the props table on this page and pass the project's real data, not the demo values.
6. If the project has no real data for it yet, put clearly marked placeholders in one content file. Never invent customer quotes, names or numbers and present them as real.
7. Detent pieces are client components. If you pass them functions (format, onChange, render props), do it from a client component; a server page can only pass plain data, so load the data on the server and hand it to a small client wrapper.
8. Use the Detent theme tokens (like bg-surface, text-ink, text-ink-3) for anything you draw around it, and className where the piece takes one. Don't rewrite its motion or internals.
9. Run the project's typecheck (for example `npx tsc --noEmit`; on a fresh Next.js project run `npx next typegen` first, or it can't find types like LayoutProps). If you can run the app, open the page at a desktop and a phone width and check it renders with no console errors.
10. If AGENTS.md or CLAUDE.md has no Detent section yet, add the block from https://detentui.com/agents.md so later tasks pick the right pieces.
11. Tell the user what you added, where, and anything they still need to fill in.

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `product` | `string` | `'Detent'` | The product’s name, in the line under the glass and on the panel. |
| `title` | `[string, string]` |  | The heading, set in two tones. |
| `subline` | `string` |  | One sentence under the heading. |
| `integrations` | `{ id, name, kind, does, mark, color, access?, connected? }[]` |  | The tools, dealt across three rows: what each is, what the product does there, its mark as a 24×24 path and its colour, what connecting it allows, and whether it’s connected already. Eighteen to thirty sit best. |
| `more` | `{ label, href }` |  | The link at the foot. |
| `speed` | `number` | `22` | How fast the rows drift, in pixels a second. |
| `onConnect` | `(id: string) => Promise<void> \| void` |  | Called when a person presses Connect. Return a promise to keep the button busy until it settles. |
| `accent` | `string` | `'#3a5bf6'` | The one accent colour. Selection, focus, links and the AI’s glow all derive from it. |
| `autoplay` | `boolean` | `false` | Plays the scripted demo the site shows: it types, clicks and, in a chat, sends and approves. Leave it off in a real app. It hands over for good the moment someone touches the block. |
| `className` | `string` |  | Added to the root. The block fills its container and lays itself out by its width. |

## Related
- [shadcn Landing Page Blocks and Sections for React](https://detentui.com/shadcn-landing-page-blocks)
- [All blocks](https://detentui.com/blocks)
- [Pro](https://detentui.com/pro)
