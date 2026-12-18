# Live list — Detent

> A checklist your whole team writes in at once. New items arrive in their group with the name of whoever added them, ticked ones settle into Done, and the card never changes height while it happens.

Canonical: https://detentui.com/components/livelist
Last updated: 2026-12-18

## About

A checklist your whole team writes in at once. New items arrive in their group with the name of whoever added them, ticked ones settle into Done, and the card never changes height while it happens.

## When to use

- Use it for: A checklist several people edit at once, showing who added what.
- Don't use it for: A single-user todo list or a static list.

## Placement

A card 360 to 480 wide in a team or project sidebar. Set `height` (default 340); the body scrolls inside it.

## For agents

Prompt to give a coding agent: "Add Detent's Live list to this project. Fetch https://detentui.com/components/livelist.md and follow its "For agents" steps."

1. Check package.json: Detent needs React 19 and Tailwind CSS v4. If either is missing or older, stop and tell the user.
2. If the project root has no components.json, run `npx shadcn@latest init --defaults --yes` there.
3. Install it from the project root: `npx shadcn@latest add https://detentui.com/r/livelist`
4. Make sure the root layout (in Next.js, app/layout.tsx) wraps its children once in `<MotionConfig reducedMotion="user">` from motion/react. Add it only if it is not there.
5. Import `LiveList` from `@/components/detent/components/livelist/LiveList` and render it where the user asked, sized and placed as the Placement section says. Start from the Example below (required props: `title`, `people`, `groups`, `me`), keep its layout, and swap in the project's real data.
6. If the project has no real data for it yet, put clearly marked placeholders in one content file. Never invent customer quotes, names or numbers and present them as real.
7. Detent pieces are client components. If you pass them functions (format, onChange, render props), do it from a client component; a server page can only pass plain data, so load the data on the server and hand it to a small client wrapper.
8. Use the Detent theme tokens (like bg-surface, text-ink, text-ink-3) for anything you draw around it, and className where the piece takes one. Don't rewrite its motion or internals.
9. Run the project's typecheck (for example `npx tsc --noEmit`; on a fresh Next.js project run `npx next typegen` first, or it can't find types like LayoutProps). If you can run the app, open the page at a desktop and a phone width and check it renders with no console errors.
10. If AGENTS.md or CLAUDE.md has no Detent section yet, add the block from https://detentui.com/agents.md so later tasks pick the right pieces.
11. Tell the user what you added, where, and anything they still need to fill in.

## Details

- Type `#` in the box to file an item under a group; Tab completes it.
- Items from teammates fade in tinted in their colour with "Name · just now", then settle.
- A ticked item strikes through, waits a beat in case it was a slip, then moves into Done.
- While you read, the list holds still: teammates’ new items wait behind a "2 new" pill and land when you tap it or look away.
- Pass `people`, `groups` and `items`; `onItemsChange` hands you the list after every add or tick, so it plugs into any sync layer.
- The body scrolls inside a fixed `height`, so the page around it never moves. Follows light and dark and reduced motion.

## Install

Free, MIT licensed.

```bash
npx shadcn add https://detentui.com/r/livelist
```

Needs React 19 and Tailwind CSS v4. The source lands in components/detent; import it from `@/components/detent/components/livelist/LiveList`.

## Looks like

![Live list](https://detentui.com/components/livelist/opengraph-image)

This is the example below, rendered. The live, interactive version is at https://detentui.com/components/livelist.

## Example

A working example that typechecks against the installed piece. Keep its layout as a starting point and swap the sample data for the project's real data. Outer wrappers like `size-full` or a dark background come from the demo stage: give the parent a real size, or drop them.

```tsx
'use client'

import { useState } from 'react'
import { LiveList } from '@/components/detent/components/livelist/LiveList'
import type { LiveGroup, LiveItem, LivePerson } from '@/components/detent/components/livelist/LiveList'

// hue is 0 to 360: each person's and group's colour
const people: LivePerson[] = [
  { id: 'you', name: 'You', hue: 250 },
  { id: 'maya', name: 'Maya Chen', hue: 150 },
]
const groups: LiveGroup[] = [
  { id: 'build', label: 'Build', hue: 240 },
  { id: 'launch', label: 'Launch', hue: 50 },
]

export function LaunchList({ initial }: { initial: LiveItem[] }) {
  // Keep the items in your realtime store (Liveblocks, a websocket, a database) and pass every change through it.
  const [items, setItems] = useState(initial)
  return <LiveList title="Launch week" people={people} groups={groups} me="you" items={items} onItemsChange={setItems} height={360} />
}
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` (required) | `string` |  | The list's name, shown in its header. |
| `people` (required) | `LivePerson[]` |  | Everyone on the list: an id, a name and a hue for their colour. |
| `groups` (required) | `LiveGroup[]` |  | The groups items are filed under: an id, a label and a hue. |
| `items` | `LiveItem[]` |  | The items, when you control the list. Pair with onItemsChange. |
| `defaultItems` | `LiveItem[]` | `[]` | The items to start with when the list keeps its own state. |
| `onItemsChange` | `(items: LiveItem[]) => void` |  | Called with the whole list after any add or tick. |
| `me` (required) | `string` |  | The id of the person using it; their items are added under this id. |
| `height` | `number` | `340` | The height of the scrolling body in pixels. The card never grows past it. |

## Keyboard shortcuts

| Keys | Action |
| --- | --- |
| # | Pick a group |
| Tab | Complete the group |
| Enter | Add the item |

## Motion and accessibility

- Wrap your root layout once in `<MotionConfig reducedMotion="user">` from motion/react; every Detent piece then respects reduced motion.
- Style it through the Detent theme tokens and `className`, not by editing internals first.

Every Detent piece, with when to use each: https://detentui.com/llms.txt · Agent rules to paste into AGENTS.md: https://detentui.com/agents.md

## Related
- [All components](https://detentui.com/components)
- [Pro](https://detentui.com/pro)
