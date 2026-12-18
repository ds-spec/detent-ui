# Data table — Detent

> A table you can ask. Say what you’re after in plain words and it becomes filters you can see and take apart, with views, sorting, paging, bulk actions and a summary of any row.

Canonical: https://detentui.com/blocks/data-table
Last updated: 2026-12-18

## About

A table you can ask. Say what you’re after in plain words and it becomes filters you can see and take apart, with views, sorting, paging, bulk actions and a summary of any row.

## Details

- Type “refunds over $50 this week that need approval” and it reads the sentence into chips: topic, amount, when, status. It knows names and unhappy customers too, and anything it doesn’t recognise becomes a text match, so nothing typed is ignored.
- Every chip comes off on its own. Chips sit in a fixed row, so adding them never moves the table.
- Rows sit at their index and glide to new places when you sort, filter or page. The body is always a page tall, so the footer never jumps.
- Select rows and a bar rises with what you can do. Approved rows stay a beat with a sweep of green, so you see what happened before the filter takes them.
- Open a row and the assistant’s summary of it writes itself in, with the action it’s waiting on.
- Views carry their counts. Up and down move between rows, Space selects, Enter opens. Narrow, it keeps the columns that matter and tucks the subject under the name.

## Keyboard shortcuts

| Keys | Action |
| --- | --- |
| ↵ | Turn the sentence into filters |
| ↑ ↓ | Move between rows |
| Space | Select a row |
| Esc | Close the summary |

## Placement

Its own route, filling the area below the app header (full width, at least the viewport height). Not inside a card or beside other content.

## Install (Pro required)

```bash
npx shadcn add @detent-pro/data-table
```

## For agents

Prompt to give a coding agent: "Add Detent's Data table to this project. Fetch https://detentui.com/blocks/data-table.md and follow its "For agents" steps. It's a Detent Pro piece: if the @detent-pro registry isn't set up here yet, do https://detentui.com/pro-setup.md first."

1. Check package.json: Detent needs React 19 and Tailwind CSS v4. If either is missing or older, stop and tell the user.
2. If the project root has no components.json, run `npx shadcn@latest init --defaults --yes` there.
3. This is a Pro piece. If components.json has no "@detent-pro" registry, or .env.local has no DETENT_PRO_KEY, follow https://detentui.com/pro-setup.md first. If the user has no Pro key, don't install it: tell them it needs Detent Pro and what it would add (this page's About), and only offer a free piece from https://detentui.com/agents.md if one genuinely does the same job.
4. Install it from the project root: `npx shadcn@latest add @detent-pro/data-table`
5. Make sure the root layout (in Next.js, app/layout.tsx) wraps its children once in `<MotionConfig reducedMotion="user">` from motion/react. Add it only if it is not there.
6. Import `ConversationTable` from `@/components/detent/blocks/table/ConversationTable` and render it where the user asked, sized and placed as the Placement section says. Use the props table on this page and pass the project's real data, not the demo values.
7. If the project has no real data for it yet, put clearly marked placeholders in one content file. Never invent customer quotes, names or numbers and present them as real.
8. Detent pieces are client components. If you pass them functions (format, onChange, render props), do it from a client component; a server page can only pass plain data, so load the data on the server and hand it to a small client wrapper.
9. Use the Detent theme tokens (like bg-surface, text-ink, text-ink-3) for anything you draw around it, and className where the piece takes one. Don't rewrite its motion or internals.
10. Run the project's typecheck (for example `npx tsc --noEmit`; on a fresh Next.js project run `npx next typegen` first, or it can't find types like LayoutProps). If you can run the app, open the page at a desktop and a phone width and check it renders with no console errors.
11. If AGENTS.md or CLAUDE.md has no Detent section yet, add the block from https://detentui.com/agents.md so later tasks pick the right pieces.
12. Tell the user what you added, where, and anything they still need to fill in.

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `product` | `string` | `'Detent'` | The product’s name, in the ask bar and the summaries. |
| `conversations` | `Conversation[]` |  | The rows: who, subject, topic, status, amount, minutes since the last message, rating and a summary. |
| `pageSize` | `number` | `8` | Rows on a page. The body is always this many rows tall. |
| `onOpen` | `(id: string) => void` |  | Called with a conversation a person opens. |
| `onAction` | `(action: 'approve' \| 'resolve' \| 'assign', ids: string[]) => void` |  | Called when a person runs an action on rows. The script doesn’t call it. |
| `sidebar` | `boolean` | `false` | Draw a sidebar for the rest of your app. Turn it on together with onNavigate, so every item goes somewhere. |
| `onNavigate` | `(page: SidebarPage) => void` |  | Called with a sidebar page a person presses. Without it the sidebar is a picture. |
| `accent` | `string` | `'#3a5bf6'` | The one accent colour. Selection, focus, links and the AI’s glow all derive from it. |
| `autoplay` | `boolean` | `false` | Plays the scripted demo the site shows: it types, clicks and, in a chat, sends and approves. Leave it off in a real app. It hands over for good the moment someone touches the block. |
| `className` | `string` |  | Added to the root. The block fills its container and lays itself out by its width. |

## Related
- [Interactive React Chart Components for shadcn](https://detentui.com/react-chart-components)
- [shadcn Dashboard Blocks and Components for React](https://detentui.com/shadcn-dashboard-blocks)
- [All blocks](https://detentui.com/blocks)
- [Pro](https://detentui.com/pro)
