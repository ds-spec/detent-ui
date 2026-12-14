'use client'

import { useEffect, useId, useRef, useState } from 'react'
import type { FormEvent } from 'react'
import { createPortal } from 'react-dom'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import posthog from 'posthog-js'
import { Button } from '@/ui/Button'
import { Input } from '@/ui/Input'
import { Checkbox } from '@/ui/Toggle'
import { track } from './track'

type Phase = 'idle' | 'sending' | 'sent' | 'failed'

/** The piece a detail page is about, for the email to put first. */
const itemOf = (path: string) => /^\/(?:components|blocks)\/([a-z0-9-]+)$/.exec(path)?.[1]

/**
 * "Send it to my laptop": a bottom sheet on phones. Almost nobody buys a code library on a phone, and half of buyers
 * come back another day, so the phone's job is to get Detent onto the laptop: one email with the site, a free
 * install line and the Pro line (lib/account/laptop.ts). The newsletter only if they tick the box.
 */
export function SendToLaptop({ open, onClose }: { open: boolean; onClose: () => void }) {
  const reduce = useReducedMotion()
  const title = useId()
  const [email, setEmail] = useState('')
  const [optIn, setOptIn] = useState(false)
  const [phase, setPhase] = useState<Phase>('idle')
  const trap = useRef('')

  useEffect(() => {
    if (!open) return
    const path = location.pathname
    track('send_to_desktop_open', { page: path, item: itemOf(path), cta: 'mobile-bar' })
    const t = setTimeout(() => document.getElementById('laptop-email')?.focus(), 220)
    const key = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    addEventListener('keydown', key)
    const overflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      clearTimeout(t)
      removeEventListener('keydown', key)
      document.body.style.overflow = overflow
    }
  }, [open, onClose])

  const send = async (e: FormEvent) => {
    e.preventDefault()
    if (phase === 'sending') return
    const path = location.pathname
    const item = itemOf(path)
    setPhase('sending')
    try {
      const r = await fetch('/api/send-to-desktop', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ email, page: path, item, optIn, company: trap.current }) })
      const body = (await r.json().catch(() => ({}))) as { ok?: boolean; error?: string }
      if (!r.ok || !body.ok) throw new Error(body.error ?? `status ${r.status}`)
      setPhase('sent')
      track('send_to_desktop_submitted', { page: path, item, opt_in: optIn })
      posthog.setPersonProperties?.(undefined, { captured_via: 'send_to_desktop' })
    } catch (error) {
      setPhase('failed')
      track('send_to_desktop_failed', { error: error instanceof Error ? error.message : 'unknown' })
    }
  }

  if (typeof document === 'undefined') return null
  return createPortal(
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-[80]" role="presentation">
          <motion.div className="absolute inset-0 bg-black/30" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: reduce ? 0 : 0.18 }} onClick={onClose} />
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby={title}
            initial={reduce ? { opacity: 0 } : { y: '100%' }}
            animate={reduce ? { opacity: 1 } : { y: 0 }}
            exit={reduce ? { opacity: 0 } : { y: '100%' }}
            transition={reduce ? { duration: 0 } : { type: 'spring', stiffness: 420, damping: 40 }}
            className="absolute inset-x-0 bottom-0 rounded-t-[12px] bg-surface px-5 pb-[max(20px,env(safe-area-inset-bottom))] pt-3 shadow-[0_-12px_40px_-12px_rgb(0_0_0/0.25)]"
          >
            <span aria-hidden className="mx-auto mb-4 block h-1 w-9 rounded-full bg-[var(--line-strong)]" />
            {phase === 'sent' ? (
              <div className="pb-2">
                <h2 id={title} className="text-[18px] font-medium tracking-[-0.015em] text-ink">
                  Sent.
                  <span className="block text-ink-3">Check your inbox on your laptop.</span>
                </h2>
                <Button variant="secondary" size="lg" className="mt-5 w-full" onClick={onClose}>
                  Done
                </Button>
              </div>
            ) : (
              <form onSubmit={send} noValidate={false}>
                <h2 id={title} className="text-[18px] font-medium tracking-[-0.015em] text-ink">
                  Look at it properly on your laptop.
                </h2>
                <p className="mt-2 text-[14px] leading-[1.55] text-ink-3">Detent is built to be pressed, dragged and typed into. I’ll email you the link, a free component to install, and what’s in Pro. One email. No list unless you ask.</p>
                <label className="sr-only" htmlFor="laptop-email">
                  Email
                </label>
                <Input
                  id="laptop-email"
                  size="lg"
                  type="email"
                  autoComplete="email"
                  inputMode="email"
                  required
                  placeholder="you@company.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="mt-4 w-full"
                />
                {/* Left empty by people; bots fill it */}
                <input type="text" name="company" tabIndex={-1} autoComplete="off" aria-hidden className="absolute -left-[9999px] h-0 w-0 opacity-0" onChange={(e) => (trap.current = e.target.value)} />
                <div className="mt-3">
                  <Checkbox checked={optIn} onChange={setOptIn} label="Also send me new pieces when they ship" />
                </div>
                {phase === 'failed' && (
                  <p role="alert" className="mt-3 text-[13px] text-[var(--danger)]">
                    That didn’t send. Try again, or write to{' '}
                    <a href="mailto:hello@detentui.com" className="underline underline-offset-2">
                      hello@detentui.com
                    </a>
                    .
                  </p>
                )}
                <Button type="submit" variant="primary" size="lg" loading={phase === 'sending'} className="mt-4 w-full">
                  Email me the link
                </Button>
              </form>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>,
    document.body,
  )
}
