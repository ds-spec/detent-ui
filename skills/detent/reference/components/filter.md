# Ask filter — Detent

> Type what you want to see in plain words. Each phrase hangs its filter on a thread, and when a word could mean two things, it asks.

Canonical: https://detentui.com/components/filter
Last updated: 2026-12-18

## About

Type what you want to see in plain words. Each phrase hangs its filter on a thread, and when a word could mean two things, it asks.

## When to use

- Use it for: Filtering a table or list by typing plain words that become filters, asking when a word is ambiguous.
- Don't use it for: Two or three fixed dropdown filters.

## Placement

Directly above the table or list it filters, the full width of that table. The bar keeps its height, so the list below never jumps.

## For agents

Prompt to give a coding agent: "Add Detent's Ask filter to this project. Fetch https://detentui.com/components/filter.md and follow its "For agents" steps. It's a Detent Pro piece: if the @detent-pro registry isn't set up here yet, do https://detentui.com/pro-setup.md first."

1. Check package.json: Detent needs React 19 and Tailwind CSS v4. If either is missing or older, stop and tell the user.
2. If the project root has no components.json, run `npx shadcn@latest init --defaults --yes` there.
3. This is a Pro piece. If components.json has no "@detent-pro" registry, or .env.local has no DETENT_PRO_KEY, follow https://detentui.com/pro-setup.md first. If the user has no Pro key, don't install it: tell them it needs Detent Pro and what it would add (this page's About), and only offer a free piece from https://detentui.com/agents.md if one genuinely does the same job.
4. Install it from the project root: `npx shadcn@latest add @detent-pro/filter`
5. Make sure the root layout (in Next.js, app/layout.tsx) wraps its children once in `<MotionConfig reducedMotion="user">` from motion/react. Add it only if it is not there.
6. Import `AskFilter` from `@/components/detent/components/filter/AskFilter` and render it where the user asked, sized and placed as the Placement section says. Start from the Example below (required props: `read`, `count`, `total`), keep its layout, and swap in the project's real data.
7. If the project has no real data for it yet, put clearly marked placeholders in one content file. Never invent customer quotes, names or numbers and present them as real.
8. Detent pieces are client components. If you pass them functions (format, onChange, render props), do it from a client component; a server page can only pass plain data, so load the data on the server and hand it to a small client wrapper.
9. Use the Detent theme tokens (like bg-surface, text-ink, text-ink-3) for anything you draw around it, and className where the piece takes one. Don't rewrite its motion or internals.
10. Run the project's typecheck (for example `npx tsc --noEmit`; on a fresh Next.js project run `npx next typegen` first, or it can't find types like LayoutProps). If you can run the app, open the page at a desktop and a phone width and check it renders with no console errors.
11. If AGENTS.md or CLAUDE.md has no Detent section yet, add the block from https://detentui.com/agents.md so later tasks pick the right pieces.
12. Tell the user what you added, where, and anything they still need to fill in.

## Details

- Each phrase the assistant understood is underlined, and a thread runs from it to the filter it became, so a wrong reading is obvious and one click from fixed.
- Click a filter and the other ways its words could be read open beneath it, each with a note on what it means; its thread and underline light up in the accent.
- When a word could mean two things, its filter is dashed in amber and one short question waits beneath, its answers numbered for the keyboard and each with its own count.
- Until you answer, the count is a range: the fewest and the most the answer could give.
- One line under the filters always says what is being shown, in plain words.
- Bring your own model through read(), and count however your data lives. The bar, the filters and that line keep their sizes, so the list below never moves.

## Install

Part of Detent Pro. The `@detent-pro` registry must be in components.json and `DETENT_PRO_KEY` set in .env.local first: https://detentui.com/pro-setup.md

```bash
npx shadcn add @detent-pro/filter
```

Needs React 19 and Tailwind CSS v4. The source lands in components/detent; import it from `@/components/detent/components/filter/AskFilter`.

## Looks like

![Ask filter](https://detentui.com/components/filter/opengraph-image)

This is the example below, rendered. The live, interactive version is at https://detentui.com/components/filter.

## Example

A working example that typechecks against the installed piece. Keep its layout as a starting point and swap the sample data for the project's real data. Outer wrappers like `size-full` or a dark background come from the demo stage: give the parent a real size, or drop them.

```tsx
'use client'

import { AskFilter } from '@/components/detent/components/filter/AskFilter'
import type { Clause, Filter } from '@/components/detent/components/filter/AskFilter'

type Request = { service: string; browser: string; ms: number }

export function RequestFilter({ rows }: { rows: Request[] }) {
  // Your model reads the words into clauses: which words (at), which field, and the readings to choose from.
  const read = async (text: string, signal: AbortSignal): Promise<Clause[]> => {
    const res = await fetch('/api/filters', { method: 'POST', body: JSON.stringify({ text }), signal })
    return res.json()
  }
  const keep = (filters: Filter[]) => (r: Request) =>
    filters.every((f) => (f.field === 'browser' ? r.browser === f.value : f.field === 'service' ? r.service === f.value : true))
  return (
    <AskFilter
      label="Requests"
      read={read}
      count={(filters) => rows.filter(keep(filters)).length}
      total={rows.length}
      unit="requests"
      suggestions={['slow checkout requests from Safari since the deploy']}
      onFilters={(filters) => console.log(filters)}
    />
  )
}
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `label` | `string` |  | A small label above the bar: what's being filtered. |
| `placeholder` | `string` | `'Ask for what you want to see'` |  |
| `read` (required) | `(text: string, signal: AbortSignal) => Promise<Clause[]>` |  | Reads what was typed into clauses. Your model goes here; abort when `signal` fires. |
| `count` (required) | `(filters: Filter[]) => number` |  | How many results a set of filters leaves. Called once per option to give the range while it asks. |
| `total` (required) | `number` |  | How many there are with no filters. |
| `unit` | `string` | `'results'` |  |
| `readback` | `(filters: Filter[]) => string` | `(f) => f.map((x) => x.value).join(' · ')` | The filters said back in plain words, for the line under them. |
| `onFilters` | `(filters: Filter[]) => void` |  |  |
| `suggestions` | `string[]` | `[]` | Questions to offer before anything is typed. |
| `ref` | `Ref<AskFilterHandle>` |  |  |

## Keyboard shortcuts

| Keys | Action |
| --- | --- |
| ↵ | Read what you typed |
| 1 – 9 | Answer the question |
| Esc | Close the readings, or clear |

## Motion and accessibility

- Wrap your root layout once in `<MotionConfig reducedMotion="user">` from motion/react; every Detent piece then respects reduced motion.
- Style it through the Detent theme tokens and `className`, not by editing internals first.

Every Detent piece, with when to use each: https://detentui.com/llms.txt · Agent rules to paste into AGENTS.md: https://detentui.com/agents.md

## Related
- [Interactive React Chart Components for shadcn](https://detentui.com/react-chart-components)
- [shadcn Dashboard Blocks and Components for React](https://detentui.com/shadcn-dashboard-blocks)
- [All components](https://detentui.com/components)
- [Pro](https://detentui.com/pro)
