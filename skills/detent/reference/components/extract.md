# Extraction review — Detent

> Check what an AI read from a document before it’s saved. Point at a field and a thread runs to where it came from; what it isn’t sure of comes first, one at a time.

Canonical: https://detentui.com/components/extract
Last updated: 2026-12-18

## About

Check what an AI read from a document before it’s saved. Point at a field and a thread runs to where it came from; what it isn’t sure of comes first, one at a time.

## When to use

- Use it for: Reviewing fields an AI pulled out of a document (invoice, form) before they are saved, uncertain fields first.
- Don't use it for: Editing a plain form that no AI filled in.

## Placement

Its own review screen, about 900 by 700 (its `size` default): the document left, fields right. On narrow screens give it the full width.

## For agents

Prompt to give a coding agent: "Add Detent's Extraction review to this project. Fetch https://detentui.com/components/extract.md and follow its "For agents" steps. It's a Detent Pro piece: if the @detent-pro registry isn't set up here yet, do https://detentui.com/pro-setup.md first."

1. Check package.json: Detent needs React 19 and Tailwind CSS v4. If either is missing or older, stop and tell the user.
2. If the project root has no components.json, run `npx shadcn@latest init --defaults --yes` there.
3. This is a Pro piece. If components.json has no "@detent-pro" registry, or .env.local has no DETENT_PRO_KEY, follow https://detentui.com/pro-setup.md first. If the user has no Pro key, don't install it: tell them it needs Detent Pro and what it would add (this page's About), and only offer a free piece from https://detentui.com/agents.md if one genuinely does the same job.
4. Install it from the project root: `npx shadcn@latest add @detent-pro/extract`
5. Make sure the root layout (in Next.js, app/layout.tsx) wraps its children once in `<MotionConfig reducedMotion="user">` from motion/react. Add it only if it is not there.
6. Import `ExtractionReview` from `@/components/detent/components/extract/ExtractionReview` and render it where the user asked, sized and placed as the Placement section says. Start from the Example below (required props: `page`, `fields`), keep its layout, and swap in the project's real data.
7. If the project has no real data for it yet, put clearly marked placeholders in one content file. Never invent customer quotes, names or numbers and present them as real.
8. Detent pieces are client components. If you pass them functions (format, onChange, render props), do it from a client component; a server page can only pass plain data, so load the data on the server and hand it to a small client wrapper.
9. Use the Detent theme tokens (like bg-surface, text-ink, text-ink-3) for anything you draw around it, and className where the piece takes one. Don't rewrite its motion or internals.
10. Run the project's typecheck (for example `npx tsc --noEmit`; on a fresh Next.js project run `npx next typegen` first, or it can't find types like LayoutProps). If you can run the app, open the page at a desktop and a phone width and check it renders with no console errors.
11. If AGENTS.md or CLAUDE.md has no Detent section yet, add the block from https://detentui.com/agents.md so later tasks pick the right pieces.
12. Tell the user what you added, where, and anything they still need to fill in.

## Details

- The page on the left, what was read from it on the right. Every field has a faint box on the page; point at one and its box lights up, with a thread running to it down the gutter, so no line crosses what you’re reading.
- What it isn’t sure of comes first, the riskiest at the top: the piece of the page shown large, a sentence on why it was flagged, and the choices. Amber is worth a look; red is a reason to stop.
- A value found off the page, like a PO number from the email, shows the line it was found in instead.
- Everything read with confidence waits below as a quiet list. What you settle joins it, marked as checked by you.
- Approve stays shut until every check is settled, and a hold keeps it shut.
- Boxes come in the shape extraction services return them, fractions of the page, so the page can be an image, a PDF render or anything you draw.

## Install

Part of Detent Pro. The `@detent-pro` registry must be in components.json and `DETENT_PRO_KEY` set in .env.local first: https://detentui.com/pro-setup.md

```bash
npx shadcn add @detent-pro/extract
```

Needs React 19 and Tailwind CSS v4. The source lands in components/detent; import it from `@/components/detent/components/extract/ExtractionReview`.

## Looks like

![Extraction review](https://detentui.com/components/extract/opengraph-image)

This is the example below, rendered. The live, interactive version is at https://detentui.com/components/extract.

## Example

A working example that typechecks against the installed piece. Keep its layout as a starting point and swap the sample data for the project's real data. Outer wrappers like `size-full` or a dark background come from the demo stage: give the parent a real size, or drop them.

```tsx
'use client'

import { ExtractionReview } from '@/components/detent/components/extract/ExtractionReview'
import type { Field } from '@/components/detent/components/extract/ExtractionReview'

// What the model read. box is where it sits on the page: [left, top, width, height], as fractions of the page.
const fields: Field[] = [
  { id: 'vendor', label: 'Vendor', value: 'Northwind Supply Co.', box: [0.08, 0.06, 0.37, 0.035] },
  { id: 'total', label: 'Total', value: '$2,417.04', box: [0.73, 0.7, 0.19, 0.033] },
  {
    id: 'bank',
    label: 'Bank account',
    value: 'GB29 NWBK … 4471',
    box: [0.39, 0.88, 0.34, 0.023],
    state: 'risk',
    flag: 'Bank account changed',
    note: 'The last three were paid to …9012.',
    choices: [
      { label: 'Hold and call Northwind', primary: true, to: 'hold' },
      { label: 'New details are right', to: 'ok' },
    ],
  },
]

export function InvoiceReview({ imageUrl }: { imageUrl: string }) {
  return (
    <ExtractionReview
      label="Invoice · from billing@northwind.co"
      title={['Northwind, $2,417.04', 'due Nov 13.']}
      page={{ node: <img src={imageUrl} alt="The invoice" className="size-full object-contain" />, width: 340, height: 440 }}
      fields={fields}
      onApprove={() => console.log('save')}
      onReject={() => console.log('reject')}
    />
  )
}
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `label` | `string` |  | A small label: what it is and where it came from. |
| `title` | `[string, string]` |  | The headline, as a two-tone pair: the facts, then the quieter rest. |
| `page` (required) | `{ node: ReactNode; width: number; height: number }` |  | The page as you draw it, and the size it's drawn at; it's scaled to fit. |
| `fields` (required) | `Field[]` |  |  |
| `approveLabel` | `string` | `'Approve and post'` |  |
| `onChoose` | `(id: string, choice: Choice) => void` |  |  |
| `onApprove` | `() => void` |  |  |
| `onReject` | `() => void` |  |  |
| `size` | `{ w: number; h: number }` | `{ w: 900, h: 700 }` |  |
| `ref` | `Ref<ExtractionHandle>` |  |  |

## Motion and accessibility

- Wrap your root layout once in `<MotionConfig reducedMotion="user">` from motion/react; every Detent piece then respects reduced motion.
- Style it through the Detent theme tokens and `className`, not by editing internals first.

Every Detent piece, with when to use each: https://detentui.com/llms.txt · Agent rules to paste into AGENTS.md: https://detentui.com/agents.md

## Related
- [AI Agent UI Components for React](https://detentui.com/ai-agent-ui)
- [All components](https://detentui.com/components)
- [Pro](https://detentui.com/pro)
