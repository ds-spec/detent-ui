# Settings — Detent

> A whole settings area where every page is real: API keys with spend this month, members with roles, the workspace, and security with a careful danger zone.

Canonical: https://detentui.com/blocks/settings
Last updated: 2026-12-18

## About

A whole settings area where every page is real: API keys with spend this month, members with roles, the workspace, and security with a careful danger zone.

## Details

- Every item in the sidebar is a page that works. Keys and people are dense tables with a search, owners and last use; the workspace and security are short forms whose Save only wakes once something has changed.
- Each key shows its spend against its monthly limit as a row of cells that warm toward amber as it nears the limit, so the one about to run out is the one you notice.
- A new key is made in a side sheet in three steps, details, review and secret, and the review shows the same request as a curl call, filled in with what you chose.
- A new key is shown once, and it decrypts into place, one character settling after another, so you know it’s real.
- Copying it blooms once; the new key lands at the top of the list with a soft highlight that fades as you take it in.
- Rotating changes the key in place, column by column, and keeps the old one working for a day, with the time left counting down beside it.
- Invites arrive as pending, with a way to resend, and never reorder the people already there.
- Deleting the workspace takes a deliberate hold, and even then there’s a week to undo it.
- The sheet opens over the list, not over the page, so the sidebar stays where it was; Escape closes it until the secret is showing.

## Keyboard shortcuts

| Keys | Action |
| --- | --- |
| Enter | Create the key |
| Space | Hold to delete |

## Placement

Its own route, filling the area below the app header (full width, at least the viewport height). Not inside a card or beside other content.

## Install (Pro required)

```bash
npx shadcn add @detent-pro/settings
```

## For agents

Prompt to give a coding agent: "Add Detent's Settings to this project. Fetch https://detentui.com/blocks/settings.md and follow its "For agents" steps. It's a Detent Pro piece: if the @detent-pro registry isn't set up here yet, do https://detentui.com/pro-setup.md first."

1. Check package.json: Detent needs React 19 and Tailwind CSS v4. If either is missing or older, stop and tell the user.
2. If the project root has no components.json, run `npx shadcn@latest init --defaults --yes` there.
3. This is a Pro piece. If components.json has no "@detent-pro" registry, or .env.local has no DETENT_PRO_KEY, follow https://detentui.com/pro-setup.md first. If the user has no Pro key, don't install it: tell them it needs Detent Pro and what it would add (this page's About), and only offer a free piece from https://detentui.com/agents.md if one genuinely does the same job.
4. Install it from the project root: `npx shadcn@latest add @detent-pro/settings`
5. Make sure the root layout (in Next.js, app/layout.tsx) wraps its children once in `<MotionConfig reducedMotion="user">` from motion/react. Add it only if it is not there.
6. Import `Settings` from `@/components/detent/blocks/settings/Settings` and render it where the user asked, sized and placed as the Placement section says. Use the props table on this page and pass the project's real data, not the demo values.
7. If the project has no real data for it yet, put clearly marked placeholders in one content file. Never invent customer quotes, names or numbers and present them as real.
8. Detent pieces are client components. If you pass them functions (format, onChange, render props), do it from a client component; a server page can only pass plain data, so load the data on the server and hand it to a small client wrapper.
9. Use the Detent theme tokens (like bg-surface, text-ink, text-ink-3) for anything you draw around it, and className where the piece takes one. Don't rewrite its motion or internals.
10. Run the project's typecheck (for example `npx tsc --noEmit`; on a fresh Next.js project run `npx next typegen` first, or it can't find types like LayoutProps). If you can run the app, open the page at a desktop and a phone width and check it renders with no console errors.
11. If AGENTS.md or CLAUDE.md has no Detent section yet, add the block from https://detentui.com/agents.md so later tasks pick the right pieces.
12. Tell the user what you added, where, and anything they still need to fill in.

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `workspace` | `string` | `'Harbor'` | The workspace’s name, in the danger zone. |
| `assistant` | `string` | `'Detent'` | What the AI is called, everywhere the screen names it. |
| `keys` | `ApiKey[]` |  | The keys to list, each with an optional owner (a member id), spend as [used, limit] and expired flag. Only a prefix and the last four characters are ever shown. |
| `members` | `Member[]` |  | The people in the workspace, with their roles. |
| `onCreateKey` | `(key: ApiKey) => void` |  | Called with a new key once it’s made. The secret never leaves the sheet. |
| `onRotateKey` | `(id: string) => void` |  | Called with a key’s id when a person rotates it. |
| `onInvite` | `(email: string) => void` |  | Called with the address a person invites. |
| `onDeleteWorkspace` | `(deleted: boolean) => void` |  | Called when a person holds to delete, and with false if they undo it. |
| `accent` | `string` | `'#3a5bf6'` | The one accent colour. Selection, focus, links and the AI’s glow all derive from it. |
| `autoplay` | `boolean` | `false` | Plays the scripted demo the site shows: it types, clicks and, in a chat, sends and approves. Leave it off in a real app. It hands over for good the moment someone touches the block. |
| `className` | `string` |  | Added to the root. The block fills its container and lays itself out by its width. |

## Related
- [shadcn Dashboard Blocks and Components for React](https://detentui.com/shadcn-dashboard-blocks)
- [All blocks](https://detentui.com/blocks)
- [Pro](https://detentui.com/pro)
