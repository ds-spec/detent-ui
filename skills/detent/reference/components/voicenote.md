# Voice note — Detent

> A voice reply with a waveform of dots that inks in as it plays, a speed that steps to 2×, and a transcript that follows the voice word by word.

Canonical: https://detentui.com/components/voicenote
Last updated: 2026-12-18

## About

A voice reply with a waveform of dots that inks in as it plays, a speed that steps to 2×, and a transcript that follows the voice word by word.

## When to use

- Use it for: Playing back a recorded voice reply with a transcript that follows the audio.
- Don't use it for: Live voice conversation or music playback.

## Placement

In a message list, as an assistant reply, 360 to 480 wide. Align it to the side replies sit on. Not as a page-level player.

## For agents

Prompt to give a coding agent: "Add Detent's Voice note to this project. Fetch https://detentui.com/components/voicenote.md and follow its "For agents" steps."

1. Check package.json: Detent needs React 19 and Tailwind CSS v4. If either is missing or older, stop and tell the user.
2. If the project root has no components.json, run `npx shadcn@latest init --defaults --yes` there.
3. Install it from the project root: `npx shadcn@latest add https://detentui.com/r/voicenote`
4. Make sure the root layout (in Next.js, app/layout.tsx) wraps its children once in `<MotionConfig reducedMotion="user">` from motion/react. Add it only if it is not there.
5. Import `VoiceNote` from `@/components/detent/components/voicenote/VoiceNote` and render it where the user asked, sized and placed as the Placement section says. Start from the Example below (required props: `words`, `duration`), keep its layout, and swap in the project's real data.
6. If the project has no real data for it yet, put clearly marked placeholders in one content file. Never invent customer quotes, names or numbers and present them as real.
7. Detent pieces are client components. If you pass them functions (format, onChange, render props), do it from a client component; a server page can only pass plain data, so load the data on the server and hand it to a small client wrapper.
8. Use the Detent theme tokens (like bg-surface, text-ink, text-ink-3) for anything you draw around it, and className where the piece takes one. Don't rewrite its motion or internals.
9. Run the project's typecheck (for example `npx tsc --noEmit`; on a fresh Next.js project run `npx next typegen` first, or it can't find types like LayoutProps). If you can run the app, open the page at a desktop and a phone width and check it renders with no console errors.
10. If AGENTS.md or CLAUDE.md has no Detent section yet, add the block from https://detentui.com/agents.md so later tasks pick the right pieces.
11. Tell the user what you added, where, and anything they still need to fill in.

## Details

- The waveform is a field of dots: louder moments reach further from the middle, the pauses between phrases fall to a murmur, and what’s been played is inked.
- Drag across it to scrub; the time rolls rather than jumps, and the speed steps 1×, 1.5×, 2× with each press.
- The transcript follows the voice: what’s been said reads in ink, what’s coming in grey, so skipping back greys it again from there.
- Pass the audio and it plays for real; without it the note runs on a clock, with the waveform worked out from the words’ timing.

## Install

Free, MIT licensed.

```bash
npx shadcn add https://detentui.com/r/voicenote
```

Needs React 19 and Tailwind CSS v4. The source lands in components/detent; import it from `@/components/detent/components/voicenote/VoiceNote`.

## Looks like

![Voice note](https://detentui.com/components/voicenote/opengraph-image)

This is the example below, rendered. The live, interactive version is at https://detentui.com/components/voicenote.

## Example

A working example that typechecks against the installed piece. Keep its layout as a starting point and swap the sample data for the project's real data. Outer wrappers like `size-full` or a dark background come from the demo stage: give the parent a real size, or drop them.

```tsx
'use client'

import { VoiceNote } from '@/components/detent/components/voicenote/VoiceNote'
import type { SpokenWord } from '@/components/detent/components/voicenote/VoiceNote'

// Each word with the second it is said, from your speech-to-text.
const words: SpokenWord[] = [
  { word: 'Your', at: 0.25 },
  { word: 'refund', at: 0.6 },
  { word: 'went', at: 1.05 },
  { word: 'out', at: 1.35 },
  { word: 'this', at: 1.65 },
  { word: 'morning.', at: 1.95 },
]

export function ReplyNote({ audioUrl }: { audioUrl: string }) {
  return <VoiceNote src={audioUrl} words={words} duration={3} />
}
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `words` (required) | `SpokenWord[]` |  | The transcript, word by word, with when each is said. |
| `duration` (required) | `number` |  | How long the note is, in seconds. |
| `src` | `string` |  | The audio itself. Leave it out to play on a clock. |
| `peaks` | `number[]` |  | Loudness, 0 to 1, across the note. Worked out from the words' timing when left out. |
| `defaultTranscript` | `boolean` | `true` | Whether the transcript starts open. |
| `ref` | `Ref<VoiceNoteHandle>` |  |  |

## Keyboard shortcuts

| Keys | Action |
| --- | --- |
| ← → | Skip two seconds |

## Motion and accessibility

- Wrap your root layout once in `<MotionConfig reducedMotion="user">` from motion/react; every Detent piece then respects reduced motion.
- Style it through the Detent theme tokens and `className`, not by editing internals first.

Every Detent piece, with when to use each: https://detentui.com/llms.txt · Agent rules to paste into AGENTS.md: https://detentui.com/agents.md

## Related
- [AI Agent UI Components for React](https://detentui.com/ai-agent-ui)
- [AI Chat UI Components for React](https://detentui.com/ai-chat-ui-components)
- [All components](https://detentui.com/components)
- [Pro](https://detentui.com/pro)
