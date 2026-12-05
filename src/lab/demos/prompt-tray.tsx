'use client'

import { PromptTray } from '../components/prompt-tray/PromptTray'
import type { TrayFile } from '../components/prompt-tray/PromptTray'

/* A screenshot of a composer, drawn as a tiny SVG so the image pill has a real thumbnail. */
const SHOT =
  'data:image/svg+xml,' +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 40"><rect width="64" height="40" fill="#e9edf3"/><rect x="8" y="9" width="48" height="5" rx="1.5" fill="#d3dbe8"/><rect x="6" y="19" width="52" height="17" rx="3" fill="#fff"/><rect x="11" y="24" width="28" height="2.5" rx="1" fill="#c9d1de"/><rect x="49" y="29" width="5" height="5" rx="1.2" fill="#1c1c1f"/></svg>',
  )

const FILES: TrayFile[] = [
  { id: 'review', name: 'Design review — week 48.pdf', size: 2516582, kind: 'file' },
  { id: 'shot', name: 'composer-v8.png', size: 1153434, kind: 'image', url: SHOT },
]

/* Uploads take a moment, so the pill shows its progress line and Send waits. */
const upload = () => new Promise<void>((done) => setTimeout(done, 900))

export function PromptTrayDemo() {
  return (
    <div className="w-[640px] max-w-full">
      <PromptTray
        defaultModel="sonnet"
        defaultFiles={FILES}
        defaultText="Summarise this week’s design reviews and pull out the decisions on motion specs and the composer before standup tomorrow."
        onAttach={upload}
      />
    </div>
  )
}
