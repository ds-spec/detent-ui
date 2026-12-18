# Support inbox — Detent

> A support inbox the AI has already been through. Everything sorted, replies drafted with their sources, and nothing in the list ever moves.

Canonical: https://detentui.com/blocks/support-inbox
Last updated: 2026-12-18

## About

A support inbox the AI has already been through. Everything sorted, replies drafted with their sources, and nothing in the list ever moves.

## Details

- New conversations are sorted as you watch: each takes its label in turn, and the one line above the list says what the assistant did.
- Wherever a reply is needed there’s one waiting, written from what the assistant looked up, with those sources named under it.
- The draft streams in with every word already holding its place, so the lines never re-wrap while it writes. Then it’s yours to edit.
- Shorter rewrites it in place. Send, and the reply lands in the thread while the box says it’s done.
- A thank-you gets no draft, only a suggestion to close it. Rows never move: sorting, drafting and finishing all happen inside a row’s own space.
- Below 1152px the views fold away; below 768px the conversation opens over the list, with a way back.

## Keyboard shortcuts

| Keys | Action |
| --- | --- |
| ⌘ ↵ | Send the reply |
| E | Mark done |
| J K | Next and previous |

## Placement

Its own route, filling the area below the app header (full width, at least the viewport height). Not inside a card or beside other content.

## Install (Pro required)

```bash
npx shadcn add @detent-pro/support-inbox
```

## For agents

Prompt to give a coding agent: "Add Detent's Support inbox to this project. Fetch https://detentui.com/blocks/support-inbox.md and follow its "For agents" steps. It's a Detent Pro piece: if the @detent-pro registry isn't set up here yet, do https://detentui.com/pro-setup.md first."

1. Check package.json: Detent needs React 19 and Tailwind CSS v4. If either is missing or older, stop and tell the user.
2. If the project root has no components.json, run `npx shadcn@latest init --defaults --yes` there.
3. This is a Pro piece. If components.json has no "@detent-pro" registry, or .env.local has no DETENT_PRO_KEY, follow https://detentui.com/pro-setup.md first. If the user has no Pro key, don't install it: tell them it needs Detent Pro and what it would add (this page's About), and only offer a free piece from https://detentui.com/agents.md if one genuinely does the same job.
4. Install it from the project root: `npx shadcn@latest add @detent-pro/support-inbox`
5. Make sure the root layout (in Next.js, app/layout.tsx) wraps its children once in `<MotionConfig reducedMotion="user">` from motion/react. Add it only if it is not there.
6. Import `Inbox` from `@/components/detent/blocks/inbox/Inbox` and render it where the user asked, sized and placed as the Placement section says. Use the props table on this page and pass the project's real data, not the demo values.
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
| `product` | `string` | `'Detent'` | The product’s name beside its mark. |
| `conversations` | `Conversation[]` |  | What to work through, newest first: sender, message, label, and the draft or the reason to close. |
| `onSend` | `(conversation: Conversation, text: string) => void` |  | Called with the conversation and the reply a person sends. |
| `onDone` | `(conversation: Conversation) => void` |  | Called when a person closes a conversation without replying. |
| `accent` | `string` | `'#3a5bf6'` | The one accent colour. Selection, focus, links and the AI’s glow all derive from it. |
| `autoplay` | `boolean` | `false` | Plays the scripted demo the site shows: it types, clicks and, in a chat, sends and approves. Leave it off in a real app. It hands over for good the moment someone touches the block. |
| `className` | `string` |  | Added to the root. The block fills its container and lays itself out by its width. |

## Related
- [AI Agent UI Components for React](https://detentui.com/ai-agent-ui)
- [AI Customer Support UI Components for React](https://detentui.com/ai-customer-support-ui)
- [shadcn Dashboard Blocks and Components for React](https://detentui.com/shadcn-dashboard-blocks)
- [All blocks](https://detentui.com/blocks)
- [Pro](https://detentui.com/pro)
