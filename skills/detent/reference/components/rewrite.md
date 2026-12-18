# Rewrite — Detent

> Select a phrase, say how it should read, and watch it rewritten in place like a tracked change. Tab takes it.

Canonical: https://detentui.com/components/rewrite
Last updated: 2026-12-18

## About

Select a phrase, say how it should read, and watch it rewritten in place like a tracked change. Tab takes it.

## When to use

- Use it for: Letting someone select a phrase in a document and have AI rewrite it in place, accepted with Tab.
- Don't use it for: A chat box or a whole-document generate button. Use [Prompt box](https://detentui.com/components/prompt.md) instead.

## Placement

Wrap the paragraph being edited, in a document column 560 to 720 wide. One per editor; it brings its own bar, so leave space above the text for it and add no toolbar of your own.

## For agents

Prompt to give a coding agent: "Add Detent's Rewrite to this project. Fetch https://detentui.com/components/rewrite.md and follow its "For agents" steps."

1. Check package.json: Detent needs React 19 and Tailwind CSS v4. If either is missing or older, stop and tell the user.
2. If the project root has no components.json, run `npx shadcn@latest init --defaults --yes` there.
3. Install it from the project root: `npx shadcn@latest add https://detentui.com/r/rewrite`
4. Make sure the root layout (in Next.js, app/layout.tsx) wraps its children once in `<MotionConfig reducedMotion="user">` from motion/react. Add it only if it is not there.
5. Import `Rewrite` from `@/components/detent/components/rewrite/Rewrite` and render it where the user asked, sized and placed as the Placement section says. Start from the Example below (required props: `text`, `rewrite`), keep its layout, and swap in the project's real data.
6. If the project has no real data for it yet, put clearly marked placeholders in one content file. Never invent customer quotes, names or numbers and present them as real.
7. Detent pieces are client components. If you pass them functions (format, onChange, render props), do it from a client component; a server page can only pass plain data, so load the data on the server and hand it to a small client wrapper.
8. Use the Detent theme tokens (like bg-surface, text-ink, text-ink-3) for anything you draw around it, and className where the piece takes one. Don't rewrite its motion or internals.
9. Run the project's typecheck (for example `npx tsc --noEmit`; on a fresh Next.js project run `npx next typegen` first, or it can't find types like LayoutProps). If you can run the app, open the page at a desktop and a phone width and check it renders with no console errors.
10. If AGENTS.md or CLAUDE.md has no Detent section yet, add the block from https://detentui.com/agents.md so later tasks pick the right pieces.
11. Tell the user what you added, where, and anything they still need to fill in.

## Details

- A bar docks under the selection, never on the words you are deciding about: say what you want in your own words, or take a quick ask.
- While the assistant works the bar wears the Intelligence edge, loud the first time and quiet after, and the chosen words shimmer in place.
- Its version streams in after the original, which is struck through, so you read the change before you take it.
- The bar says how much the change moved, in words, so a rewrite that grew when you asked for shorter is obvious at a glance.
- Tab accepts: the old words fold away and the new ones settle in with one sweep of green. Escape puts everything back, even mid-way.
- Try again asks for another version of the same request without losing your selection.

## Install

Free, MIT licensed.

```bash
npx shadcn add https://detentui.com/r/rewrite
```

Needs React 19 and Tailwind CSS v4. The source lands in components/detent; import it from `@/components/detent/components/rewrite/Rewrite`.

## Looks like

![Rewrite](https://detentui.com/components/rewrite/opengraph-image)

This is the example below, rendered. The live, interactive version is at https://detentui.com/components/rewrite.

## Example

A working example that typechecks against the installed piece. Keep its layout as a starting point and swap the sample data for the project's real data. Outer wrappers like `size-full` or a dark background come from the demo stage: give the parent a real size, or drop them.

```tsx
'use client'

import { Rewrite } from '@/components/detent/components/rewrite/Rewrite'

const policy =
  'If an order arrives damaged, customers can ask for a refund within 30 days. In most cases we will be able to process the refund once the item has been returned to our warehouse and checked by the team, which usually takes about two weeks.'

export function PolicyEditor() {
  // Called with the words someone selected and how they asked them to read. Call your model here.
  const rewrite = async (selected: string, ask: string) => {
    const res = await fetch('/api/rewrite', { method: 'POST', body: JSON.stringify({ selected, ask }) })
    return (await res.json()).text as string
  }
  return <Rewrite text={policy} rewrite={rewrite} actions={['Shorter', 'Friendlier']} assistant="Assistant" onChange={(text) => console.log(text)} />
}
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `text` (required) | `string` |  | The paragraph to edit. |
| `rewrite` (required) | `(selected: string, ask: string) => Promise<string>` |  | Writes the new version of the selected words, from a quick ask or your own words. Resolve with the replacement. |
| `actions` | `string[]` | `['Shorter', 'Friendlier']` | The quick asks the bar offers beside the field. |
| `assistant` | `string` | `'Detent'` | What the assistant is called while it works. |
| `onChange` | `(text: string) => void` |  | Called with the whole paragraph after a change is accepted. |
| `ref` | `Ref<RewriteHandle>` |  |  |

## Keyboard shortcuts

| Keys | Action |
| --- | --- |
| Enter | Send your ask |
| Tab | Accept the suggestion |
| Esc | Stop, or undo it |

## Motion and accessibility

- Wrap your root layout once in `<MotionConfig reducedMotion="user">` from motion/react; every Detent piece then respects reduced motion.
- Style it through the Detent theme tokens and `className`, not by editing internals first.

Every Detent piece, with when to use each: https://detentui.com/llms.txt · Agent rules to paste into AGENTS.md: https://detentui.com/agents.md

## Related
- [AI Agent UI Components for React](https://detentui.com/ai-agent-ui)
- [AI Chat UI Components for React](https://detentui.com/ai-chat-ui-components)
- [AI Coding Agent UI Components for React](https://detentui.com/ai-coding-agent-ui)
- [AI Customer Support UI Components for React](https://detentui.com/ai-customer-support-ui)
- [All components](https://detentui.com/components)
- [Pro](https://detentui.com/pro)
