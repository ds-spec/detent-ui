# Voice mode — Detent

> A voice call that writes its own notes. As you talk, the page beside it fills in: notes as they’re said, to-dos with an owner and a date, and the ones the assistant does itself ticked off, with Undo.

Canonical: https://detentui.com/blocks/voice-mode
Last updated: 2026-12-18

## About

A voice call that writes its own notes. As you talk, the page beside it fills in: notes as they’re said, to-dos with an owner and a date, and the ones the assistant does itself ticked off, with Undo.

## Details

- The conversation reads down the left: the line being spoken large, filling in word by word, earlier turns quiet above it.
- The notes sit beside the call on one page. Each new line lands with a brief highlight, so you see what it just heard.
- To-dos get an owner and a due date. When the assistant does one itself, it ticks it, says what it did, and offers Undo.
- Every to-do is a real checkbox: tick it off yourself during the call or after.
- When the call ends, a short summary appears at the top of the page, and the call says how many notes and to-dos it left.
- Talk over it and it stops mid-sentence, marks the line as interrupted, and listens.
- The controls are one dock: mute and captions, a hairline, then End, a red pill that says what it does. Before and after the call it’s one Call pill in the same place.
- Below 896px the page folds away and the newest note shows as a chip above the dock.

## Keyboard shortcuts

| Keys | Action |
| --- | --- |
| M | Mute or unmute |
| Esc | End the call |

## Placement

Its own route, filling the area below the app header (full width, at least the viewport height). Not inside a card or beside other content.

## Install (Pro required)

```bash
npx shadcn add @detent-pro/voice-mode
```

## For agents

Prompt to give a coding agent: "Add Detent's Voice mode to this project. Fetch https://detentui.com/blocks/voice-mode.md and follow its "For agents" steps. It's a Detent Pro piece: if the @detent-pro registry isn't set up here yet, do https://detentui.com/pro-setup.md first."

1. Check package.json: Detent needs React 19 and Tailwind CSS v4. If either is missing or older, stop and tell the user.
2. If the project root has no components.json, run `npx shadcn@latest init --defaults --yes` there.
3. This is a Pro piece. If components.json has no "@detent-pro" registry, or .env.local has no DETENT_PRO_KEY, follow https://detentui.com/pro-setup.md first. If the user has no Pro key, don't install it: tell them it needs Detent Pro and what it would add (this page's About), and only offer a free piece from https://detentui.com/agents.md if one genuinely does the same job.
4. Install it from the project root: `npx shadcn@latest add @detent-pro/voice-mode`
5. Make sure the root layout (in Next.js, app/layout.tsx) wraps its children once in `<MotionConfig reducedMotion="user">` from motion/react. Add it only if it is not there.
6. Import `VoiceMode` from `@/components/detent/blocks/voice/VoiceMode` and render it where the user asked, sized and placed as the Placement section says. Use the props table on this page and pass the project's real data, not the demo values.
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
| `call` | `Turn[]` |  | The call to play: what each side says, where the person interrupts, the notes and to-dos each line adds, and what the assistant does. |
| `brief` | `Brief` |  | The page the notes go on: its title, when, and the summary shown when the call ends. |
| `onEnd` | `(summary: { seconds: number; actions: VoiceAction[]; tasks: Task[] }) => void` |  | Called when the call ends, with how long it ran, what the assistant did, and the to-dos it left. |
| `onUndo` | `(action: VoiceAction) => void` |  | Called with something the assistant did that a person undoes. |
| `accent` | `string` | `'#3a5bf6'` | The one accent colour. Selection, focus, links and the AI’s glow all derive from it. |
| `autoplay` | `boolean` | `false` | Plays the scripted demo the site shows: it types, clicks and, in a chat, sends and approves. Leave it off in a real app. It hands over for good the moment someone touches the block. |
| `className` | `string` |  | Added to the root. The block fills its container and lays itself out by its width. |

## Related
- [AI Agent UI Components for React](https://detentui.com/ai-agent-ui)
- [AI Chat UI Components for React](https://detentui.com/ai-chat-ui-components)
- [All blocks](https://detentui.com/blocks)
- [Pro](https://detentui.com/pro)
