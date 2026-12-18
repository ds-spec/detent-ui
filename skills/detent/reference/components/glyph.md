# Glyph art — Detent

> Hand it an SVG icon or a word and it draws it in shimmering characters, lit from the top left. Switch the shape and the characters re-form into the new one. Move over it and they light up; press for a ripple.

Canonical: https://detentui.com/components/glyph
Last updated: 2026-12-18

## About

Hand it an SVG icon or a word and it draws it in shimmering characters, lit from the top left. Switch the shape and the characters re-form into the new one. Move over it and they light up; press for a ripple.

## When to use

- Use it for: Drawing an icon or word in animated characters as a visual centrepiece.
- Don't use it for: Small icons in UI chrome or anything that must be read quickly.

## Placement

A hero or feature visual. It fills its parent, so give the parent a size: up to about 760 wide and 240 to 460 tall.

## For agents

Prompt to give a coding agent: "Add Detent's Glyph art to this project. Fetch https://detentui.com/components/glyph.md and follow its "For agents" steps. It's a Detent Pro piece: if the @detent-pro registry isn't set up here yet, do https://detentui.com/pro-setup.md first."

1. Check package.json: Detent needs React 19 and Tailwind CSS v4. If either is missing or older, stop and tell the user.
2. If the project root has no components.json, run `npx shadcn@latest init --defaults --yes` there.
3. This is a Pro piece. If components.json has no "@detent-pro" registry, or .env.local has no DETENT_PRO_KEY, follow https://detentui.com/pro-setup.md first. If the user has no Pro key, don't install it: tell them it needs Detent Pro and what it would add (this page's About), and only offer a free piece from https://detentui.com/agents.md if one genuinely does the same job.
4. Install it from the project root: `npx shadcn@latest add @detent-pro/glyph`
5. Make sure the root layout (in Next.js, app/layout.tsx) wraps its children once in `<MotionConfig reducedMotion="user">` from motion/react. Add it only if it is not there.
6. Import `GlyphArt` from `@/components/detent/components/glyph/GlyphArt` and render it where the user asked, sized and placed as the Placement section says. Start from the Example below (required props: `shape`), keep its layout, and swap in the project's real data.
7. If the project has no real data for it yet, put clearly marked placeholders in one content file. Never invent customer quotes, names or numbers and present them as real.
8. Detent pieces are client components. If you pass them functions (format, onChange, render props), do it from a client component; a server page can only pass plain data, so load the data on the server and hand it to a small client wrapper.
9. Use the Detent theme tokens (like bg-surface, text-ink, text-ink-3) for anything you draw around it, and className where the piece takes one. Don't rewrite its motion or internals.
10. Run the project's typecheck (for example `npx tsc --noEmit`; on a fresh Next.js project run `npx next typegen` first, or it can't find types like LayoutProps). If you can run the app, open the page at a desktop and a phone width and check it renders with no console errors.
11. If AGENTS.md or CLAUDE.md has no Detent section yet, add the block from https://detentui.com/agents.md so later tasks pick the right pieces.
12. Tell the user what you added, where, and anything they still need to fill in.

## Details

- It fills its parent and sizes its characters to the space, so it reads the same on a phone and a wide screen.
- Pass any 24×24 icon path through `shape`, from simple-icons or your own set, or a word.
- It takes your text colour and your `--accent`, so it follows light and dark on its own.
- It assembles the first time it comes into view and pauses off screen and in hidden tabs.
- With reduced motion it shows the finished shape and holds still. Give it a `label` and screen readers hear it as an image.

## Install

Part of Detent Pro. The `@detent-pro` registry must be in components.json and `DETENT_PRO_KEY` set in .env.local first: https://detentui.com/pro-setup.md

```bash
npx shadcn add @detent-pro/glyph
```

Needs React 19 and Tailwind CSS v4. The source lands in components/detent; import it from `@/components/detent/components/glyph/GlyphArt`.

## Looks like

