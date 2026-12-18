# Diff review — Detent

> Code an agent wants to change, reviewed hunk by hunk. Lines stream in, verdicts stamp down, and unified slides into split.

Canonical: https://detentui.com/components/diff
Last updated: 2026-12-18

## About

Code an agent wants to change, reviewed hunk by hunk. Lines stream in, verdicts stamp down, and unified slides into split.

## When to use

- Use it for: Reviewing a code change an agent proposes, hunk by hunk, before it is applied.
- Don't use it for: Showing a static code sample or a plain file preview. Use a normal code block instead.

## Placement

Give it its own panel or modal, about 720 by 600 (its `size` default), beside or below the agent chat that proposed the change. It keeps that frame while lines stream in, so reserve the space up front.

## For agents

Prompt to give a coding agent: "Add Detent's Diff review to this project. Fetch https://detentui.com/components/diff.md and follow its "For agents" steps."

1. Check package.json: Detent needs React 19 and Tailwind CSS v4. If either is missing or older, stop and tell the user.
2. If the project root has no components.json, run `npx shadcn@latest init --defaults --yes` there.
3. Install it from the project root: `npx shadcn@latest add https://detentui.com/r/diff`
4. Make sure the root layout (in Next.js, app/layout.tsx) wraps its children once in `<MotionConfig reducedMotion="user">` from motion/react. Add it only if it is not there.
5. Import `DiffReview` from `@/components/detent/components/diff/DiffReview` and render it where the user asked, sized and placed as the Placement section says. Start from the Example below (required props: `title`, `file`, `hunks`), keep its layout, and swap in the project's real data.
6. If the project has no real data for it yet, put clearly marked placeholders in one content file. Never invent customer quotes, names or numbers and present them as real.
7. Detent pieces are client components. If you pass them functions (format, onChange, render props), do it from a client component; a server page can only pass plain data, so load the data on the server and hand it to a small client wrapper.
8. Use the Detent theme tokens (like bg-surface, text-ink, text-ink-3) for anything you draw around it, and className where the piece takes one. Don't rewrite its motion or internals.
9. Run the project's typecheck (for example `npx tsc --noEmit`; on a fresh Next.js project run `npx next typegen` first, or it can't find types like LayoutProps). If you can run the app, open the page at a desktop and a phone width and check it renders with no console errors.
10. If AGENTS.md or CLAUDE.md has no Detent section yet, add the block from https://detentui.com/agents.md so later tasks pick the right pieces.
11. Tell the user what you added, where, and anything they still need to fill in.

## Details

- Lines stream in as the agent writes them, and the counts in the header roll up with each one.
- Every row is placed from a layout model, so unified to split is a single spring: removed lines slide left to sit beside their replacements.
- Accepting a hunk resolves it into the final code; rejecting it puts the old lines back. The removed side fades where it stood.
- The words that actually changed are marked inside each line, and lines too different to compare are left unmarked.
- Verdicts land like a rubber stamp, and each one moves you on to the next hunk that still needs a look.
- Buttons, stamps and the writing state share one fixed slot per hunk, so the header never shifts.

## Install

Free, MIT licensed.

```bash
npx shadcn add https://detentui.com/r/diff
```

Needs React 19 and Tailwind CSS v4. The source lands in components/detent; import it from `@/components/detent/components/diff/DiffReview`.

## Looks like

![Diff review](https://detentui.com/components/diff/opengraph-image)

This is the example below, rendered. The live, interactive version is at https://detentui.com/components/diff.

## Example

A working example that typechecks against the installed piece. Keep its layout as a starting point and swap the sample data for the project's real data. Outer wrappers like `size-full` or a dark background come from the demo stage: give the parent a real size, or drop them.

```tsx
'use client'

import { DiffReview } from '@/components/detent/components/diff/DiffReview'
import type { Hunk, Verdict } from '@/components/detent/components/diff/DiffReview'

// The change your agent proposed, a hunk at a time. Each line is ['ctx' | 'add' | 'del', text].
const hunks: Hunk[] = [
  {
    id: 'limits',
    scope: 'LIMITS',
    o: 12,
    n: 12,
    lines: [
      ['ctx', 'export const LIMITS = {'],
      ['del', '  approvalOver: 1000,'],
      ['add', '  approvalOver: 500,'],
      ['ctx', '}'],
    ],
  },
]

export function ReviewChange() {
  const apply = (verdicts: Record<string, Verdict>) => {
    // Apply the hunks marked 'accepted', drop the 'rejected' ones.
    console.log(verdicts)
  }
  return <DiffReview title="Apply the Q3 refund rules" file="src/billing/refunds.ts" hunks={hunks} onApply={apply} />
}
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` (required) | `string` |  | What the change is, in the header. |
| `file` (required) | `string` |  | The file's path. |
| `hunks` (required) | `Hunk[]` |  | The change, a hunk at a time: where it is, and its lines as context, added or removed. |
| `onApply` | `(verdicts: Record<string, Verdict>) => void` |  | Called with each hunk's verdict when a person applies the review. |
| `size` | `{ w: number; h: number }` | `{ w: 720, h: 600 }` | The review's frame; it never changes while you work. |
| `shown` | `number` |  | How many lines the agent has written so far, across all hunks. Leave out when complete. |
| `ref` | `Ref<DiffHandle>` |  |  |

## Keyboard shortcuts

| Keys | Action |
| --- | --- |
| J / K | Next or previous hunk |
| A | Accept the hunk |
| R | Reject the hunk |
| U | Undo the verdict |
| S | Switch unified and split |
| ↵ | Apply when everything is reviewed |

## Motion and accessibility

- Wrap your root layout once in `<MotionConfig reducedMotion="user">` from motion/react; every Detent piece then respects reduced motion.
- Style it through the Detent theme tokens and `className`, not by editing internals first.

Every Detent piece, with when to use each: https://detentui.com/llms.txt · Agent rules to paste into AGENTS.md: https://detentui.com/agents.md

## Related
- [AI Agent UI Components for React](https://detentui.com/ai-agent-ui)
- [AI Coding Agent UI Components for React](https://detentui.com/ai-coding-agent-ui)
- [All components](https://detentui.com/components)
- [Pro](https://detentui.com/pro)
