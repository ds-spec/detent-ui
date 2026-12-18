# Upload — Detent

> Files hovering tip the folder open; dropped files fall in as sheets.

Canonical: https://detentui.com/components/upload
Last updated: 2026-12-18

## About

Files hovering tip the folder open; dropped files fall in as sheets.

## When to use

- Use it for: Dropping files into an app, with the drop target reacting as files hover.
- Don't use it for: A single avatar picker or a paste-only input.

## Placement

Inside the form or step that needs the files, the form’s full width. Its list has a fixed height, so it never pushes the page.

## For agents

Prompt to give a coding agent: "Add Detent's Upload to this project. Fetch https://detentui.com/components/upload.md and follow its "For agents" steps."

1. Check package.json: Detent needs React 19 and Tailwind CSS v4. If either is missing or older, stop and tell the user.
2. If the project root has no components.json, run `npx shadcn@latest init --defaults --yes` there.
3. Install it from the project root: `npx shadcn@latest add https://detentui.com/r/upload`
4. Make sure the root layout (in Next.js, app/layout.tsx) wraps its children once in `<MotionConfig reducedMotion="user">` from motion/react. Add it only if it is not there.
5. Import `Upload` from `@/components/detent/components/upload/Upload` and render it where the user asked, sized and placed as the Placement section says. Start from the Example below, keep its layout, and swap in the project's real data.
6. If the project has no real data for it yet, put clearly marked placeholders in one content file. Never invent customer quotes, names or numbers and present them as real.
7. Detent pieces are client components. If you pass them functions (format, onChange, render props), do it from a client component; a server page can only pass plain data, so load the data on the server and hand it to a small client wrapper.
8. Use the Detent theme tokens (like bg-surface, text-ink, text-ink-3) for anything you draw around it, and className where the piece takes one. Don't rewrite its motion or internals.
9. Run the project's typecheck (for example `npx tsc --noEmit`; on a fresh Next.js project run `npx next typegen` first, or it can't find types like LayoutProps). If you can run the app, open the page at a desktop and a phone width and check it renders with no console errors.
10. If AGENTS.md or CLAUDE.md has no Detent section yet, add the block from https://detentui.com/agents.md so later tasks pick the right pieces.
11. Tell the user what you added, where, and anything they still need to fill in.

## Details

- Dragging files over the zone tips the folder open.
- Dropped files fall in as sheets with their previews.
- The list has a fixed height, so adding files never pushes the page.

## Install

Free, MIT licensed.

```bash
npx shadcn add https://detentui.com/r/upload
```

Needs React 19 and Tailwind CSS v4. The source lands in components/detent; import it from `@/components/detent/components/upload/Upload`.

## Looks like

![Upload](https://detentui.com/components/upload/opengraph-image)

This is the example below, rendered. The live, interactive version is at https://detentui.com/components/upload.

## Example

A working example that typechecks against the installed piece. Keep its layout as a starting point and swap the sample data for the project's real data. Outer wrappers like `size-full` or a dark background come from the demo stage: give the parent a real size, or drop them.

```tsx
'use client'

import { Upload } from '@/components/detent/components/upload/Upload'

export function Attachments() {
  // Start the real upload here, with your storage.
  const send = (files: File[]) => files.forEach((file) => console.log(file.name, file.size))
  return <Upload accept="PNG, JPG, PDF or MP4" onFiles={send} />
}
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `accept` | `string` | `'PNG, JPG, PDF or MP4'` | What it takes, in words, under the drop zone. |
| `onFiles` | `(files: File[]) => void` |  | Called with the files a person drops or picks. Start the real upload here. |
| `ref` | `Ref<UploadHandle>` |  |  |

## Motion and accessibility

- Wrap your root layout once in `<MotionConfig reducedMotion="user">` from motion/react; every Detent piece then respects reduced motion.
- Style it through the Detent theme tokens and `className`, not by editing internals first.

Every Detent piece, with when to use each: https://detentui.com/llms.txt · Agent rules to paste into AGENTS.md: https://detentui.com/agents.md

## Related
- [All components](https://detentui.com/components)
- [Pro](https://detentui.com/pro)
