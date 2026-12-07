---
status: built as src/app/guides/react-diff-viewer/page.tsx and listed in GUIDES (Dec 7); not committed or deployed
slug: /guides/react-diff-viewer
title: "React Diff Viewer: 7 Libraries Compared for React 19 (2026)"
h1: "React Diff Viewer: 7 Libraries Compared for React 19"
description: "react-diff-viewer is unmaintained. Seven React diff viewers compared: input format, React 19 support, licence, and which to use for AI code review."
date: Dec 7, 2026
iso: 2026-12-07
topic: Comparisons
minutes: 8
facts_checked: 2026-12-07 (npm registry, npm downloads API, GitHub API, each package's README and type definitions)
---

# React Diff Viewer: 7 Libraries Compared for React 19

**Short answer.** The original `react-diff-viewer` was last published in May 2020 and only lists React 15 and 16 as peers, so it fails a plain `npm install` on React 18 or 19. Use the fork, `react-diff-viewer-continued`, if you compare two strings. Use `@git-diff-view/react` or `react-diff-view` if you already have a git patch. Use `@pierre/diffs` for large, multi-file diffs with editor-quality highlighting. Use Monaco or CodeMirror when people need to edit inside the diff. If an AI agent wrote the change and a person has to accept or reject it hunk by hunk, see [the last section](#ai-review).

All numbers below were read on December 7, 2026 from the npm registry and the npm downloads API (week of Nov 30 to Dec 6). Download counts include installs pulled in by other packages, so treat them as a rough signal of use.

## Which one to use

| You have | You need | Use |
|---|---|---|
| Two strings (old and new text, code, JSON, YAML) | A read-only, GitHub-style diff | `react-diff-viewer-continued` |
| A unified diff from `git diff` or an API | Split and unified views of the patch | `@git-diff-view/react` or `react-diff-view` |
| Many files, long files | Shiki highlighting, virtualization, workers | `@pierre/diffs` |
| Text people will keep editing | A diff inside a code editor | Monaco `DiffEditor` or CodeMirror merge |
| A change an AI agent proposed | Accept or reject each hunk, then apply | Pierre's `diffAcceptRejectHunk`, CodeMirror's merge controls, or Detent's Diff review |

## The seven, side by side

| Library | Input | React 19 in peer range | Latest version (published) | Weekly downloads | Licence |
|---|---|---|---|---|---|
| [react-diff-viewer](https://github.com/praneshr/react-diff-viewer) | Two strings | No (React 15 or 16 only) | 3.1.1 (May 22, 2020) | 393,800 | MIT |
| [react-diff-viewer-continued](https://github.com/Aeolun/react-diff-viewer-continued) | Two strings or objects | Yes | 4.4.0 (Jul 14, 2026) | 1,557,278 | MIT |
| [react-diff-view](https://github.com/otakustay/react-diff-view) | Unified diff text | Yes (`>=16.14.0`) | 3.3.3 (Mar 30, 2026) | 482,030 | MIT |
| [@git-diff-view/react](https://github.com/MrWangJustToDo/git-diff-view) | Two files, or file + hunks | Yes | 0.1.8 (Oct 15, 2026) | 215,220 | MIT |
| [@pierre/diffs](https://diffs.com/docs) | Two files, or a patch | Yes (18.3.1 or 19) | 1.7.2 (Nov 26, 2026) | 6,699,737 | Apache-2.0 |
| [@monaco-editor/react](https://github.com/suren-atoyan/monaco-react) (`DiffEditor`) | Two strings | Yes | 4.7.0 (Feb 13, 2025) | 11,155,032* | MIT |
| [react-codemirror-merge](https://github.com/uiwjs/react-codemirror) | Two strings | Yes (`>=16.8.0`) | 4.25.14 (Dec 1, 2026) | 53,082 | MIT |

\*The Monaco count is for the whole editor package, most of which is not used for diffs.

A diff viewer for git output and a diff viewer for two strings are different tools. If your backend already returns a patch, pick one that parses patches, and you skip computing the diff in the browser. If you hold the old and new text, pick one that takes strings.

## react-diff-viewer: why it breaks on new React

`react-diff-viewer` still gets about 394,000 downloads a week, but its last release is 3.1.1 from May 22, 2020, and its `peerDependencies` allow only `react` and `react-dom` 15 or 16. On npm 7 and later, installing it into a React 18 or 19 app stops with a peer dependency error unless you pass `--legacy-peer-deps`. The repository is not archived, but nothing has been pushed to it since March 2024.

You don't need to rewrite anything to leave it. The fork keeps the same component and props:

```bash
npm uninstall react-diff-viewer
npm install react-diff-viewer-continued
```

```tsx
import ReactDiffViewer, { DiffMethod } from 'react-diff-viewer-continued'

export function ConfigDiff({ before, after }: { before: string; after: string }) {
  return <ReactDiffViewer oldValue={before} newValue={after} splitView compareMethod={DiffMethod.WORDS} />
}
```

## react-diff-viewer-continued

The maintained fork of the original, by Aeolun. Version 4.4.0 lists React 15 through 19 as peers.

- **Input:** `oldValue` and `newValue` as strings, or objects when you use `DiffMethod.JSON`.
- **What it adds over the original:** `DiffMethod.JSON` and `DiffMethod.YAML`, which compare structure instead of raw text and, per the README, are much faster on large files; diffing in a Web Worker (turn it off with `disableWorker`); virtualized rows through `infiniteLoading`; a `summary` bar with the change count.
- **Styling:** Emotion, with style variables for light and dark themes. If your app is all Tailwind, this adds a CSS-in-JS runtime you may not want.
- **Highlighting:** none built in. You pass a `renderContent` function and highlight each line yourself (Prism, Shiki, anything).

This is also the answer to the old Reddit question of how to diff two JSON objects like diffchecker does: pass both objects with `compareMethod={DiffMethod.JSON}`.

## react-diff-view

A small core for rendering **git unified diffs**. You pass the output of `git diff` through its `parseDiff`, then render each file with `Diff` and `Hunk`.

- Split and unified views, widgets between lines (for code comments), decorations around hunks, and a token system for highlighting and inline word diffs, with Web Worker support.
- The README recommends generating diffs with `git diff -U1` for the best display.
- Its author's own test of a 2.2 MB diff (375 files) took about 26 seconds to render without lazy rendering, so plan for collapsing or lazy loading on very large reviews.

Pick it when you build a code review screen on top of real git data and want to own the look.

## @git-diff-view/react

A GitHub-style diff view with split and unified modes, syntax highlighting, light and dark themes, SSR and React Server Components support, and Web Workers. It takes either both files' contents or a file plus its hunks, so it works from a patch as well as from two strings.

```tsx
import { DiffView, DiffModeEnum } from '@git-diff-view/react'
import '@git-diff-view/react/styles/diff-view-pure.css'

<DiffView
  data={{ oldFile: { fileName: 'a.ts', content: before }, newFile: { fileName: 'a.ts', content: after }, hunks: [] }}
  diffViewMode={DiffModeEnum.Split}
  diffViewHighlight
/>
```

One thing to know in a Tailwind or shadcn project: the default stylesheet is built with Tailwind, and the README offers `diff-view-pure.css` to avoid conflicts. Use the pure one. Lines can carry widgets (`renderWidgetLine`) for comments.

## @pierre/diffs

The newest of the group (first published December 2025) and the most complete. It renders diffs and plain code with Shiki themes, virtualizes long files, can move highlighting into a worker pool, has an SSR entry, an edit mode, and a merge-conflict view. React components include `FileDiff`, `MultiFileDiff` and `PatchDiff`, and lines can carry annotations you render yourself.

It is also the only library here with a helper for reviewing changes: `diffAcceptRejectHunk(fileDiff, hunkIndex, 'accept' | 'reject')` returns a new diff where that hunk has become plain context, and it can target a single change inside a hunk. You still draw the buttons, usually as line annotations.

Its licence is Apache-2.0, not MIT, which is fine for commercial use but asks you to keep the licence and notices.

## Monaco DiffEditor and CodeMirror merge

When the diff is something people edit, use an editor.

- **Monaco** (`DiffEditor` from `@monaco-editor/react`) gives you VS Code's diff view: `original`, `modified` and `language` props, inline or side-by-side, and revert arrows in the margin (`renderMarginRevertIcon`, on by default in `monaco-editor` 0.58). By default the wrapper downloads Monaco from a CDN at runtime; to bundle it, pass the npm package to `loader.config({ monaco })`. It is the heaviest choice by far, and on a phone it behaves like a desktop editor.
- **CodeMirror** (`@codemirror/merge`, or `react-codemirror-merge` for a React wrapper) has a side-by-side `MergeView` and a `unifiedMergeView`. The unified view's `mergeControls` option draws accept and reject buttons on each changed chunk, and `acceptChunk` / `rejectChunk` let you do it from code.

## <a id="ai-review"></a>Reviewing a diff an AI agent wrote

Most diff viewers answer "what changed?". When a coding agent proposes a change, the screen also has to answer "do I take it?", one hunk at a time, and then apply only what was accepted. That needs three things a plain viewer doesn't give you:

1. A verdict per hunk (accepted, rejected, not looked at yet), with keyboard keys, because reviewers move fast.
2. A layout that doesn't jump while the agent is still streaming lines in.
3. A way to turn the verdicts back into the final file.

Your options, from most to least assembly:

- **CodeMirror's `unifiedMergeView`** with `mergeControls`: accept and reject per chunk inside an editor.
- **`@pierre/diffs`** with `diffAcceptRejectHunk` and annotations for the buttons.
- **[Detent's Diff review](/components/diff)** (free, MIT, installs with the shadcn CLI): a finished review panel. Lines stream in, each hunk gets Accept or Reject (`A` / `R`, `J` / `K` to move, `U` to undo), unified switches to split with `S`, and `onApply` hands you every hunk's verdict. It needs React 19 and Tailwind CSS v4.

```bash
npx shadcn@latest add https://detentui.com/r/diff
```

Detent's Diff review takes hunks, not raw text. If you have the old and new file, `structuredPatch` from [jsdiff](https://github.com/kpdecker/jsdiff) (the `diff` package) makes them, and `applyPatch` turns the accepted ones back into a file. We ran the `structuredPatch` and `applyPatch` steps against `diff` 9.0.0 with two hunks in every accept and reject combination, and typechecked the component with TypeScript's `strict` mode:

```tsx
'use client'

import { applyPatch, structuredPatch } from 'diff'
import { DiffReview } from '@/components/detent/components/diff/DiffReview'
import type { Hunk, Verdict } from '@/components/detent/components/diff/DiffReview'

export function ReviewAgentChange({ file, before, after, onSave }: { file: string; before: string; after: string; onSave: (text: string) => void }) {
  const patch = structuredPatch(file, file, before, after, '', '', { context: 3 })
  const id = (oldStart: number) => `${file}:${oldStart}`

  const hunks: Hunk[] = patch.hunks.map((h) => ({
    id: id(h.oldStart),
    scope: `Line ${h.newStart}`,
    o: h.oldStart,
    n: h.newStart,
    lines: h.lines
      .filter((l) => !l.startsWith('\\')) // drop "\ No newline at end of file"
      .map((l) => [l[0] === '+' ? 'add' : l[0] === '-' ? 'del' : 'ctx', l.slice(1)]),
  }))

  const apply = (verdicts: Record<string, Verdict>) => {
    const accepted = patch.hunks.filter((h) => verdicts[id(h.oldStart)] === 'accepted')
    const result = applyPatch(before, { ...patch, hunks: accepted })
    if (result !== false) onSave(result)
  }

  return <DiffReview title="Proposed change" file={file} hunks={hunks} onApply={apply} />
}
```

If the agent also opens a pull request and answers review comments with changes, you need a whole screen around the diff. Detent Pro's [Code review](/blocks/code-review) and [Task to merge](/blocks/task-to-merge) blocks cover it. For the step before the diff, where an agent has to ask before it acts at all, see [Human-in-the-loop approvals with the AI SDK](/guides/human-in-the-loop-approvals).

## Things that decide it quickly

- **Your input is a patch:** `react-diff-view`, `@git-diff-view/react` or `@pierre/diffs` (`PatchDiff`). Don't rebuild strings from a patch just to diff them again.
- **You can't load scripts from a CDN** (strict CSP, offline, Electron): configure Monaco's loader to use the npm package, or pick any of the others, which bundle normally.
- **Tailwind and shadcn theming:** avoid Emotion if you don't want a CSS-in-JS runtime; use the pure CSS build of `@git-diff-view/react`; Pierre themes through Shiki themes and CSS variables; Detent's piece uses your shadcn theme tokens.
- **Very large diffs:** pick something with virtualization (`@pierre/diffs`, `react-diff-viewer-continued` with `infiniteLoading`) and collapse unchanged lines.
- **Licence review at your company:** everything here is MIT except `@pierre/diffs` (Apache-2.0).

## Sources

- npm registry metadata and the npm downloads API, read Dec 7, 2026: [react-diff-viewer](https://www.npmjs.com/package/react-diff-viewer), [react-diff-viewer-continued](https://www.npmjs.com/package/react-diff-viewer-continued), [react-diff-view](https://www.npmjs.com/package/react-diff-view), [@git-diff-view/react](https://www.npmjs.com/package/@git-diff-view/react), [@pierre/diffs](https://www.npmjs.com/package/@pierre/diffs), [@monaco-editor/react](https://www.npmjs.com/package/@monaco-editor/react), [react-codemirror-merge](https://www.npmjs.com/package/react-codemirror-merge)
- READMEs: [react-diff-viewer-continued](https://github.com/Aeolun/react-diff-viewer-continued), [react-diff-view](https://github.com/otakustay/react-diff-view) (performance test and `-U1` advice), [git-diff-view](https://github.com/MrWangJustToDo/git-diff-view) (pure CSS build), [monaco-react](https://github.com/suren-atoyan/monaco-react) (CDN loader)
- [Pierre Diffs docs](https://diffs.com/docs) (`diffAcceptRejectHunk`), [@codemirror/merge reference](https://codemirror.net/docs/ref/#merge) (`mergeControls`, `acceptChunk`, `rejectChunk`), monaco-editor 0.58 type definitions (`renderMarginRevertIcon`)
- [jsdiff](https://github.com/kpdecker/jsdiff) (`structuredPatch`, `applyPatch`)
