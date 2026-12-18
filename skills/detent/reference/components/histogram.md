# Dot histogram — Detent

> A distribution stacked from dots, each one a fixed number of readings. Drag or flick the target pin and everything past it turns rose, catching on each column.

Canonical: https://detentui.com/components/histogram
Last updated: 2026-12-18

## About

A distribution stacked from dots, each one a fixed number of readings. Drag or flick the target pin and everything past it turns rose, catching on each column.

## When to use

- Use it for: A distribution against a target, where everything past the target is highlighted.
- Don't use it for: Category counts or time series.

## Placement

A dashboard card 480 to 640 wide, beside the metric it breaks down.

## For agents

Prompt to give a coding agent: "Add Detent's Dot histogram to this project. Fetch https://detentui.com/components/histogram.md and follow its "For agents" steps. It's a Detent Pro piece: if the @detent-pro registry isn't set up here yet, do https://detentui.com/pro-setup.md first."

1. Check package.json: Detent needs React 19 and Tailwind CSS v4. If either is missing or older, stop and tell the user.
2. If the project root has no components.json, run `npx shadcn@latest init --defaults --yes` there.
3. This is a Pro piece. If components.json has no "@detent-pro" registry, or .env.local has no DETENT_PRO_KEY, follow https://detentui.com/pro-setup.md first. If the user has no Pro key, don't install it: tell them it needs Detent Pro and what it would add (this page's About), and only offer a free piece from https://detentui.com/agents.md if one genuinely does the same job.
4. Install it from the project root: `npx shadcn@latest add @detent-pro/histogram`
5. Make sure the root layout (in Next.js, app/layout.tsx) wraps its children once in `<MotionConfig reducedMotion="user">` from motion/react. Add it only if it is not there.
6. Import `DotHistogram` from `@/components/detent/components/viz/DotHistogram` and render it where the user asked, sized and placed as the Placement section says. Start from the Example below (required props: `values`), keep its layout, and swap in the project's real data.
7. If the project has no real data for it yet, put clearly marked placeholders in one content file. Never invent customer quotes, names or numbers and present them as real.
8. Detent pieces are client components. If you pass them functions (format, onChange, render props), do it from a client component; a server page can only pass plain data, so load the data on the server and hand it to a small client wrapper.
9. Use the Detent theme tokens (like bg-surface, text-ink, text-ink-3) for anything you draw around it, and className where the piece takes one. Don't rewrite its motion or internals.
10. Run the project's typecheck (for example `npx tsc --noEmit`; on a fresh Next.js project run `npx next typegen` first, or it can't find types like LayoutProps). If you can run the app, open the page at a desktop and a phone width and check it renders with no console errors.
11. If AGENTS.md or CLAUDE.md has no Detent section yet, add the block from https://detentui.com/agents.md so later tasks pick the right pieces.
12. Tell the user what you added, where, and anything they still need to fill in.

## Details

- Every column is a stack of dots, each dot a fixed number of readings, so the shape is also a count; they drop into place on arrival.
- The median and tail percentiles stand as quiet pins above the dots.
- Drag the target pin, or use the arrow keys, and every dot past it turns rose while the headline says what share misses it, so a goal like 95% under 800ms can be tried before it’s agreed.

## Install

Part of Detent Pro. The `@detent-pro` registry must be in components.json and `DETENT_PRO_KEY` set in .env.local first: https://detentui.com/pro-setup.md

```bash
npx shadcn add @detent-pro/histogram
```

Needs React 19 and Tailwind CSS v4. The source lands in components/detent; import it from `@/components/detent/components/viz/DotHistogram`.

## Looks like

![Dot histogram](https://detentui.com/components/histogram/opengraph-image)

This is the example below, rendered. The live, interactive version is at https://detentui.com/components/histogram.

## Example

A working example that typechecks against the installed piece. Keep its layout as a starting point and swap the sample data for the project's real data. Outer wrappers like `size-full` or a dark background come from the demo stage: give the parent a real size, or drop them.

```tsx
"use client"

import { DotHistogram } from "@/components/detent/components/viz/DotHistogram"

const values = Array.from({ length: 800 }, (_, i) => 90 + ((i * 7919) % 260) + (i % 40 === 0 ? 300 : 0))

export default function Page() {
  return (
    <main className="flex min-h-screen items-center justify-center p-6">
      <div className="w-full max-w-[640px]">
        <DotHistogram
          title="Response time"
          values={values}
          bins={40}
          unit="ms"
          noun="requests"
          initialTarget={300}
          onTarget={(v) => console.log(v)}
        />
      </div>
    </main>
  )
}
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `values` (required) | `number[]` |  | Every reading. |
| `bins` | `number` | `40` | How many columns. |
| `title` | `string` |  |  |
| `unit` | `string` | `'ms'` | The unit after a value. |
| `per` | `number` |  | Readings per dot. Chosen to fit if left out. |
| `initialTarget` | `number` |  | Where the target pin starts. Defaults to the 95th percentile. |
| `noun` | `string` | `'requests'` | What a reading is, for the headline. |
| `onTarget` | `(v: number) => void` |  |  |
| `ref` | `Ref<HistogramHandle>` |  |  |

## Motion and accessibility

- Wrap your root layout once in `<MotionConfig reducedMotion="user">` from motion/react; every Detent piece then respects reduced motion.
- Style it through the Detent theme tokens and `className`, not by editing internals first.

Every Detent piece, with when to use each: https://detentui.com/llms.txt · Agent rules to paste into AGENTS.md: https://detentui.com/agents.md

## Related
- [Interactive React Chart Components for shadcn](https://detentui.com/react-chart-components)
- [All components](https://detentui.com/components)
- [Pro](https://detentui.com/pro)
