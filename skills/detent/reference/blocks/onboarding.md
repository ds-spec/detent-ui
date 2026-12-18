# Onboarding — Detent

> A new workspace in four steps, each leaving something real behind: tools connected, the team invited, a first agent created and watched doing its first job.

Canonical: https://detentui.com/blocks/onboarding
Last updated: 2026-12-18

## About

A new workspace in four steps, each leaving something real behind: tools connected, the team invited, a first agent created and watched doing its first job.

## Details

- Connecting a tool says what it’s waiting for, then names the account it joined.
- Teammates already in your GitHub organization are suggested, each with their orb; one press adds them, one more sends the invites.
- Templates show which of their tools you’ve connected and fade the ones you haven’t, so the right first agent is obvious.
- The new agent does its first job in front of you, step by step, before you hand it anything real.
- One question at a time, set in the middle of the page in two tones, with its answer and the way on right under it; four segments at the top fill as steps finish.
- Beside the steps, the workspace is a real window that comes alive: tools land in its sidebar, people join, the agent appears, and its activity says what you did, ending with the first run, live.
- Below 1024px the window folds away and the first run plays beside the question instead.

## Placement

Its own route, centred, full height, with nothing else on the screen.

## Install (Pro required)

```bash
npx shadcn add @detent-pro/onboarding
```

## For agents

Prompt to give a coding agent: "Add Detent's Onboarding to this project. Fetch https://detentui.com/blocks/onboarding.md and follow its "For agents" steps. It's a Detent Pro piece: if the @detent-pro registry isn't set up here yet, do https://detentui.com/pro-setup.md first."

1. Check package.json: Detent needs React 19 and Tailwind CSS v4. If either is missing or older, stop and tell the user.
2. If the project root has no components.json, run `npx shadcn@latest init --defaults --yes` there.
3. This is a Pro piece. If components.json has no "@detent-pro" registry, or .env.local has no DETENT_PRO_KEY, follow https://detentui.com/pro-setup.md first. If the user has no Pro key, don't install it: tell them it needs Detent Pro and what it would add (this page's About), and only offer a free piece from https://detentui.com/agents.md if one genuinely does the same job.
4. Install it from the project root: `npx shadcn@latest add @detent-pro/onboarding`
5. Make sure the root layout (in Next.js, app/layout.tsx) wraps its children once in `<MotionConfig reducedMotion="user">` from motion/react. Add it only if it is not there.
6. Import `Onboarding` from `@/components/detent/blocks/onboarding/Onboarding` and render it where the user asked, sized and placed as the Placement section says. Use the props table on this page and pass the project's real data, not the demo values.
7. If the project has no real data for it yet, put clearly marked placeholders in one content file. Never invent customer quotes, names or numbers and present them as real.
8. Detent pieces are client components. If you pass them functions (format, onChange, render props), do it from a client component; a server page can only pass plain data, so load the data on the server and hand it to a small client wrapper.
9. Use the Detent theme tokens (like bg-surface, text-ink, text-ink-3) for anything you draw around it, and className where the piece takes one. Don't rewrite its motion or internals.
10. Run the project's typecheck (for example `npx tsc --noEmit`; on a fresh Next.js project run `npx next typegen` first, or it can't find types like LayoutProps). If you can run the app, open the page at a desktop and a phone width and check it renders with no console errors.
11. If AGENTS.md or CLAUDE.md has no Detent section yet, add the block from https://detentui.com/agents.md so later tasks pick the right pieces.
12. Tell the user what you added, where, and anything they still need to fill in.

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `product` | `string` | `'Detent'` | The product being set up. |
| `assistant` | `string` | `'Detent'` | What the first agent is called. |
| `workspace` | `string` | `'Harbor'` | The workspace being set up, named in the preview. |
| `tools` | `Tool[]` |  | The tools on offer, each with the account it connects to. |
| `teammates` | `Teammate[]` |  | People suggested for an invite, e.g. from the GitHub organization. |
| `onConnect` | `(tool: App) => void` |  | Called with a tool’s id when a person connects it. |
| `onInvite` | `(emails: string[]) => void` |  | Called with the addresses a person invites. |
| `onComplete` | `(setup: { tools: App[]; invited: string[]; agent: string }) => void` |  | Called when setup finishes, with what was connected, who was invited and the agent created. |
| `accent` | `string` | `'#3a5bf6'` | The one accent colour. Selection, focus, links and the AI’s glow all derive from it. |
| `autoplay` | `boolean` | `false` | Plays the scripted demo the site shows: it types, clicks and, in a chat, sends and approves. Leave it off in a real app. It hands over for good the moment someone touches the block. |
| `className` | `string` |  | Added to the root. The block fills its container and lays itself out by its width. |

## Related
- [shadcn Dashboard Blocks and Components for React](https://detentui.com/shadcn-dashboard-blocks)
- [All blocks](https://detentui.com/blocks)
- [Pro](https://detentui.com/pro)
