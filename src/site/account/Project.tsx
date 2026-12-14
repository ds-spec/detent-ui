'use client'

import { useEffect, useRef, useState, useTransition } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { answerOnboarding } from '@/app/account/actions'
import { ease } from '@/lab/lib/motion'
import { BUILD_ICON, Chip } from './Welcome'
import { BUILDING, NOTE_MAX, buildingSays, type Building, type Onboarding } from './welcome-options'

export function Project({ saved, demo = false }: { saved: Onboarding; demo?: boolean }) {
  const [building, setBuilding] = useState<Building | null>(saved.building)
  const [open, setOpen] = useState(false)
  const [notes, setNotes] = useState({ building: saved.buildingNote ?? '', source: '' })
  const [typing, setTyping] = useState<'building' | 'source' | null>(null)
  const [, start] = useTransition()
  const box = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!open) return
    const away = (e: PointerEvent) => !box.current?.contains(e.target as Node) && setOpen(false)
    const esc = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    document.addEventListener('pointerdown', away)
    document.addEventListener('keydown', esc)
    return () => {
      document.removeEventListener('pointerdown', away)
      document.removeEventListener('keydown', esc)
    }
  }, [open])

  const save = (step: 'building' | 'source', value: string) => {
    setTyping(value === 'other' ? step : null)
    if (demo || value === 'other') return
    start(async () => {
      await answerOnboarding(step, value, true).catch(() => {})
    })
  }
  const saveNote = (step: 'building' | 'source') => {
    setTyping(null)
    if (demo) return
    start(async () => {
      await answerOnboarding(step, 'other', true, notes[step]).catch(() => {})
    })
  }
  const field = (step: 'building' | 'source') =>
    typing === step && (
      <form
        className="mt-2 flex gap-1.5"
        onSubmit={(e) => {
          e.preventDefault()
          saveNote(step)
        }}
      >
        <input
          autoFocus
          maxLength={NOTE_MAX}
          value={notes[step]}
          onChange={(e) => setNotes((n) => ({ ...n, [step]: e.target.value }))}
          placeholder={step === 'building' ? 'What are you building?' : 'Where was it?'}
          aria-label={step === 'building' ? 'What are you building?' : 'Where did you find Detent?'}
          className="h-8 min-w-0 flex-1 rounded-[6px] bg-surface px-2.5 text-[16px] text-ink shadow-[0_0_0_0.5px_var(--line-strong)] outline-none placeholder:text-ink-3 focus:shadow-[0_0_0_1px_var(--accent),0_0_0_3px_color-mix(in_oklch,var(--accent)_14%,transparent)] sm:text-[13px]"
        />
        <button type="submit" className="ring-focus h-8 rounded-[6px] bg-ink px-3 text-[12px] font-medium text-surface">
          Save
        </button>
      </form>
    )
  const said = buildingSays(building, notes.building.trim())

  return (
    <div ref={box} className="relative mt-1 flex flex-wrap items-center gap-x-1.5 text-[13px] tracking-[-0.006em]">
      <span className={said ? 'text-ink-2' : 'text-ink-3'}>{said ?? 'Tell us what you’re building'}</span>
      <button type="button" aria-expanded={open} onClick={() => setOpen((v) => !v)} className="ring-focus rounded-[4px] text-[var(--accent-ink)] hover:underline">
        {said ? 'Change' : 'Add'}
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            role="dialog"
            aria-label="What you’re building"
            initial={{ opacity: 0, y: -4, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -4, scale: 0.98, transition: { duration: 0.12 } }}
            transition={{ duration: 0.18, ease: ease.out }}
            className="absolute left-0 top-[calc(100%+8px)] z-30 w-[min(360px,calc(100vw-40px))] origin-top-left rounded-[8px] bg-surface p-4 shadow-[0_0_0_0.5px_var(--line-strong),0_12px_32px_-10px_rgb(0_0_0/0.22)]"
          >
            <p className="text-[12px] text-ink-3">What are you building?</p>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {BUILDING.map((b) => (
                <Chip key={b.id} icon={BUILD_ICON[b.id]} label={b.label} on={building === b.id} onPeek={() => {}} onPick={() => (setBuilding(b.id), save('building', b.id))} />
              ))}
            </div>
            {field('building')}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
