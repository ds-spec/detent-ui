/* Short excerpts only: what a reader types. The jsdiff round trip was run against diff 9.0.0 and typechecked with
   strict TypeScript on Dec 7, 2026. */

export const SWAP = `// terminal
npm uninstall react-diff-viewer
npm install react-diff-viewer-continued`

export const CONTINUED = `// components/config-diff.tsx
import ReactDiffViewer, { DiffMethod } from 'react-diff-viewer-continued'

export function ConfigDiff({ before, after }: { before: string; after: string }) {
  return <ReactDiffViewer oldValue={before} newValue={after} splitView compareMethod={DiffMethod.WORDS} />
}`

export const GIT_DIFF_VIEW = `// components/file-diff.tsx
import { DiffView, DiffModeEnum } from '@git-diff-view/react'
import '@git-diff-view/react/styles/diff-view-pure.css'

<DiffView
  data={{ oldFile: { fileName: 'a.ts', content: before }, newFile: { fileName: 'a.ts', content: after }, hunks: [] }}
  diffViewMode={DiffModeEnum.Split}
  diffViewHighlight
/>`

export const INSTALL = `// terminal
npx shadcn@latest add https://detentui.com/r/diff`

export const REVIEW = `// components/review-agent-change.tsx
'use client'

import { applyPatch, structuredPatch } from 'diff'
import { DiffReview } from '@/components/detent/components/diff/DiffReview'
import type { Hunk, Verdict } from '@/components/detent/components/diff/DiffReview'

type Props = { file: string; before: string; after: string; onSave: (text: string) => void }

export function ReviewAgentChange({ file, before, after, onSave }: Props) {
  const patch = structuredPatch(file, file, before, after, '', '', { context: 3 })
  const id = (oldStart: number) => \`\${file}:\${oldStart}\`

  const hunks: Hunk[] = patch.hunks.map((h) => ({
    id: id(h.oldStart),
    scope: \`Line \${h.newStart}\`,
    o: h.oldStart,
    n: h.newStart,
    lines: h.lines
      .filter((l) => !l.startsWith('\\\\')) // drop "\\ No newline at end of file"
      .map((l) => [l[0] === '+' ? 'add' : l[0] === '-' ? 'del' : 'ctx', l.slice(1)]),
  }))

  const apply = (verdicts: Record<string, Verdict>) => {
    const accepted = patch.hunks.filter((h) => verdicts[id(h.oldStart)] === 'accepted')
    const result = applyPatch(before, { ...patch, hunks: accepted })
    if (result !== false) onSave(result)
  }

  return <DiffReview title="Proposed change" file={file} hunks={hunks} onApply={apply} />
}`
