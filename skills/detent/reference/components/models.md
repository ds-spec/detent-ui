# Model & effort — Detent

> Pick a model and how hard it thinks. Effort is a real detent you drag and flick, with the time and cost of every model running with your finger, so you feel what thinking harder costs before you choose.

Canonical: https://detentui.com/components/models
Last updated: 2026-12-18

## About

Pick a model and how hard it thinks. Effort is a real detent you drag and flick, with the time and cost of every model running with your finger, so you feel what thinking harder costs before you choose.

## When to use

- Use it for: Choosing an AI model and how much effort it spends, with time and cost shown before running.
- Don't use it for: A product with a single fixed model, or non-AI settings. Use [Phrase](https://detentui.com/components/phrase.md) instead.

## Placement

Inside a composer, in its bottom row beside the send button. The menu opens upward, so it needs about 300px above it inside the viewport. Never on its own in a page.

## For agents

Prompt to give a coding agent: "Add Detent's Model & effort to this project. Fetch https://detentui.com/components/models.md and follow its "For agents" steps."

1. Check package.json: Detent needs React 19 and Tailwind CSS v4. If either is missing or older, stop and tell the user.
2. If the project root has no components.json, run `npx shadcn@latest init --defaults --yes` there.
3. Install it from the project root: `npx shadcn@latest add https://detentui.com/r/models`
4. Make sure the root layout (in Next.js, app/layout.tsx) wraps its children once in `<MotionConfig reducedMotion="user">` from motion/react. Add it only if it is not there.
5. Import `ModelPicker` from `@/components/detent/components/models/ModelPicker` and render it where the user asked, sized and placed as the Placement section says. Start from the Example below (required props: `models`, `value`, `onChange`), keep its layout, and swap in the project's real data.
6. If the project has no real data for it yet, put clearly marked placeholders in one content file. Never invent customer quotes, names or numbers and present them as real.
7. Detent pieces are client components. If you pass them functions (format, onChange, render props), do it from a client component; a server page can only pass plain data, so load the data on the server and hand it to a small client wrapper.
8. Use the Detent theme tokens (like bg-surface, text-ink, text-ink-3) for anything you draw around it, and className where the piece takes one. Don't rewrite its motion or internals.
9. Run the project's typecheck (for example `npx tsc --noEmit`; on a fresh Next.js project run `npx next typegen` first, or it can't find types like LayoutProps). If you can run the app, open the page at a desktop and a phone width and check it renders with no console errors.
10. If AGENTS.md or CLAUDE.md has no Detent section yet, add the block from https://detentui.com/agents.md so later tasks pick the right pieces.
11. Tell the user what you added, where, and anything they still need to fill in.

## Details

- Grab the plate and drag or flick it along Low, Medium, High and Max. It catches in each notch with a soft tick, and a flick works out where it would come to rest before it settles there.
- Time and cost run continuously with your finger on every row at once. They don’t jump at each stop, so the whole list is a comparison while you’re still deciding.
- Catch it mid-flight and it keeps its speed in your hand. Push past either end and it gives like a rubber band.
- A model that doesn’t reason ignores effort and stays put, which says so without a word.
- The trigger reads the setting, “Pro Medium”, and fits in any composer. The menu opens upward. Pass `muted` to silence the tick.

## Install

Free, MIT licensed.

```bash
npx shadcn add https://detentui.com/r/models
```

Needs React 19 and Tailwind CSS v4. The source lands in components/detent; import it from `@/components/detent/components/models/ModelPicker`.

## Looks like

![Model & effort](https://detentui.com/components/models/opengraph-image)

This is the example below, rendered. The live, interactive version is at https://detentui.com/components/models.

## Example

A working example that typechecks against the installed piece. Keep its layout as a starting point and swap the sample data for the project's real data. Outer wrappers like `size-full` or a dark background come from the demo stage: give the parent a real size, or drop them.

```tsx
'use client'

import { useState } from 'react'
import { ModelPicker } from '@/components/detent/components/models/ModelPicker'
import type { Model, ModelValue } from '@/components/detent/components/models/ModelPicker'

// time is seconds per answer, cost is dollars per answer, at the middle effort
const models: Model[] = [
  { id: 'flash', name: 'Flash', blurb: 'For simple asks', time: 1.4, cost: 0.002, reasons: false },
  { id: 'pro', name: 'Pro', blurb: 'The everyday default', time: 4, cost: 0.012 },
  { id: 'max', name: 'Max', blurb: 'For hard problems', time: 11, cost: 0.06 },
]

export function ChooseModel() {
  const [value, setValue] = useState<ModelValue>({ model: 'pro', effort: 1 })
  // Sits in the composer's bottom row, beside the send button.
  return <ModelPicker models={models} value={value} onChange={setValue} />
}
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `models` (required) | `Model[]` |  | The models to choose from. |
| `value` (required) | `ModelValue` |  | The model and effort in use. |
| `onChange` (required) | `(v: ModelValue) => void` |  | Called when either changes. |
| `efforts` | `Effort[]` | `EFFORTS` | The effort levels, with what each does to time and cost. |
| `defaultOpen` | `boolean` | `false` | Start with the menu open. |
| `lift` | `number` | `10` | How far above the trigger the menu sits, in px, to clear a composer. |
| `side` | `'top' \| 'bottom'` | `'top'` |  |
| `currency` | `string` | `'USD'` |  |
| `muted` | `boolean` |  | Silence the soft tick effort makes as it catches a notch. |
| `ref` | `Ref<PickerHandle>` |  |  |

## Keyboard shortcuts

| Keys | Action |
| --- | --- |
| ↑ / ↓ | Move through the models |
| ← / → | Change effort |
| ↵ | Choose |
| Esc | Close |

## Motion and accessibility

- Wrap your root layout once in `<MotionConfig reducedMotion="user">` from motion/react; every Detent piece then respects reduced motion.
- Style it through the Detent theme tokens and `className`, not by editing internals first.

Every Detent piece, with when to use each: https://detentui.com/llms.txt · Agent rules to paste into AGENTS.md: https://detentui.com/agents.md

## Related
- [AI Agent UI Components for React](https://detentui.com/ai-agent-ui)
- [AI Chat UI Components for React](https://detentui.com/ai-chat-ui-components)
- [AI Coding Agent UI Components for React](https://detentui.com/ai-coding-agent-ui)
- [All components](https://detentui.com/components)
- [Pro](https://detentui.com/pro)
