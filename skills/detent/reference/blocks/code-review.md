# Code review — Detent

> A pull request where the agent answers your comments with a change you can apply in one press.

Canonical: https://detentui.com/blocks/code-review
Last updated: 2026-12-18

## About

A pull request where the agent answers your comments with a change you can apply in one press.

## Details

- A comment sits on the line it’s about. The agent answers in the thread, a word at a time, with the reasoning first.
- Its suggested change is shown in full before you take it, and its space is held while it writes, so nothing jumps when it appears.
- Apply it and the line lands in the diff as a marked edit with one sweep of green; the lines below glide down to make room.
- The thread resolves to one line you can reopen, and the file counts as viewed.
- A new commit means every check runs again, one segment at a time, and the review turns from changes requested to approved.
- The files already viewed sit folded above the one being discussed, and the activity only ever grows at the bottom, in room held for it, so nothing on the page moves.
- Below 768px the file list folds away; below 1152px the summary moves under the diff.

## Placement

Its own route, filling the area below the app header (full width, at least the viewport height). Not inside a card or beside other content.

## Install (Pro required)

```bash
npx shadcn add @detent-pro/code-review
```

## For agents

Prompt to give a coding agent: "Add Detent's Code review to this project. Fetch https://detentui.com/blocks/code-review.md and follow its "For agents" steps. It's a Detent Pro piece: if the @detent-pro registry isn't set up here yet, do https://detentui.com/pro-setup.md first."

1. Check package.json: Detent needs React 19 and Tailwind CSS v4. If either is missing or older, stop and tell the user.
2. If the project root has no components.json, run `npx shadcn@latest init --defaults --yes` there.
3. This is a Pro piece. If components.json has no "@detent-pro" registry, or .env.local has no DETENT_PRO_KEY, follow https://detentui.com/pro-setup.md first. If the user has no Pro key, don't install it: tell them it needs Detent Pro and what it would add (this page's About), and only offer a free piece from https://detentui.com/agents.md if one genuinely does the same job.
4. Install it from the project root: `npx shadcn@latest add @detent-pro/code-review`
5. Make sure the root layout (in Next.js, app/layout.tsx) wraps its children once in `<MotionConfig reducedMotion="user">` from motion/react. Add it only if it is not there.
6. Import `CodeReview` from `@/components/detent/blocks/review/CodeReview` and render it where the user asked, sized and placed as the Placement section says. Use the props table on this page and pass the project's real data, not the demo values.
7. If the project has no real data for it yet, put clearly marked placeholders in one content file. Never invent customer quotes, names or numbers and present them as real.
8. Detent pieces are client components. If you pass them functions (format, onChange, render props), do it from a client component; a server page can only pass plain data, so load the data on the server and hand it to a small client wrapper.
9. Use the Detent theme tokens (like bg-surface, text-ink, text-ink-3) for anything you draw around it, and className where the piece takes one. Don't rewrite its motion or internals.
10. Run the project's typecheck (for example `npx tsc --noEmit`; on a fresh Next.js project run `npx next typegen` first, or it can't find types like LayoutProps). If you can run the app, open the page at a desktop and a phone width and check it renders with no console errors.
11. If AGENTS.md or CLAUDE.md has no Detent section yet, add the block from https://detentui.com/agents.md so later tasks pick the right pieces.
12. Tell the user what you added, where, and anything they still need to fill in.

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `assistant` | `string` | `'Detent'` | What the AI is called, everywhere the screen names it. |
| `onApply` | `() => void` |  | Called when a person applies the suggested change. |
| `onMerge` | `() => void` |  | Called when a person merges, once it’s approved and every check has passed. |
| `accent` | `string` | `'#3a5bf6'` | The one accent colour. Selection, focus, links and the AI’s glow all derive from it. |
| `autoplay` | `boolean` | `false` | Plays the scripted demo the site shows: it types, clicks and, in a chat, sends and approves. Leave it off in a real app. It hands over for good the moment someone touches the block. |
| `className` | `string` |  | Added to the root. The block fills its container and lays itself out by its width. |

## Related
- [AI Agent UI Components for React](https://detentui.com/ai-agent-ui)
- [AI Coding Agent UI Components for React](https://detentui.com/ai-coding-agent-ui)
- [All blocks](https://detentui.com/blocks)
- [Pro](https://detentui.com/pro)
