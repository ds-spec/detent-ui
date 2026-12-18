# Phrase — Detent

> Settings written as one sentence. Only the words you can change are dark: tap a word to pick another, drag a number sideways to dial it, and the line under it says what your choice means.

Canonical: https://detentui.com/components/phrase
Last updated: 2026-12-18

## About

Settings written as one sentence. Only the words you can change are dark: tap a word to pick another, drag a number sideways to dial it, and the line under it says what your choice means.

## When to use

- Use it for: A few related settings written as one readable sentence with words to pick and numbers to drag.
- Don't use it for: Long forms or more than about five settings.

## Placement

A settings card or panel 400 to 520 wide, one sentence per card.

## For agents

Prompt to give a coding agent: "Add Detent's Phrase to this project. Fetch https://detentui.com/components/phrase.md and follow its "For agents" steps."

1. Check package.json: Detent needs React 19 and Tailwind CSS v4. If either is missing or older, stop and tell the user.
2. If the project root has no components.json, run `npx shadcn@latest init --defaults --yes` there.
3. Install it from the project root: `npx shadcn@latest add https://detentui.com/r/phrase`
4. Make sure the root layout (in Next.js, app/layout.tsx) wraps its children once in `<MotionConfig reducedMotion="user">` from motion/react. Add it only if it is not there.
5. Import `Phrase` from `@/components/detent/components/phrase/Phrase` and render it where the user asked, sized and placed as the Placement section says. Start from the Example below (required props: `parts`), keep its layout, and swap in the project's real data.
6. If the project has no real data for it yet, put clearly marked placeholders in one content file. Never invent customer quotes, names or numbers and present them as real.
7. Detent pieces are client components. If you pass them functions (format, onChange, render props), do it from a client component; a server page can only pass plain data, so load the data on the server and hand it to a small client wrapper.
8. Use the Detent theme tokens (like bg-surface, text-ink, text-ink-3) for anything you draw around it, and className where the piece takes one. Don't rewrite its motion or internals.
9. Run the project's typecheck (for example `npx tsc --noEmit`; on a fresh Next.js project run `npx next typegen` first, or it can't find types like LayoutProps). If you can run the app, open the page at a desktop and a phone width and check it renders with no console errors.
10. If AGENTS.md or CLAUDE.md has no Detent section yet, add the block from https://detentui.com/agents.md so later tasks pick the right pieces.
11. Tell the user what you added, where, and anything they still need to fill in.

## Details

- Mix words and numbers in one sentence through `parts`: plain text, a choice with `options`, or a number with `min`, `max` and `step`.
- A word opens a short menu under itself. A number rolls as you drag it, and a tap opens − and + for people who don’t drag.
- Pass `says` to write the line under it from the current values, so people see what their choice does before they leave.
- Only the part you change moves: it eases to its new width, the sentence flows around it, and the card eases if a line wraps.
- Use `value` and `onChange` to control it, or `defaultValue` to let it keep its own state. With reduced motion every change is instant.

## Install

Free, MIT licensed.

```bash
npx shadcn add https://detentui.com/r/phrase
```

Needs React 19 and Tailwind CSS v4. The source lands in components/detent; import it from `@/components/detent/components/phrase/Phrase`.

## Looks like

![Phrase](https://detentui.com/components/phrase/opengraph-image)

This is the example below, rendered. The live, interactive version is at https://detentui.com/components/phrase.

## Example

A working example that typechecks against the installed piece. Keep its layout as a starting point and swap the sample data for the project's real data. Outer wrappers like `size-full` or a dark background come from the demo stage: give the parent a real size, or drop them.

```tsx
'use client'

import { Phrase } from '@/components/detent/components/phrase/Phrase'

const n = (v: string | number) => Number(v)
const fmt = (v: number) => v.toLocaleString('en-US')
const WHO: Record<string, number> = { 'at Acme': 48, 'I invite': 3 }
export function PhraseExample() {
  return (
    <div className="grid size-full place-items-center p-4">
      <div className="w-[480px] max-w-full space-y-3">
        <Phrase
          title="Sharing"
          aside="Q4 plan"
          parts={['Anyone ', { id: 'who', label: 'Who', options: ['at Acme', 'on the web', 'I invite'] }, ' with the link can ', { id: 'can', label: 'Access', options: ['view', 'comment', 'edit'] }, '.']}
          defaultValue={{ who: 'at Acme', can: 'edit' }}
          says={({ who, can }) => (who === 'on the web' ? `Public. Anyone who finds the link can ${can} it.` : `${WHO[who]} people can ${can} this right now.`)}
        />
        <Phrase
          title="Billing"
          aside="Team plan"
          parts={['Bill me ', { id: 'plan', label: 'Billing period', options: ['monthly', 'yearly'] }, ' for ', { id: 'seats', label: 'Seats', min: 1, max: 200 }, ' seats.']}
          defaultValue={{ plan: 'monthly', seats: 5 }}
          says={({ plan, seats }) => (plan === 'yearly' ? `$${fmt(n(seats) * 120)} a year, two months free.` : `$${fmt(n(seats) * 12)} a month, $12 a seat.`)}
        />
      </div>
    </div>
  )
}
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `parts` (required) | `PhrasePart[]` |  | The sentence, in order: plain text, a choice ({ id, options }) or a number ({ id, label, min, max, step }). |
| `value` | `PhraseValues` |  | The current values by id, for a controlled phrase. |
| `defaultValue` | `PhraseValues` |  | The values it starts with. Without it, each choice starts on its first option and each number on its min. |
| `onChange` | `(values: PhraseValues) => void` |  | Called with every value whenever one changes. |
| `title` | `ReactNode` |  | The small heading on the card. |
| `aside` | `ReactNode` |  | Quiet text at the right of the heading. |
| `says` | `(values: PhraseValues) => ReactNode` |  | Writes the line under the sentence from the current values. Leave it out for no line. |
| `className` | `string` | `''` | Classes for the card. |

## Keyboard shortcuts

| Keys | Action |
| --- | --- |
| Enter | Open a word |
| Arrows | Move through choices, or step a number |
| Shift + arrows | Step a number by ten |
| Esc | Close |

## Motion and accessibility

- Wrap your root layout once in `<MotionConfig reducedMotion="user">` from motion/react; every Detent piece then respects reduced motion.
- Style it through the Detent theme tokens and `className`, not by editing internals first.

Every Detent piece, with when to use each: https://detentui.com/llms.txt · Agent rules to paste into AGENTS.md: https://detentui.com/agents.md

## Related
- [All components](https://detentui.com/components)
- [Pro](https://detentui.com/pro)