![Glyph art](https://detentui.com/components/glyph/opengraph-image)

This is the example below, rendered. The live, interactive version is at https://detentui.com/components/glyph.

## Example

A working example that typechecks against the installed piece. Keep its layout as a starting point and swap the sample data for the project's real data. Outer wrappers like `size-full` or a dark background come from the demo stage: give the parent a real size, or drop them.

```tsx
'use client'

import { motion } from 'motion/react'
import { useState } from 'react'
import { siFigma, siLinear, siRaycast, siVercel } from 'simple-icons'
import { GlyphArt } from '@/components/detent/components/glyph/GlyphArt'
import type { GlyphShape } from '@/components/detent/components/glyph/GlyphArt'

const HEART = 'M12 21s-8-5.2-8-11.3A4.7 4.7 0 0 1 12 6.6a4.7 4.7 0 0 1 8 3.1C20 15.8 12 21 12 21z'
const SHAPES: { id: string; label: string; shape: GlyphShape }[] = [
  { id: 'vercel', label: 'Vercel', shape: { path: siVercel.path, scale: 0.7 } },
  { id: 'heart', label: 'Heart', shape: { path: HEART } },
  { id: 'linear', label: 'Linear', shape: { path: siLinear.path } },
  { id: 'raycast', label: 'Raycast', shape: { path: siRaycast.path } },
  { id: 'figma', label: 'Figma', shape: { path: siFigma.path, scale: 0.78 } },
  { id: 'word', label: 'Word', shape: { text: 'detent' } },
]
export function GlyphArtExample() {
  const [at, setAt] = useState(0)
  const s = SHAPES[at]
  return (
    <div className="flex size-full flex-col items-center justify-center gap-4 p-4 text-ink sm:gap-6 sm:p-8">
      <div className="h-[clamp(240px,52vw,460px)] w-full max-w-[760px]">
        <GlyphArt shape={s.shape} label={`${s.label}, drawn in characters`} />
      </div>
      <div className="flex max-w-full flex-wrap justify-center gap-1 rounded-[18px] bg-[color-mix(in_oklch,var(--ink)_5%,transparent)] p-1">
        {SHAPES.map((x, i) => (
          <button key={x.id} type="button" onClick={() => setAt(i)} aria-pressed={at === i} className="relative rounded-full px-3 py-1.5 text-[13px] font-medium text-ink-3 transition-colors hover:text-ink">
            {at === i && <motion.span layoutId="glyph-demo-pick" className="absolute inset-0 rounded-full bg-surface shadow-[0_1px_2px_rgb(0_0_0/0.08),0_0_0_1px_var(--line)]" transition={{ type: 'spring', stiffness: 500, damping: 36 }} />}
            <span className="relative">{x.label}</span>
          </button>
        ))}
      </div>
    </div>
  )
}
```

The example also uses `simple-icons`, which the install doesn't bring: `npm i simple-icons`, or swap in what the project already uses (for icons, its own icon set).

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `shape` (required) | `GlyphShape` |  | What to draw: `{ path }` for a 24×24 SVG icon path, with optional `view` and `scale`, or `{ text }` for a word, with optional `weight`. Change it and the characters re-form. |
| `cell` | `number` |  | Character size in pixels. Left out, it sizes itself to the space. |
| `ink` | `string` |  | Colour of the characters. Left out, it uses your text colour. |
| `accent` | `string` |  | Colour where the pointer and ripples light it up. Left out, it uses `--accent`. |
| `interactive` | `boolean` | `true` | Set to false for a still, decorative version that ignores the pointer. |
| `label` | `string` |  | What it shows, for screen readers. Left out, it's hidden from them as decoration. |
| `className` | `string` | `''` | Classes for the canvas. It fills its parent, so size the parent. |

## Motion and accessibility

- Wrap your root layout once in `<MotionConfig reducedMotion="user">` from motion/react; every Detent piece then respects reduced motion.
- Style it through the Detent theme tokens and `className`, not by editing internals first.

Every Detent piece, with when to use each: https://detentui.com/llms.txt · Agent rules to paste into AGENTS.md: https://detentui.com/agents.md

## Related
- [All components](https://detentui.com/components)
- [Pro](https://detentui.com/pro)
