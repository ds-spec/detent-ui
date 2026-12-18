# Task to merge — Detent

> A task from plan to merged pull request, laid out like an issue your team already uses: the request, the activity as it happens, one approval, the checks and Merge.

Canonical: https://detentui.com/blocks/task-to-merge
Last updated: 2026-12-18

## About

A task from plan to merged pull request, laid out like an issue your team already uses: the request, the activity as it happens, one approval, the checks and Merge.

## Details

- It reads like an issue, not an agent log: where it lives and its state along the top, the request written like a ticket, and the properties down the side.
- The activity puts people and the agent side by side: each event is one quiet line with who did it, and the moments that say something arrive as cards.
- Files changed fills in a line at a time while the work goes on, and the checks tick off by name.
- Failure is told, not hidden: a card says what the first test run caught and how it was fixed.
- Deploying waits for a person. The card says exactly what will ship and where, with Enter to approve and Escape to deny.
- Merge only wakes up once every check is green, and a comment left while it works is read before the next stage.

## Keyboard shortcuts

| Keys | Action |
| --- | --- |
| Enter | Approve the deploy |
| Esc | Deny it |

## Placement

Its own route, filling the area below the app header (full width, at least the viewport height). Not inside a card or beside other content.

## Install (Pro required)

```bash
npx shadcn add @detent-pro/task-to-merge
```

## For agents

Prompt to give a coding agent: "Add Detent's Task to merge to this project. Fetch https://detentui.com/blocks/task-to-merge.md and follow its "For agents" steps. It's a Detent Pro piece: if the @detent-pro registry isn't set up here yet, do https://detentui.com/pro-setup.md first."

1. Check package.json: Detent needs React 19 and Tailwind CSS v4. If either is missing or older, stop and tell the user.
2. If the project root has no components.json, run `npx shadcn@latest init --defaults --yes` there.
3. This is a Pro piece. If components.json has no "@detent-pro" registry, or .env.local has no DETENT_PRO_KEY, follow https://detentui.com/pro-setup.md first. If the user has no Pro key, don't install it: tell them it needs Detent Pro and what it would add (this page's About), and only offer a free piece from https://detentui.com/agents.md if one genuinely does the same job.
4. Install it from the project root: `npx shadcn@latest add @detent-pro/task-to-merge`
5. Make sure the root layout (in Next.js, app/layout.tsx) wraps its children once in `<MotionConfig reducedMotion="user">` from motion/react. Add it only if it is not there.
6. Import `AgentRun` from `@/components/detent/blocks/agent/AgentRun` and render it where the user asked, sized and placed as the Placement section says. Use the props table on this page and pass the project's real data, not the demo values.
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
| `onDecide` | `(approved: boolean) => void` |  | Called when a person approves or denies the deploy. |
| `onMerge` | `() => void` |  | Called when a person merges the pull request. |
| `onSteer` | `(text: string) => void` |  | Called with each comment a person leaves while it works. |
| `accent` | `string` | `'#3a5bf6'` | The one accent colour. Selection, focus, links and the AI’s glow all derive from it. |
| `autoplay` | `boolean` | `false` | Plays the scripted demo the site shows: it types, clicks and, in a chat, sends and approves. Leave it off in a real app. It hands over for good the moment someone touches the block. |
| `className` | `string` |  | Added to the root. The block fills its container and lays itself out by its width. |

## Related
- [AI Agent UI Components for React](https://detentui.com/ai-agent-ui)
- [AI Coding Agent UI Components for React](https://detentui.com/ai-coding-agent-ui)
- [All blocks](https://detentui.com/blocks)
- [Pro](https://detentui.com/pro)
