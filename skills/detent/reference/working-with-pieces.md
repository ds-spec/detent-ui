# Working with Detent pieces

The rules that save the most rework. Each one comes from a mistake agents make again and again.

## Read the API file first

Every piece has an API file next to pieces.md (`components/<id>.md`, `blocks/<id>.md`), the same as `https://detentui.com/components/<id>.md`. Follow its **For agents** steps, its **Placement** for size and position, its **Example** as the starting point and its **Props** for the real API.

- When the Props table doesn't list the fields of a data object (a metric's `reason` and `drivers`, say), take the shape from the Example and confirm it in the installed source's types.
- Leave out demo-only handlers from the Example, like `onStart={(i) => console.log(i)}`.

## Install

- Free: `npx shadcn@latest add https://detentui.com/r/<id> --yes`
- Pro: `npx shadcn@latest add @detent-pro/<id> --yes --overwrite` (needs Pro connected; `--overwrite` lets the Pro theme replace the free `detent.css`, which is intended)

## Client components

Every Detent piece is a client component, and a server page can pass it plain data only. Formatters (`format`), `onChange` and render props are functions, so they live in a small client wrapper. Put a formatter the server page also needs in a plain module (no `"use client"`) and import it from both:

```tsx
// lib/format.ts (plain module, usable on server and client)
export const euros = (n: number) =>
  new Intl.NumberFormat("en-IE", { style: "currency", currency: "EUR", maximumFractionDigits: 0 }).format(n)

// app/dashboard/MrrChart.tsx
"use client"
import { BaselineChart, type Reading } from "@/components/detent/components/baseline/BaselineChart"
import { euros } from "@/lib/format"
export function MrrChart({ data }: { data: Reading[] }) {
  return <BaselineChart data={data} label="Monthly recurring revenue" format={euros} />
}

// app/dashboard/page.tsx (server): load rows, map to { label, value }, render <MrrChart data={data} />
```

On some pieces `format` sits inside each data object instead of on the piece (`metric`'s `metrics` array). Then pass plain numbers from the server and build the whole data array inside the client wrapper.

## Size

- **Give it a width.** Pieces fill their parent's width and have none of their own, so in a flex or shrink-to-fit parent they collapse to a sliver. A fresh create-next-app `<body>` is `flex flex-col`, so a centred `mx-auto max-w-*` wrapper there needs `w-full`, and so does the card around the piece.
- Some pieces take a fixed `width` prop (`metric` defaults to 640); pass `width="100%"` when the piece should fill its column.
- **Blocks fill their parent's height.** Give the parent a definite height (`h-dvh`, or the space under the app header) so the block doesn't collapse.
- Leave 24 to 32px between pieces, and use the project's own containers around them.

## Content

- **Short labels.** Labels on chart readings appear on the axis and inside the headline sentence ("Since Sep 6, up..."), so keep them short: `Sep 6`, `May`.
- **Blocks: turn the demo off.** Most blocks (and `agent-canvas`) default to `autoplay`, a scripted demo that types, clicks and, in `agent-chat`, sends a real message and presses approve. Always pass `autoplay={false}` in a real app.
- **Blocks: pass every content prop.** Left out, a block falls back to its demo content (made-up customers, tools and copy). Pass your own, or `PLACEHOLDER:` values, for every content prop the page lists.
- **Missing data.** Missing text (a reason, an FAQ answer): a visible `PLACEHOLDER:` string. Missing numbers (drivers, amounts): leave that list empty rather than make numbers up, and tell the user what data would fill it.
- **Actions the piece shows** (an "Ask the team" button, a contact card): wire their callbacks to something real, or turn them off where a prop allows. If one can't be turned off, tell the user it does nothing yet.

## Blocks that run a model

`agent-chat` runs on the AI SDK's `useChat` and needs a chat route (`/api/chat` by default). Check that it exists, or create it:

- `streamText` with the project's provider, the model key read from an env var (left empty for the user to fill, never a made-up key), `convertToModelMessages(messages, { tools })`, and `toUIMessageStreamResponse({ sendReasoning: true, sendSources: true })` so thinking and citations show.
- Mark risky tools on the server with `needsApproval: true`. The block's `tools` prop keys must match the route's tool names; take the per-tool fields (`risk`, `confirm` and the rest) from the installed source's types.

## Style

- **Don't rewrite internals.** Leave a piece's motion and internals alone. Style what you draw around it with the Detent tokens (`bg-surface`, `text-ink`, `text-ink-3`) and pass `className` where the piece takes one.
- **One hero per screen.** Halo bands, Slice text and an Announcement pill together make one hero. Thread hero, Glyph art and Agent canvas are each one on their own.
- **Reduced motion.** `<MotionConfig reducedMotion="user">` from `motion/react` wraps the root layout's children once. Add it only if it's missing. It and next-themes' `ThemeProvider` can go straight into a server `layout.tsx` (both ship as client components), `ThemeProvider` outside, `MotionConfig` inside.

## When nothing fits

- **The task matches an "avoid" column.** Build it plainly with the project's own components and the Detent tokens. A row of many small KPI tiles is one example: plain tiles, with at most one `metric` for the lead number if the user wants it.
- **Pro piece, no key.** Use a free piece only if it really does the same job: `chart` or `trend` for a single series over time, `prompt` plus `diff` for a thinner agent screen. Otherwise build a plain version (a table, simple bars) and say it's plain.

## Pro keys

- The key goes only in `.env.local` as `DETENT_PRO_KEY`; make sure `.gitignore` covers `.env*.local`.
- Never print it back, log it or commit it. It's only needed where `shadcn add` runs, never in app code. The shadcn CLI reads `.env.local` itself, so don't source or export it.
- Never invent a key. If the user has none, say which pieces need Pro and carry on with free ones.
