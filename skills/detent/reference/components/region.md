# Region wheel — Detent

> A drum of server regions you can flick. The Earth turns with it, in the sunlight falling on it right now, with a route from your visitor to the region and the latency beside it.

Canonical: https://detentui.com/components/region
Last updated: 2026-12-18

## About

A drum of server regions you can flick. The Earth turns with it, in the sunlight falling on it right now, with a route from your visitor to the region and the latency beside it.

## When to use

- Use it for: Choosing a server region with latency from the visitor shown on a turning globe.
- Don't use it for: Ordinary country or location pickers.

## Placement

A full-width settings or onboarding step, up to about 980 wide, as the one thing on that step.

## For agents

Prompt to give a coding agent: "Add Detent's Region wheel to this project. Fetch https://detentui.com/components/region.md and follow its "For agents" steps. It's a Detent Pro piece: if the @detent-pro registry isn't set up here yet, do https://detentui.com/pro-setup.md first."

1. Check package.json: Detent needs React 19 and Tailwind CSS v4. If either is missing or older, stop and tell the user.
2. If the project root has no components.json, run `npx shadcn@latest init --defaults --yes` there.
3. This is a Pro piece. If components.json has no "@detent-pro" registry, or .env.local has no DETENT_PRO_KEY, follow https://detentui.com/pro-setup.md first. If the user has no Pro key, don't install it: tell them it needs Detent Pro and what it would add (this page's About), and only offer a free piece from https://detentui.com/agents.md if one genuinely does the same job.
4. Install it from the project root: `npx shadcn@latest add @detent-pro/region`
5. Make sure the root layout (in Next.js, app/layout.tsx) wraps its children once in `<MotionConfig reducedMotion="user">` from motion/react. Add it only if it is not there.
6. Import `RegionWheel` from `@/components/detent/components/region/RegionWheel` and render it where the user asked, sized and placed as the Placement section says. Start from the Example below (required props: `regions`), keep its layout, and swap in the project's real data.
7. If the project has no real data for it yet, put clearly marked placeholders in one content file. Never invent customer quotes, names or numbers and present them as real.
8. Detent pieces are client components. If you pass them functions (format, onChange, render props), do it from a client component; a server page can only pass plain data, so load the data on the server and hand it to a small client wrapper.
9. Use the Detent theme tokens (like bg-surface, text-ink, text-ink-3) for anything you draw around it, and className where the piece takes one. Don't rewrite its motion or internals.
10. Run the project's typecheck (for example `npx tsc --noEmit`; on a fresh Next.js project run `npx next typegen` first, or it can't find types like LayoutProps). If you can run the app, open the page at a desktop and a phone width and check it renders with no console errors.
11. If AGENTS.md or CLAUDE.md has no Detent section yet, add the block from https://detentui.com/agents.md so later tasks pick the right pieces.
12. Tell the user what you added, where, and anything they still need to fill in.

## Details

- It opens on the fastest region and says how much slower any other one is.
- The drum carries on under its own weight, settles on a stop, and stretches past either end.
- Latency is estimated from distance until you pass your own numbers through `latency`.
- Pass your visitor's position through `from`; without it, their time zone gives a rough guess.
- Works from the keyboard with the arrow keys, and with reduced motion it moves straight to each stop.

## Install

Part of Detent Pro. The `@detent-pro` registry must be in components.json and `DETENT_PRO_KEY` set in .env.local first: https://detentui.com/pro-setup.md

```bash
npx shadcn add @detent-pro/region
```

Needs React 19 and Tailwind CSS v4. The source lands in components/detent; import it from `@/components/detent/components/region/RegionWheel`.

## Looks like

