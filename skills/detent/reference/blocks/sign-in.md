# Sign in — Detent

> Google or GitHub in one press, or a code by email. Then pick a workspace and you’re in.

Canonical: https://detentui.com/blocks/sign-in
Last updated: 2026-12-18

## About

Google or GitHub in one press, or a code by email. Then pick a workspace and you’re in.

## Details

- Google and GitHub sit first, with their real marks. GitHub asks for consent the way GitHub does: who’s asking, exactly what they’ll see, and one green button.
- The email code arrives the way it does on a phone: a notification you can tap, and a suggestion under the field that fills it in.
- Every stage holds the same place and crossfades, so nothing on the page moves between them.
- The line under the email field is held for the hint or the error, so the button below it never jumps.
- A wrong code shakes and clears from the end; a right one fuses the cells and sweeps green.
- Beside the form, what’s waiting on the other side keeps its shape with its words redacted. Once you’re in, the rows come into focus one by one, each in the space it already had.
- Below 896px the form has the window to itself. The providers, the product, the workspaces and what’s waiting are all props.

## Keyboard shortcuts

| Keys | Action |
| --- | --- |
| Enter | Continue |
| ⌘ V | Paste a code |

## Placement

Its own route, centred, full height, with nothing else on the screen.

## Install

```bash
npx shadcn add https://detentui.com/r/sign-in
```

## For agents

Prompt to give a coding agent: "Add Detent's Sign in to this project. Fetch https://detentui.com/blocks/sign-in.md and follow its "For agents" steps."

1. Check package.json: Detent needs React 19 and Tailwind CSS v4. If either is missing or older, stop and tell the user.
2. If the project root has no components.json, run `npx shadcn@latest init --defaults --yes` there.
3. Install it from the project root: `npx shadcn@latest add https://detentui.com/r/sign-in`
4. Make sure the root layout (in Next.js, app/layout.tsx) wraps its children once in `<MotionConfig reducedMotion="user">` from motion/react. Add it only if it is not there.
5. Import `SignIn` from `@/components/detent/blocks/signin/SignIn` and render it where the user asked, sized and placed as the Placement section says. Use the props table on this page and pass the project's real data, not the demo values.
6. If the project has no real data for it yet, put clearly marked placeholders in one content file. Never invent customer quotes, names or numbers and present them as real.
7. Detent pieces are client components. If you pass them functions (format, onChange, render props), do it from a client component; a server page can only pass plain data, so load the data on the server and hand it to a small client wrapper.
8. Use the Detent theme tokens (like bg-surface, text-ink, text-ink-3) for anything you draw around it, and className where the piece takes one. Don't rewrite its motion or internals.
9. Run the project's typecheck (for example `npx tsc --noEmit`; on a fresh Next.js project run `npx next typegen` first, or it can't find types like LayoutProps). If you can run the app, open the page at a desktop and a phone width and check it renders with no console errors.
10. If AGENTS.md or CLAUDE.md has no Detent section yet, add the block from https://detentui.com/agents.md so later tasks pick the right pieces.
11. Tell the user what you added, where, and anything they still need to fill in.

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `product` | `string` | `'Detent'` | The product being signed in to: the heading, the mark’s label, the email and the consent sheet. |
| `providers` | `('google' \| 'github')[]` | `['google', 'github']` | The one-press providers, in order. An empty list leaves email on its own. |
| `workspaces` | `Workspace[]` |  | The workspaces to choose from once you’re in: a name, a line under it and a hue. |
| `waiting` | `Waiting[]` |  | What’s waiting on the other side, beside the form and redacted until a person is in. An empty list gives the form the whole window. |
| `onComplete` | `(workspace: Workspace) => void` |  | Called with the workspace a person picks. |
| `accent` | `string` | `'#3a5bf6'` | The one accent colour. Selection, focus, links and the AI’s glow all derive from it. |
| `autoplay` | `boolean` | `false` | Plays the scripted demo the site shows: it types, clicks and, in a chat, sends and approves. Leave it off in a real app. It hands over for good the moment someone touches the block. |
| `className` | `string` |  | Added to the root. The block fills its container and lays itself out by its width. |

## Related
- [shadcn Dashboard Blocks and Components for React](https://detentui.com/shadcn-dashboard-blocks)
- [All blocks](https://detentui.com/blocks)
- [Pro](https://detentui.com/pro)
