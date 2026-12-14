'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { siIntercom, siShopify, siStripe } from 'simple-icons'
import { ToolCall } from '@/lab/components/tool-call/ToolCall'
import { AppMark } from '@/lab/components/tool-call/AppMark'
import { StatusMark, STATUS_LABEL } from '@/lab/components/agent-status/AgentStatus'
import type { AgentState } from '@/lab/components/agent-status/AgentStatus'
import { ArrowUpRight } from '@/lab/icons'
import { useSeen } from '../near'

/* The phone's first screen. A laptop screen shrunk to 375px reads as grey lines, so phones get one short scene at its
   real size instead: a support agent looks up an order, stops for a yes before it moves money, and finishes. It plays
   by itself while seen, waits a few seconds for the visitor to press Approve or Deny, and loops. Every part is a
   Detent piece (tool call, agent status) or built the way they are. Space is reserved, so nothing below it jumps. */

type Step = 'ask' | 'lookup' | 'looked' | 'waiting' | 'refund' | 'reply' | 'done' | 'denied'
const NEXT: Partial<Record<Step, [Step, number]>> = {
  ask: ['lookup', 1100],
  lookup: ['looked', 1300],
  looked: ['waiting', 700],
  waiting: ['refund', 5200], // nobody pressed: it approves itself so the story still ends
  refund: ['reply', 1300],
  reply: ['done', 1200],
  done: ['ask', 4200],
  denied: ['ask', 4200],
}
const ORDER: Step[] = ['ask', 'lookup', 'looked', 'waiting', 'refund', 'reply', 'done']
const past = (s: Step, at: Step) => s !== 'denied' && ORDER.indexOf(s) >= ORDER.indexOf(at)

const STATUS: Record<Step, AgentState> = { ask: 'working', lookup: 'working', looked: 'working', waiting: 'waiting', refund: 'working', reply: 'working', done: 'done', denied: 'idle' }
const RISE = { initial: { opacity: 0, y: 6 }, animate: { opacity: 1, y: 0 }, exit: { opacity: 0 }, transition: { type: 'spring', stiffness: 420, damping: 38 } } as const

const BTN = 'ring-focus flex h-9 flex-1 items-center justify-center rounded-[6px] text-[14px] font-medium transition-[background-color,opacity,transform] duration-150 active:scale-[0.97]'

