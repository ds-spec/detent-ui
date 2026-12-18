# Flow funnel — Detent

> The funnel as one smooth shape. Pull any step wider to try a better conversion, and the headline says how many more customers that’s worth. It catches at the real rate, so you can feel your way back.

Canonical: https://detentui.com/components/funnel
Last updated: 2026-12-18

## About

The funnel as one smooth shape. Pull any step wider to try a better conversion, and the headline says how many more customers that’s worth. It catches at the real rate, so you can feel your way back.

## When to use

- Use it for: A conversion funnel where people try a better rate at any step and see what it is worth.
- Don't use it for: A static report of step counts with no what-if.

## Placement

A wide card 560 to 720, about 250 tall (its `height` default), in a growth or conversion dashboard.

## For agents

Prompt to give a coding agent: "Add Detent's Flow funnel to this project. Fetch https://detentui.com/components/funnel.md and follow its "For agents" steps. It's a Detent Pro piece: if the @detent-pro registry isn't set up here yet, do https://detentui.com/pro-setup.md first."

1. Check package.json: Detent needs React 19 and Tailwind CSS v4. If either is missing or older, stop and tell the user.
2. If the project root has no components.json, run `npx shadcn@latest init --defaults --yes` there.
3. This is a Pro piece. If components.json has no "@detent-pro" registry, or .env.local has no DETENT_PRO_KEY, follow https://detentui.com/pro-setup.md first. If the user has no Pro key, don't install it: tell them it needs Detent Pro and what it would add (this page's About), and only offer a free piece from https://detentui.com/agents.md if one genuinely does the same job.
4. Install it from the project root: `npx shadcn@latest add @detent-pro/funnel`
5. Make sure the root layout (in Next.js, app/layout.tsx) wraps its children once in `<MotionConfig reducedMotion="user">` from motion/react. Add it only if it is not there.
6. Import `FlowFunnel` from `@/components/detent/components/funnel/FlowFunnel` and render it where the user asked, sized and placed as the Placement section says. Start from the Example below (required props: `stages`), keep its layout, and swap in the project's real data.
7. If the project has no real data for it yet, put clearly marked placeholders in one content file. Never invent customer quotes, names or numbers and present them as real.
8. Detent pieces are client components. If you pass them functions (format, onChange, render props), do it from a client component; a server page can only pass plain data, so load the data on the server and hand it to a small client wrapper.
9. Use the Detent theme tokens (like bg-surface, text-ink, text-ink-3) for anything you draw around it, and className where the piece takes one. Don't rewrite its motion or internals.
10. Run the project's typecheck (for example `npx tsc --noEmit`; on a fresh Next.js project run `npx next typegen` first, or it can't find types like LayoutProps). If you can run the app, open the page at a desktop and a phone width and check it renders with no console errors.
11. If AGENTS.md or CLAUDE.md has no Detent section yet, add the block from https://detentui.com/agents.md so later tasks pick the right pieces.
12. Tell the user what you added, where, and anything they still need to fill in.

## Details

- Pull a step and every step after it moves. What you’ve added prints in blue grain around the real funnel, and what you’ve lost in red.
- The headline does the sum, “Started a trial at 50% adds 592 paying customers a month”, and keeps a total when you change several.
- Why people left sits under each step, in the space they left.
- A root scale keeps late steps wide enough to hold, so a 2% step is still something you can pull.

## Install

Part of Detent Pro. The `@detent-pro` registry must be in components.json and `DETENT_PRO_KEY` set in .env.local first: https://detentui.com/pro-setup.md

```bash
npx shadcn add @detent-pro/funnel
```

Needs React 19 and Tailwind CSS v4. The source lands in components/detent; import it from `@/components/detent/components/funnel/FlowFunnel`.

## Looks like

![Flow funnel](https://detentui.com/components/funnel/opengraph-image)

This is the example below, rendered. The live, interactive version is at https://detentui.com/components/funnel.

## Example

A working example that typechecks against the installed piece. Keep its layout as a starting point and swap the sample data for the project's real data. Outer wrappers like `size-full` or a dark background come from the demo stage: give the parent a real size, or drop them.

```tsx
"use client"

import { FlowFunnel } from "@/components/detent/components/funnel/FlowFunnel"
import type { FunnelStage } from "@/components/detent/components/funnel/FlowFunnel"

const stages: FunnelStage[] = [
  { label: "Visitors", value: 48_000 },
  { label: "Signed up", value: 6_200, why: "the form asks for too much" },
  { label: "Activated", value: 2_900, why: "setup takes over ten minutes" },
  { label: "Paying", value: 610, why: "the trial ends before they see value" },
]

export default function Page() {
  return (
    <main className="flex min-h-screen items-center justify-center p-6">
      <div className="w-full max-w-[720px]">
        <FlowFunnel
          stages={stages}
          goal="paying customers"
          per="a month"
          onChange={(rates) => console.log(rates)}
        />
      </div>
    </main>
  )
}
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `stages` (required) | `FunnelStage[]` |  | The steps, first to last, with how many people reached each. |
| `tone` | `'spectrum' \| 'accent'` | `'spectrum'` |  |
| `goal` | `string` | `'customers'` | What the last step counts, e.g. "paying customers". |
| `per` | `string` | `''` | The period, e.g. "a month". |
| `rest` | `string` |  | The headline before anything's moved. |
| `height` | `number` | `250` | The shape's height in px. Go shorter when most people get through. |
| `onChange` | `(rates: number[]) => void` |  | Called with the rate tried at each step. |
| `ref` | `Ref<FunnelHandle>` |  |  |
| `compact` | `boolean` | `false` |  |

## Keyboard shortcuts

| Keys | Action |
| --- | --- |
| ↑ / ↓ | Change the step by a point |
| Esc | Back to the real numbers |

## Motion and accessibility

- Wrap your root layout once in `<MotionConfig reducedMotion="user">` from motion/react; every Detent piece then respects reduced motion.
- Style it through the Detent theme tokens and `className`, not by editing internals first.

Every Detent piece, with when to use each: https://detentui.com/llms.txt · Agent rules to paste into AGENTS.md: https://detentui.com/agents.md

## Related
- [Interactive React Chart Components for shadcn](https://detentui.com/react-chart-components)
- [All components](https://detentui.com/components)
- [Pro](https://detentui.com/pro)
