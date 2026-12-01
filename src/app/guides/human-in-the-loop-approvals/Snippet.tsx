'use client'

import { useState } from 'react'

/* A code sample in the essay's figure frame: the file name small and grey above, the lines below, copy on the right. */
export function Snippet({ code, html }: { code: string; html: string }) {
  const [copied, setCopied] = useState(false)
  const file = code.match(/^\/\/ (\S+)/)?.[1] ?? 'example.tsx'
  const body = code.replace(/^\/\/ \S+\n/, '')
  const copy = () => {
    void navigator.clipboard?.writeText(body)
    setCopied(true)
    setTimeout(() => setCopied(false), 1400)
  }
  return (
    <figure className="my-9 rounded-[6px] bg-surface-2 p-1.5">
      <figcaption className="flex h-9 items-center justify-between px-3 text-[13px] text-ink-3">
        <span className="truncate font-mono">{file}</span>
        <button type="button" onClick={copy} className="ring-focus rounded-[6px] px-1.5 py-0.5 transition-colors duration-150 hover:text-ink">
          {copied ? 'Copied' : 'Copy'}
        </button>
      </figcaption>
      <div className="code overflow-auto rounded-[4px] bg-surface px-4 py-3.5 font-mono text-[13px] leading-[22px] shadow-[0_0_0_1px_var(--line)]" translate="no" dangerouslySetInnerHTML={{ __html: html }} />
    </figure>
  )
}