export function PhoneScene({ className = '' }: { className?: string }) {
  const box = useRef<HTMLDivElement>(null)
  const seen = useSeen(box)
  const reduce = useReducedMotion()
  const [step, setStep] = useState<Step>(reduce ? 'waiting' : 'ask')
  const [round, setRound] = useState(0)

  useEffect(() => {
    if (!seen || reduce) return
    const next = NEXT[step]
    if (!next) return
    const id = setTimeout(() => {
      if (next[0] === 'ask') setRound((r) => r + 1)
      setStep(next[0])
    }, next[1])
    return () => clearTimeout(id)
  }, [step, seen, reduce])

  const rise = reduce ? {} : RISE
  const status = STATUS[step]

  return (
    <div ref={box} className={`w-full text-left ${className}`}>
      <div className="rounded-[12px] bg-[var(--mount)] p-1 shadow-[0_0_0_1px_var(--line)]">
        <div className="flex h-[372px] flex-col overflow-hidden rounded-[8px] bg-[var(--surface)] shadow-[0_0_0_1px_var(--line)]">
          <div className="flex h-11 shrink-0 items-center gap-2.5 border-b border-[var(--line)] px-3.5">
            <StatusMark status={status} size={14} label="" />
            <span className="text-[13px] font-medium text-ink">Lumen</span>
            <span className="text-[13px] text-ink-3">support agent</span>
            <span aria-live="polite" className="ml-auto text-[12px] text-ink-3">
              {step === 'denied' ? 'Stopped' : STATUS_LABEL[status]}
            </span>
          </div>

          <div key={round} className="flex min-h-0 flex-1 flex-col gap-2 p-3.5">
            <motion.div {...rise} className="max-w-[88%] self-start rounded-[8px] bg-[var(--surface-2)] px-3 py-2 text-[13px] leading-[1.5] text-ink-2">
              <span className="block text-[12px] text-ink-3">Jonas Weber</span>
              My order #5193 came a week late. Can I get a refund?
            </motion.div>

            <AnimatePresence initial={false}>
              {past(step, 'lookup') || step === 'denied' ? (
                <motion.div key="lookup" {...rise}>
                  <ToolCall tool="Shopify" icon={<AppMark path={siShopify.path} bg="#5e8e3e" color="#fff" size={18} />} running="Looking up order" done="Looked up order" target="#5193" state={step === 'lookup' ? 'running' : 'done'} ms={312} />
                </motion.div>
              ) : null}

              {step === 'waiting' && (
                <motion.div key="ask" {...rise}>
                  <AskCard title="Refund $64.00 to Jonas Weber?" why="Delivered 6 days late. Refunds over $25 need a yes." onDeny={() => setStep('denied')} onApprove={() => setStep('refund')} />
                </motion.div>
              )}

              {past(step, 'refund') && (
                <motion.div key="refund" {...rise}>
                  <ToolCall tool="Stripe" icon={<AppMark path={siStripe.path} bg="#635bff" color="#fff" size={18} />} running="Refunding" done="Refunded" target="$64.00 to Jonas Weber" state={step === 'refund' ? 'running' : 'done'} ms={428} />
                </motion.div>
              )}

              {past(step, 'reply') && (
                <motion.div key="reply" {...rise}>
                  <ToolCall tool="Intercom" icon={<AppMark path={siIntercom.path} bg="#1f6bff" color="#fff" size={18} />} running="Sending reply" done="Sent reply" target="to Jonas Weber" state={step === 'reply' ? 'running' : 'done'} ms={236} />
                </motion.div>
              )}

              {step === 'denied' && (
                <motion.p key="denied" {...rise} className="px-0.5 pt-1 text-[13px] leading-[1.5] text-ink-3">
                  No refund. Lumen tells Jonas a person will look at it today.
                </motion.p>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
      <div className="flex items-center justify-between gap-3 px-1 pt-3">
        <p className="text-[13px] text-ink-3">It asks before it moves money. Every state ships with Detent.</p>
        <Link href="/blocks/support-inbox" data-cta="home-phone-scene" className="ring-focus flex shrink-0 items-center gap-1 rounded-[4px] text-[13px] text-ink-2 hover:text-ink">
          The screen
          <ArrowUpRight size={12} />
        </Link>
      </div>
    </div>
  )
}

/** The yes-or-no an agent stops for before it moves money. Without handlers it is a still picture of one. */
export function AskCard({ title, why, onDeny, onApprove }: { title: string; why: string; onDeny?: () => void; onApprove?: () => void }) {
  const still = !onDeny && !onApprove
  return (
    <div className="rounded-[8px] bg-[var(--surface)] p-3 shadow-[0_0_0_1px_var(--line-strong),0_8px_24px_-14px_rgb(0_0_0/0.25)]">
      <p className="text-[14px] font-medium tracking-[-0.009em] text-ink">{title}</p>
      <p className="mt-1 text-[13px] leading-[1.5] text-ink-3">{why}</p>
      <div className="mt-3 flex gap-2">
        <button type="button" tabIndex={still ? -1 : undefined} onClick={onDeny} className={`${BTN} bg-[var(--surface-2)] text-ink-2 shadow-[0_0_0_1px_var(--line)] hover:text-ink`}>
          Deny
        </button>
        <button type="button" tabIndex={still ? -1 : undefined} onClick={onApprove} className={`${BTN} bg-ink text-surface hover:opacity-90`}>
          Approve
        </button>
      </div>
    </div>
  )
}
