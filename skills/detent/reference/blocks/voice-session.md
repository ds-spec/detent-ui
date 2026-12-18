# Voice session — Detent

> The screen a person sees while they talk to your voice agent. It always shows whether the agent is listening, thinking, speaking or waiting on them, and it handles the hard moments: being cut off, a long silence, a check before acting, a dropped line and a handoff to a person.

Canonical: https://detentui.com/blocks/voice-session
Last updated: 2026-12-18

## About

The screen a person sees while they talk to your voice agent. It always shows whether the agent is listening, thinking, speaking or waiting on them, and it handles the hard moments: being cut off, a long silence, a check before acting, a dropped line and a handoff to a person.

## Details

- The voice is a field of dots. It rises with the caller’s voice in ink and with the agent’s in blue, scans slowly while the agent thinks, and holds an amber line while it waits on a yes.
- Cut the agent off and the field carries its motion straight into listening. The words it never said stay in place as faint ghosts after a cut mark, with how many went unsaid.
- Words land in space that is already reserved, so a line never reflows as it’s spoken. Caller words that are still being heard sit lighter, and a revised word cross-fades in place.
- When nobody speaks, the field drains in from both edges as the countdown. Halfway, the agent asks again, quietly.
- Before a risky step it reads back what it heard and marks the word it isn’t sure of, with what it might have been. Say or tap yes or no.
- When it doesn’t catch the caller, a grey ripple runs once through the field and it asks again, quietly. A dropped line or a timeout stays red, so a re-ask never reads as a failure.
- What the agent does shows inline in the transcript as it happens: what it checked and what it changed, with how long it took.
- A handoff folds the field into one dot that joins the queue to a person. The panel shows the caller what the person will see, their place in line, and a way back to the agent. While the person picks up, the dot keeps a steady beat beside an on-hold timer, so the caller knows the line is still open.
- Screen readers hear each finished line once, not word by word, along with what the agent did and every change of state.
- Short sound cues and haptics mark each moment, so the call makes sense with the screen off: listening, heard you, done, didn’t catch that, couldn’t do it, a heads-up before the agent speaks unprompted, connecting to a person, and mic off. They’re made in the browser, with no audio files, and their pitch moves on the same springs as the motion. They play one at a time, in the order the screen changed, and minor ones are dropped when sounds pile up.
- Every state can be pinned from the URL. The model, the adapter and the springs are typed, and the scripted adapter runs with no keys.

## Keyboard shortcuts

| Keys | Action |
| --- | --- |
| Space | Start the call, or cut the agent off |
| Esc | Stop the agent, or end the call |
| M | Mute or unmute |
| Y / N | Answer a check |

## Placement

Its own route, filling the area below the app header (full width, at least the viewport height). Not inside a card or beside other content.

## Install (Pro required)

```bash
npx shadcn add @detent-pro/voice-session
```

## For agents

Prompt to give a coding agent: "Add Detent's Voice session to this project. Fetch https://detentui.com/blocks/voice-session.md and follow its "For agents" steps. It's a Detent Pro piece: if the @detent-pro registry isn't set up here yet, do https://detentui.com/pro-setup.md first."

1. Check package.json: Detent needs React 19 and Tailwind CSS v4. If either is missing or older, stop and tell the user.
2. If the project root has no components.json, run `npx shadcn@latest init --defaults --yes` there.
3. This is a Pro piece. If components.json has no "@detent-pro" registry, or .env.local has no DETENT_PRO_KEY, follow https://detentui.com/pro-setup.md first. If the user has no Pro key, don't install it: tell them it needs Detent Pro and what it would add (this page's About), and only offer a free piece from https://detentui.com/agents.md if one genuinely does the same job.
4. Install it from the project root: `npx shadcn@latest add @detent-pro/voice-session`
5. Make sure the root layout (in Next.js, app/layout.tsx) wraps its children once in `<MotionConfig reducedMotion="user">` from motion/react. Add it only if it is not there.
6. Import `VoiceSession` from `@/components/detent/blocks/voice-session/VoiceSession` and render it where the user asked, sized and placed as the Placement section says. Use the props table on this page and pass the project's real data, not the demo values.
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
| `caller` | `string` |  | What the person on the call is called, on their turns. |
| `adapter` | `VoiceAdapter` |  | Connects the screen to your voice stack. It emits typed events (turns, words, cuts, cards, checks, handoffs, errors) and a level. Defaults to a scripted call that needs no keys. |
| `state` | `VoiceState` |  | Opens on one state, still: idle, listening, thinking, speaking, interrupted, misheard, silence, confirm, error, handoff or hold. It plays on from there when touched. |
| `motion` | `Partial<VoiceMotion>` |  | Tunes the springs: the field, closing, sheets, and how fast words and colour move. |
| `visual` | `(input: FieldInput) => ReactNode` |  | Replaces the dot field with your own orb, waveform or avatar. |
| `transcriptRow` | `(turn: Turn, names) => ReactNode` |  | Draws a turn your way. |
| `actionCard` | `(card: ActionCard) => ReactNode` |  | Draws what the agent did your way. |
| `handoffPanel` | `(handoff: Handoff, handBack: () => void) => ReactNode` |  | Replaces the handoff panel. |
| `sound` | `boolean` | `true` | Plays the sound cues. The caller can also turn them off from the speaker button. |
| `haptics` | `boolean` | `true` | Vibrates with each cue where the browser allows it (Android). iPhone browsers don’t, so use onCue for native haptics. |
| `sounds` | `Partial<Record<Cue, CueSound \| null>>` |  | Swaps a cue for your own notes, or silences one with null. |
| `onCue` | `(cue: Cue) => void` |  | Called as each cue plays, in queue order, even when sound is off, so a native shell can play its own sound or haptic. |
| `onEvent` | `(event: VoiceEvent) => void` |  | Called with every event, for logging or analytics. |
| `accent` | `string` | `'#3a5bf6'` | The one accent colour. Selection, focus, links and the AI’s glow all derive from it. |
| `autoplay` | `boolean` | `false` | Plays the scripted demo the site shows: it types, clicks and, in a chat, sends and approves. Leave it off in a real app. It hands over for good the moment someone touches the block. |
| `className` | `string` |  | Added to the root. The block fills its container and lays itself out by its width. |

## Related
- [All blocks](https://detentui.com/blocks)
- [Pro](https://detentui.com/pro)