![Region wheel](https://detentui.com/components/region/opengraph-image)

This is the example below, rendered. The live, interactive version is at https://detentui.com/components/region.

## Example

A working example that typechecks against the installed piece. Keep its layout as a starting point and swap the sample data for the project's real data. Outer wrappers like `size-full` or a dark background come from the demo stage: give the parent a real size, or drop them.

```tsx
'use client'

import { createContext, useContext, useLayoutEffect, useRef } from 'react'
import { RegionWheel } from '@/components/detent/components/region/RegionWheel'

const PassingOver = createContext(false)
const REGIONS = [
  { name: 'Oregon', code: 'us-west-2', lat: 45.5, lon: -122.7 },
  { name: 'Virginia', code: 'us-east-1', lat: 38.9, lon: -77.4 },
  { name: 'São Paulo', code: 'sa-east-1', lat: -23.5, lon: -46.6 },
  { name: 'Dublin', code: 'eu-west-1', lat: 53.3, lon: -6.3 },
  { name: 'Frankfurt', code: 'eu-central-1', lat: 50.1, lon: 8.7 },
  { name: 'Cape Town', code: 'af-south-1', lat: -33.9, lon: 18.4 },
  { name: 'Mumbai', code: 'ap-south-1', lat: 19.1, lon: 72.9 },
  { name: 'Singapore', code: 'ap-southeast-1', lat: 1.35, lon: 103.8 },
  { name: 'Tokyo', code: 'ap-northeast-1', lat: 35.7, lon: 139.7 },
  { name: 'Sydney', code: 'ap-southeast-2', lat: -33.9, lon: 151.2 },
]
export function RegionWheelExample() {
  const stage = useRef<HTMLDivElement>(null)
  const inner = useRef<HTMLDivElement>(null)
  const passOver = useContext(PassingOver)

  useLayoutEffect(() => {
    const host = stage.current!.closest('[data-fit]')?.parentElement ?? null
    const fit = () => {
      const w = host ? host.clientWidth - 96 : stage.current!.clientWidth
      const h = host ? host.clientHeight - 96 : stage.current!.clientHeight
      if (w < 700) {
        const z = Math.min(1, Math.max(w / 740, h / 780))
        inner.current!.style.zoom = String(z)
        inner.current!.style.width = `${w / z}px`
        return
      }
      inner.current!.style.width = host ? `${Math.min(980, w)}px` : ''
      inner.current!.style.zoom = String(host ? 1 : Math.min(1, w / 980, h / 600))
    }
    fit()
    const watch = new ResizeObserver(fit)
    watch.observe(host ?? stage.current!)
    return () => watch.disconnect()
  }, [])

  return (
    <div ref={stage} className="flex size-full items-center justify-center overflow-hidden bg-surface" style={{ fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Display", var(--font-sans)' }}>
      <div ref={inner} className="w-[980px] max-w-full shrink-0 px-4">
        <RegionWheel regions={REGIONS} passOver={passOver} />
      </div>
    </div>
  )
}
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `regions` (required) | `Region[]` |  | The regions to choose from, ordered west to east so the Earth spins one way as you turn. |
| `from` | `Place` |  | Where your visitor is. Left out, a rough guess is made from their clock's time zone. |
| `latency` | `(from: Place, to: Region) => number` | `estimateMs` | Round-trip time to a region in ms. Pass your own measurements; the default estimates from distance. |
| `onChange` | `(region: Region) => void` |  | Called with the region it settles on. |
| `passOver` | `boolean` | `false` | For a drum sitting in a page people are scrolling. A wheel or a quick swipe passes over it to the page; tap above or below the middle to step it, rest a finger a moment and drag to spin it, and once a mouse has clicked it the wheel turns it. |
| `className` | `string` | `''` | Classes for the outer layout. |

## Motion and accessibility

- Wrap your root layout once in `<MotionConfig reducedMotion="user">` from motion/react; every Detent piece then respects reduced motion.
- Style it through the Detent theme tokens and `className`, not by editing internals first.

Every Detent piece, with when to use each: https://detentui.com/llms.txt · Agent rules to paste into AGENTS.md: https://detentui.com/agents.md

## Related
- [All components](https://detentui.com/components)
- [Pro](https://detentui.com/pro)
