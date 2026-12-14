'use client'

import { useEffect, useState } from 'react'
import { AgentStatus, STATUS_LABEL, StatusMark } from '../components/agent-status/AgentStatus'
import type { AgentState } from '../components/agent-status/AgentStatus'

const ORDER: AgentState[] = ['idle', 'working', 'waiting', 'blocked', 'done']

const CREW: { name: string; task: string; seq: [AgentState, string][] }[] = [
  { name: 'Refunds', task: 'Order #4821, Maya Chen', seq: [['working', 'Working'], ['waiting', 'Needs you'], ['done', 'Refunded']] },
  { name: 'Triage', task: '14 new tickets', seq: [['working', 'Sorting'], ['done', 'Sorted 14'], ['idle', 'Idle']] },
  { name: 'Billing', task: 'Invoice INV-2207', seq: [['blocked', 'No Stripe access'], ['working', 'Retrying'], ['done', 'Sent']] },
]

function Mark({ size = 20 }: { size?: number }) {
  return (
    <span aria-hidden className="grid shrink-0 place-items-center rounded-[6px] bg-[light-dark(#fff,#232327)] text-ink shadow-[0_0_0_0.5px_var(--line),0_1px_1.5px_rgb(0_0_0/0.06)]" style={{ width: size, height: size }}>
      <svg width={11} height={11} viewBox="0 0 16 16" fill="currentColor">
        <rect x="1.5" y="1.5" width="5.6" height="5.6" rx="1.6" />
        <rect x="8.9" y="1.5" width="5.6" height="5.6" rx="2.8" fillOpacity="0.22" />
        <rect x="1.5" y="8.9" width="5.6" height="5.6" rx="2.8" fillOpacity="0.22" />
        <rect x="8.9" y="8.9" width="5.6" height="5.6" rx="1.6" fillOpacity="0.5" />
      </svg>
    </span>
  )
}

export function AgentStatusDemo() {
  const [tick, setTick] = useState(0)
  useEffect(() => {
    const id = setInterval(() => setTick((t) => t + 1), 700)
    return () => clearInterval(id)
  }, [])
  return (
    <div className="flex size-full flex-col items-center justify-center gap-8 p-4">
      <div className="grid w-[300px] max-w-full grid-cols-5 gap-2">
        {ORDER.map((s) => (
          <div key={s} className="flex flex-col items-center gap-2">
            <StatusMark status={s} size={20} />
            <span className="text-[11px] whitespace-nowrap text-ink-3">{STATUS_LABEL[s]}</span>
          </div>
        ))}
      </div>
      <div className="w-[420px] max-w-full overflow-hidden rounded-[12px] bg-surface shadow-[0_0_0_0.5px_light-dark(rgb(0_0_0/0.07),rgb(255_255_255/0.09)),0_1px_2px_light-dark(rgb(0_0_0/0.05),transparent)]">
        {CREW.map((c, i) => {
          const [status, label] = c.seq[Math.floor((tick + i) / 3) % c.seq.length]
          return (
            <div key={c.name} className="flex h-10 items-center gap-2.5 border-b border-line px-3 last:border-b-0">
              <span className="relative shrink-0">
                <Mark />
                <span className="absolute -right-1 -bottom-1 grid place-items-center rounded-full bg-surface p-px">
                  <StatusMark status={status} size={10} label="" />
                </span>
              </span>
              <span className="shrink-0 text-[13px] font-medium tracking-[-0.006em] text-ink">{c.name}</span>
              <span className="min-w-0 truncate text-[12px] text-ink-3">{c.task}</span>
              <span className="ml-auto shrink-0">
                <AgentStatus status={status} label={label} />
              </span>
            </div>
          )
        })}
      </div>
    </div>
  )
}
