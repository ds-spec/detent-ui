'use client'

import { useEffect, useState, useTransition } from 'react'
import type { ReactNode } from 'react'
import { useRouter } from 'next/navigation'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { Briefcase, CaretRight, Check, Copy, DotsThree, GithubLogo, GoogleLogo, Key, Newspaper, Robot, SquaresFour, Users, XLogo } from '@phosphor-icons/react'
import type { Icon } from '@phosphor-icons/react'
import type { Plan } from '@/catalog/licence'
import { answerOnboarding, finishOnboarding, makeKey, watchFirstInstall } from '@/app/account/actions'
import { ease } from '@/lab/lib/motion'
import { Spinner } from '@/lab/ui/Spinner'
import { DetentMark } from '@/lab/ui/DetentMark'
import { Button } from '@/ui/Button'
import { Avatar } from '@/site/UserMenu'
import { ProBadge } from './ProBadge'
import type { AccountKey } from './AccountView'
import { BUILDING, NOTE_MAX, SOURCES, buildingSays, startFor, type Building, type Firsts, type Onboarding, type Source, type Start } from './welcome-options'

type Answer = Source | 'skipped'
type Watch = { used: boolean; item: string | null; at: number | null }
type Api = {
  answer: (step: 'building' | 'source' | 'key' | 'install', value: string, note?: string) => Promise<unknown>
  finish: (skipped: boolean, step?: string) => Promise<void>
  make: (name: string) => Promise<{ secret?: string; error?: string }>
  watch: () => Promise<Watch>
}

const REAL: Api = {
  answer: (step, value, note) => answerOnboarding(step, value, false, note),
  finish: (skipped, step) => finishOnboarding(skipped, step),
  make: (name) => {
    const form = new FormData()
    form.set('name', name)
    return makeKey({}, form)
  },
  watch: () => watchFirstInstall(),
}

function demoApi(onDone: () => void): Api {
  let since = 0
  return {
    answer: async () => null,
    finish: async () => onDone(),
    make: async () => {
      await new Promise((r) => setTimeout(r, 320))
      return { secret: `dtnt_${Array.from({ length: 43 }, () => 'abcdefghijkmnopqrstuvwxyzABCDEFGHJKLMNPQRSTUVWXYZ23456789'[Math.floor(Math.random() * 57)]).join('')}` }
    },
    watch: async () => {
      since ||= Date.now()
      const t = Date.now() - since
      return { used: t > 5000, item: t > 9000 ? 'agent-dashboard' : null, at: t > 9000 ? Date.now() : null }
    },
  }
}

export const BUILD_ICON: Record<Building, Icon> = { agent: Robot, saas: SquaresFour, agency: Briefcase, other: DotsThree }
export const SOURCE_ICON: Record<Source, Icon> = { x: XLogo, google: GoogleLogo, newsletter: Newspaper, github: GithubLogo, friend: Users, other: DotsThree }
const STEPS = ['What you’re building', 'Where you found Detent', 'Your key', 'Your first install'] as const

function deviceName() {
  if (typeof navigator === 'undefined') return 'My key'
  const p = `${navigator.userAgent} ${navigator.platform}`
  if (/iPhone|iPad/.test(p)) return 'My key'
  if (/Mac/.test(p)) return 'Mac'
  if (/Win/.test(p)) return 'Windows PC'
  if (/Linux/.test(p)) return 'Linux'
  return 'My key'
}

const fade = { initial: { opacity: 0, y: 6 }, animate: { opacity: 1, y: 0 }, exit: { opacity: 0, y: -4 }, transition: { duration: 0.2, ease: ease.out } }

export function Chip({ icon: Glyph, label, on, onPick, onPeek }: { icon: Icon; label: string; on: boolean; onPick: () => void; onPeek: (on: boolean) => void }) {
  return (
    <button
      type="button"
      aria-pressed={on}
      onClick={onPick}
      onPointerEnter={(e) => e.pointerType === 'mouse' && onPeek(true)}
      onPointerLeave={() => onPeek(false)}
      onFocus={() => onPeek(true)}
      onBlur={() => onPeek(false)}
      className={`ring-focus inline-flex h-8 items-center gap-1.5 rounded-[6px] pl-2.5 pr-3 text-[13px] tracking-[-0.006em] transition-[background-color,box-shadow,color,transform] duration-150 active:scale-[0.97] pointer-coarse:h-9 ${
        on ? 'bg-surface text-ink shadow-[0_0_0_1px_var(--accent),0_0_0_3px_color-mix(in_oklch,var(--accent)_14%,transparent)]' : 'bg-surface text-ink-2 shadow-[0_0_0_0.5px_var(--line-strong),0_1px_1px_rgb(0_0_0/0.03)] hover:bg-surface-2 hover:text-ink'
      }`}
    >
      <Glyph size={14} weight={on ? 'fill' : 'regular'} className={on ? 'text-[var(--accent-ink)]' : 'text-ink-3'} />
      {label}
    </button>
  )
}

function Landed({ children, k, className = '' }: { children: ReactNode; k: string; className?: string }) {
  const reduce = useReducedMotion()
  return (
    <motion.div
      key={k}
      className={className}
      initial={reduce ? { opacity: 0 } : { opacity: 0, y: 4, backgroundColor: 'color-mix(in oklch, var(--accent) 9%, transparent)' }}
      animate={{ opacity: 1, y: 0, backgroundColor: 'color-mix(in oklch, var(--accent) 0%, transparent)' }}
      transition={{ opacity: { duration: 0.2 }, y: { duration: 0.24, ease: ease.out }, backgroundColor: { duration: 1.4, delay: 0.25 } }}
    >
      {children}
    </motion.div>
  )
}

function CopyLine({ value, label, primary, onCopy }: { value: string; label: string; primary?: boolean; onCopy?: () => void }) {
  const [copied, setCopied] = useState(false)
  return (
    <Button
      variant={primary ? 'primary' : 'secondary'}
      size="md"
      lead={copied ? <Check size={14} weight="bold" /> : <Copy size={14} />}
      onClick={() =>
        navigator.clipboard.writeText(value).then(() => {
          setCopied(true)
          onCopy?.()
          setTimeout(() => setCopied(false), 1600)
        })
      }
    >
      {copied ? 'Copied' : label}
    </Button>
  )
}

const ago = (at: number | null) => (!at || Date.now() - at < 60_000 ? 'just now' : `${Math.round((Date.now() - at) / 60_000)} min ago`)

function Preview({ name, email, image, plan, building, keyRow, start, firsts, reached, watch, step }: {
  name: string
  email: string
  image: string | null
  plan: Plan
  building: { id: Building | null; ghost: boolean; note: string }
  keyRow: { name: string; hint: string; fresh: boolean } | null
  start: Start
  firsts: Firsts
  reached: number
  watch: Watch
  step: number
}) {
  const said = buildingSays(building.id, building.note)
  const first = firsts[start]
  const installed = !!watch.item
  const here = step < 2 ? 0 : step === 2 ? 1 : 2
  return (
    <div className="flex h-full flex-col overflow-hidden rounded-[10px] bg-surface shadow-[0_0_0_0.5px_var(--line-strong),0_2px_4px_-2px_rgb(0_0_0/0.06),0_24px_48px_-20px_rgb(0_0_0/0.22)]">
      <div className="relative flex h-10 shrink-0 items-center gap-1.5 px-3.5 shadow-[inset_0_-0.5px_0_var(--line)]">
        {[0, 1, 2].map((i) => (
          <span key={i} aria-hidden className="size-[9px] rounded-full bg-[color-mix(in_oklch,var(--ink)_11%,transparent)]" />
        ))}
        <span className="absolute left-1/2 -translate-x-1/2 rounded-[6px] bg-[color-mix(in_oklch,var(--ink)_4%,transparent)] px-3 py-[3px] font-mono text-[11px] text-ink-3" translate="no">
          detentui.com/account
        </span>
      </div>
      <div className="flex min-h-0 flex-1">
        <nav aria-hidden className="hidden w-[136px] shrink-0 flex-col gap-0.5 px-2.5 py-4 shadow-[inset_-0.5px_0_var(--line)] sm:flex">
          {['Overview', 'API keys', 'Install', 'Session'].map((label, i) => (
            <span key={label} className={`relative flex h-7 items-center rounded-[6px] px-2 text-[12px] transition-colors duration-300 ${i === here ? 'bg-[color-mix(in_oklch,var(--ink)_5%,transparent)] text-ink' : 'text-ink-3'}`}>
              {label}
            </span>
          ))}
        </nav>
        <div className="min-w-0 flex-1 px-5 py-5 sm:px-6">
          <div className="flex items-center gap-3">
            <Avatar email={email} image={image} size={36} />
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <p className="truncate text-[14px] font-medium tracking-[-0.009em] text-ink">{name}</p>
                <ProBadge plan={plan} />
              </div>
              <p className="truncate text-[12px] text-ink-3">{email}</p>
            </div>
          </div>
          <div className="mt-3 flex min-h-[26px] flex-wrap items-center gap-x-1.5 rounded-[6px] text-[13px] tracking-[-0.006em]">
            <AnimatePresence initial={false} mode="popLayout">
              {said ? (
                <motion.span key={`b-${building.id}-${building.ghost}-${!!building.note}`} initial={{ opacity: 0, y: 3 }} animate={{ opacity: building.ghost ? 0.4 : 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.16 }} className="text-ink">
                  {said}
                </motion.span>
              ) : (
                <motion.span key="b-none" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="rounded-[4px] bg-[color-mix(in_oklch,var(--ink)_4%,transparent)] px-1.5 text-[12px] text-ink-3">
                  What you’re building lands here
                </motion.span>
              )}
            </AnimatePresence>
          </div>

          <div className="mt-5 flex items-center gap-3 rounded-[8px] px-3 py-2.5 shadow-[0_0_0_0.5px_var(--line-strong)]">
            <DetentMark size={22} />
            <div className="min-w-0 flex-1">
              <p className="text-[13px] font-medium text-ink">Detent Pro</p>
              <p className="text-[12px] text-ink-3">Every piece, every update, for life</p>
            </div>
            <span className="text-[12px] text-ink-3">Active</span>
          </div>

          <p className="mt-5 flex h-7 items-center gap-1.5 text-[12px] text-ink-3">
            API keys <span className="text-ink-3/60">{keyRow ? 1 : 0}</span>
          </p>
          <div className="shadow-[inset_0_0.5px_0_var(--line),inset_0_-0.5px_0_var(--line)]">
            {keyRow ? (
              <Landed k={keyRow.hint} className="-mx-2 flex h-11 items-center gap-3 rounded-[6px] px-2">
                <span className="grid size-6 place-items-center rounded-[6px] bg-[color-mix(in_oklch,var(--ink)_6%,transparent)] text-ink-2">
                  <Key size={13} />
                </span>
                <span className="min-w-0 flex-1 truncate text-[13px] font-medium text-ink">{keyRow.name}</span>
                <span className="font-mono text-[11.5px] text-ink-3" translate="no">
                  dtnt_••••{keyRow.hint}
                </span>
                <span className="hidden w-[64px] text-right text-[12px] text-ink-3 sm:block">{keyRow.fresh ? 'Made now' : 'Yours'}</span>
              </Landed>
            ) : (
              <p className="flex h-11 items-center text-[12px] text-ink-3/70">No keys yet</p>
            )}
          </div>

          <p className="mt-4 flex h-7 items-center text-[12px] text-ink-3">First install</p>
          <div className="shadow-[inset_0_0.5px_0_var(--line),inset_0_-0.5px_0_var(--line)]">
            {reached >= 3 ? (
              <Landed k={`f-${start}`} className="-mx-2 rounded-[6px] px-2 py-2.5">
                <div className="flex items-center gap-3">
                  <span className="min-w-0 flex-1 truncate text-[13px] font-medium text-ink">{first.name[0].toUpperCase() + first.name.slice(1)}</span>
                  <span className="flex items-center gap-1.5 text-[12px] text-ink-3" aria-live="polite">
                    {installed ? (
                      <>
                        <Check size={13} weight="bold" className="text-ok" />
                        Installed {ago(watch.at)}
                      </>
                    ) : (
                      <>
                        <Spinner size={11} />
                        {watch.used ? 'Key connected' : 'Waiting'}
                      </>
                    )}
                  </span>
                </div>
                <p className="mt-1 truncate font-mono text-[11.5px] text-ink-3" translate="no">
                  {first.command}
                </p>
              </Landed>
            ) : (
              <p className="flex h-11 items-center text-[12px] text-ink-3/70">Comes after your key</p>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export function Welcome({ account, plan, firsts, saved, keys, demo = false, onDone }: {
  account: { name: string; email: string; image: string | null }
  plan: Plan
  firsts: Firsts
  saved: Onboarding | null
  keys: AccountKey[]
  demo?: boolean
  onDone?: () => void
}) {
  const router = useRouter()
  const [, startTransition] = useTransition()
  const [api] = useState<Api>(() => (demo ? demoApi(() => onDone?.()) : REAL))
  const [building, setBuilding] = useState<Building | null>(saved?.building ?? null)
  const [source, setSource] = useState<Answer | null>(saved?.source ?? null)
  const resume = !saved?.building ? 0 : !saved.source ? 1 : 2
  const [step, setStep] = useState(resume)
  const [reached, setReached] = useState(resume)
  const [peekBuild, setPeekBuild] = useState<Building | null>(null)
  const [secret, setSecret] = useState<string | null>(null)
  const [madeIn, setMadeIn] = useState<number | null>(null)
  const [making, setMaking] = useState(false)
  const [keyError, setKeyError] = useState<string | null>(null)
  const [start, setStart] = useState<Start>(startFor(saved?.building ?? null))
  const [tab, setTab] = useState<'prompt' | 'command'>('prompt')
  const [watch, setWatch] = useState<Watch>({ used: false, item: null, at: null })
  const [list, setList] = useState(false)
  const [confirm, setConfirm] = useState(false)
  const [buildNote, setBuildNote] = useState(saved?.buildingNote ?? '')
  const [sourceNote, setSourceNote] = useState(saved?.sourceNote ?? '')
  const [typing, setTyping] = useState<'building' | 'source' | null>(null)
  const [leaving, setLeaving] = useState(false)
  const first = (account.name || account.email.split('@')[0]).split(' ')[0]
  const existing = keys[0]

  useEffect(() => {
    if (step !== 3 || watch.item) return
    let live = true
    const tick = () => api.watch().then((w) => live && setWatch(w), () => {})
    tick()
    const timer = setInterval(tick, 4000)
    return () => {
      live = false
      clearInterval(timer)
    }
  }, [step, watch.item, api])

  useEffect(() => {
    if (watch.item) void api.answer('install', watch.item)
  }, [watch.item, api])

  const go = (next: number) => {
    setList(false)
    setConfirm(false)
    setStep(next)
    setReached((r) => Math.max(r, next))
  }
  const after = (from: number) => go(Math.max(from + 1, Math.min(reached, 3)))

  const pickBuilding = (id: Building) => {
    setBuilding(id)
    setStart(startFor(id))
    setPeekBuild(null)
    if (id === 'other') return setTyping('building')
    setTyping(null)
    void api.answer('building', id).catch(() => {})
    setTimeout(() => after(0), 240)
  }
  const pickSource = (id: Answer) => {
    setSource(id)
    if (id === 'other') return setTyping('source')
    setTyping(null)
    void api.answer('source', id).catch(() => {})
    setTimeout(() => after(1), 240)
  }
  const saveOther = (step: 'building' | 'source') => {
    const note = (step === 'building' ? buildNote : sourceNote).trim()
    setTyping(null)
    void api.answer(step, 'other', note).catch(() => {})
    after(step === 'building' ? 0 : 1)
  }
  const other = (step: 'building' | 'source') =>
    typing === step && (
      <motion.form
        initial={{ opacity: 0, y: -4 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.2, ease: ease.out }}
        onSubmit={(e) => {
          e.preventDefault()
          saveOther(step)
        }}
      >
        <div className="flex gap-2 pt-3">
          <input
            autoFocus
            maxLength={NOTE_MAX}
            value={step === 'building' ? buildNote : sourceNote}
            onChange={(e) => (step === 'building' ? setBuildNote : setSourceNote)(e.target.value)}
            placeholder={step === 'building' ? 'A voice app, an internal tool…' : 'A YouTube video, Reddit, a podcast…'}
            aria-label={step === 'building' ? 'What are you building?' : 'Where did you find Detent?'}
            className="h-8 min-w-0 flex-1 rounded-[6px] bg-surface px-2.5 text-[16px] text-ink shadow-[inset_0_1px_1px_rgb(0_0_0/0.03),0_0_0_0.5px_var(--line-strong)] outline-none transition-shadow duration-150 placeholder:text-ink-3 focus:shadow-[0_0_0_1px_var(--accent),0_0_0_3px_color-mix(in_oklch,var(--accent)_14%,transparent)] sm:text-[13px] pointer-coarse:h-9"
          />
          <Button type="submit" variant="primary" size="md">
            Continue
          </Button>
        </div>
      </motion.form>
    )
  const footer = (right?: ReactNode) => (
    <div className="-mx-4 -mb-4 mt-4 flex min-h-11 flex-wrap items-center justify-between gap-x-3 gap-y-1.5 px-4 py-1.5 shadow-[inset_0_0.5px_0_var(--line)]">
      {confirm ? (
        <>
          <span className="text-[12px] leading-[1.45] text-ink-2">Skip setup? Your keys and install steps stay on your account page.</span>
          <div className="ml-auto flex gap-1.5">
            <Button variant="ghost" size="sm" onClick={() => setConfirm(false)}>
              Keep going
            </Button>
            <Button size="sm" loading={leaving} onClick={() => leave(true)}>
              Skip setup
            </Button>
          </div>
        </>
      ) : (
        <>
          <Button variant="ghost" size="sm" className="-ml-2 text-ink-2" onClick={() => setConfirm(true)}>
            Skip setup
          </Button>
          {right}
        </>
      )}
    </div>
  )
  const make = async () => {
    setMaking(true)
    setKeyError(null)
    const t = performance.now()
    const made = await api.make(deviceName()).catch(() => ({ error: 'Couldn’t make a key just now. Try again.' }))
    setMaking(false)
    if ('secret' in made && made.secret) {
      setSecret(made.secret)
      setMadeIn(Math.max(1, Math.round(performance.now() - t)))
      void api.answer('key', 'made').catch(() => {})
    } else setKeyError(made.error ?? 'Couldn’t make a key just now. Try again.')
  }
  const leave = (skipped: boolean) => {
    setLeaving(true)
    startTransition(async () => {
      await api.finish(skipped, skipped ? ['building', 'source', 'key', 'install'][step] : undefined).catch(() => {})
      if (!demo) router.refresh()
    })
  }

  const keyRow = secret ? { name: deviceName(), hint: secret.slice(-4), fresh: true } : existing ? { name: existing.name, hint: existing.hint, fresh: false } : null
  const done = [building !== null && typing !== 'building', source !== null && typing !== 'source', !!secret || !!existing, !!watch.item]
  const count = done.filter(Boolean).length
  const pick = firsts[start]
  const title = [
    [`Welcome to Pro, ${first}.`, 'Four taps and this account is set up for what you’re building.'],
    ['Good pick.', 'One quick one before your key.'],
    ['Now your key.', 'The shadcn CLI uses it to install Pro.'],
    watch.item ? [`You’re set up, ${first}.`, 'Your project, your key and your first install are on your account.'] : ['Last one.', `Your first install, picked for ${buildingSays(building, buildNote.trim())?.replace('Building ', '') ?? 'you'}.`],
  ][step]

  return (
    <div className="mx-auto max-w-[1120px] pb-16 pt-8 sm:pt-12">
      <div className="grid gap-6 lg:min-h-[580px] lg:grid-cols-[380px_minmax(0,1fr)] lg:gap-12">
        <div className="order-1 flex flex-col lg:order-none lg:justify-center lg:py-6">
          <div className="flex items-center gap-2.5">
            <DetentMark size={20} />
            <span className="text-[12px] text-ink-3">Welcome to Pro</span>
          </div>
          <AnimatePresence mode="wait" initial={false}>
            <motion.h1 key={`${step}-${!!watch.item}`} {...fade} className="mt-5 max-w-[360px] text-balance text-[20px] font-medium leading-[1.3] tracking-[-0.018em] text-ink">
              {title[0]} <span className="text-ink-3">{title[1]}</span>
            </motion.h1>
          </AnimatePresence>
          <div className="mt-5 flex items-center gap-3">
            <div className="flex gap-1" aria-hidden>
              {done.map((d, i) => (
                <span key={i} className="relative h-[3px] w-7 overflow-hidden rounded-full bg-[color-mix(in_oklch,var(--ink)_10%,transparent)]">
                  <motion.span className={`absolute inset-0 rounded-full ${d ? 'bg-ink' : 'bg-[var(--accent)]'}`} initial={false} animate={{ scaleX: d ? 1 : i === step ? 0.35 : 0 }} style={{ originX: 0 }} transition={{ duration: 0.4, ease: ease.out }} />
                </span>
              ))}
            </div>
            <button
              type="button"
              onClick={() => count && setList((v) => !v)}
              aria-expanded={count ? list : undefined}
              className={`ring-focus -mx-1 flex items-center gap-1 rounded-[6px] px-1 text-[12px] text-ink-3 ${count ? 'hover:text-ink' : 'cursor-default'}`}
            >
              {count} of 4 done
              {count > 0 && <CaretRight size={11} className={`transition-transform duration-200 ${list ? 'rotate-90' : ''}`} />}
            </button>
          </div>
          <AnimatePresence initial={false}>
            {list && (
              <motion.ul initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }} transition={{ duration: 0.2, ease: ease.out }} className="mt-2 overflow-hidden">
                {STEPS.map((label, i) =>
                  done[i] && i < 2 ? (
                    <li key={label}>
                      <button type="button" onClick={() => go(i)} className="ring-focus -mx-2 flex h-8 w-[calc(100%+16px)] items-center gap-2 rounded-[6px] px-2 text-left text-[12px] hover:bg-[color-mix(in_oklch,var(--ink)_4%,transparent)]">
                        <Check size={12} weight="bold" className="text-ok" />
                        <span className="text-ink-3">{label}</span>
                        <span className="ml-auto truncate text-ink-2">{i === 0 ? (building === 'other' && buildNote.trim()) || BUILDING.find((b) => b.id === building)?.label : source === 'skipped' ? 'Skipped' : (source === 'other' && sourceNote.trim()) || SOURCES.find((s) => s.id === source)?.label}</span>
                        <span className="text-[var(--accent-ink)]">Change</span>
                      </button>
                    </li>
                  ) : done[i] ? (
                    <li key={label} className="flex h-8 items-center gap-2 text-[12px]">
                      <Check size={12} weight="bold" className="text-ok" />
                      <span className="text-ink-3">{label}</span>
                    </li>
                  ) : null,
                )}
              </motion.ul>
            )}
          </AnimatePresence>

          <section aria-label={STEPS[step]} className="mt-6 rounded-[12px] bg-surface p-4 shadow-[0_0_0_0.5px_var(--line-strong),0_1px_2px_rgb(0_0_0/0.04),0_12px_32px_-16px_rgb(0_0_0/0.18)]">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div key={step} {...fade}>
              {step === 0 && (
                <>
                  <h2 className="text-[13px] font-medium tracking-[-0.006em] text-ink">What are you building?</h2>
                  <p className="mt-0.5 text-[12px] text-ink-3">Pick the closest. You can change it later.</p>
                  <div className="mt-3.5 flex flex-wrap gap-2">
                    {BUILDING.map((b) => (
                      <Chip key={b.id} icon={BUILD_ICON[b.id]} label={b.label} on={building === b.id} onPick={() => pickBuilding(b.id)} onPeek={(on) => setPeekBuild(on ? b.id : null)} />
                    ))}
                  </div>
                  {other('building')}
                  {footer()}
                </>
              )}
              {step === 1 && (
                <>
                  <h2 className="text-[13px] font-medium tracking-[-0.006em] text-ink">Where did you find Detent?</h2>
                  <p className="mt-0.5 text-[12px] text-ink-3">It tells me where to keep showing up.</p>
                  <div className="mt-3.5 flex flex-wrap gap-2">
                    {SOURCES.map((s) => (
                      <Chip key={s.id} icon={SOURCE_ICON[s.id]} label={s.label} on={source === s.id} onPick={() => pickSource(s.id)} onPeek={() => {}} />
                    ))}
                  </div>
                  {other('source')}
                  {footer(
                    <Button variant="ghost" size="sm" className="-mr-2" onClick={() => pickSource('skipped')}>
                      Skip question
                    </Button>,
                  )}
                </>
              )}
              {step === 2 && (
                <>
                  <h2 className="text-[13px] font-medium tracking-[-0.006em] text-ink">{secret ? 'Your key' : 'Make your key'}</h2>
                  {secret ? (
                    <>
                      <p className="mt-0.5 text-[12px] text-ink-3">Made in {madeIn} ms. Copy it now: after this, only the last four characters show.</p>
                      <code className="mt-3 block break-all rounded-[6px] bg-[color-mix(in_oklch,var(--ink)_4%,transparent)] px-3 py-2.5 font-mono text-[11.5px] leading-[1.6] text-ink" translate="no">
                        <span className="text-ink-3">DETENT_PRO_KEY=</span>
                        {secret}
                      </code>
                      <div className="mt-3.5 flex items-center justify-between gap-2">
                        <span className="text-[12px] text-ink-3">Goes in .env.local</span>
                        <div className="flex gap-2">
                          <CopyLine value={`DETENT_PRO_KEY=${secret}\n`} label="Copy" primary />
                          <Button size="md" onClick={() => after(2)}>
                            Next
                          </Button>
                        </div>
                      </div>
                    </>
                  ) : (
                    <>
                      <p className="mt-0.5 text-[12px] leading-[1.5] text-ink-3">
                        {existing ? `You already have ${keys.length === 1 ? 'a key' : `${keys.length} keys`}. Make one for this project, or use the one you have.` : 'One tap. It’s shown once, so you’ll copy it straight into .env.local.'}
                      </p>
                      {keyError && (
                        <p role="alert" className="mt-2 text-[12px] text-[var(--danger)]">
                          {keyError}
                        </p>
                      )}
                      <div className="mt-3.5 flex gap-2">
                        <Button variant="primary" size="md" lead={<Key size={14} />} loading={making} onClick={make} className="flex-1">
                          {existing ? 'Make a new key' : 'Make my key'}
                        </Button>
                        {existing && (
                          <Button size="md" onClick={() => after(2)}>
                            Use mine
                          </Button>
                        )}
                      </div>
                    </>
                  )}
                  {footer()}
                </>
              )}
              {step === 3 && (
                <>
                  {watch.item ? (
                    <>
                      <h2 className="flex items-center gap-1.5 text-[13px] font-medium tracking-[-0.006em] text-ink">
                        <Check size={13} weight="bold" className="text-ok" />
                        It’s in your project
                      </h2>
                      <p className="mt-0.5 text-[12px] leading-[1.5] text-ink-3">Your key worked and the first piece landed {ago(watch.at)}. What you set up here stays on your account.</p>
                      <div className="mt-3.5 flex justify-end">
                        <Button variant="primary" size="md" loading={leaving} onClick={() => leave(false)}>
                          Open my account
                        </Button>
                      </div>
                    </>
                  ) : (
                    <>
                  <h2 className="text-[13px] font-medium tracking-[-0.006em] text-ink">Install the {pick.name}</h2>
                  <p className="mt-0.5 text-[12px] leading-[1.5] text-ink-3">{pick.what}</p>
                  <div className="mt-3 flex gap-1 rounded-[6px] bg-[color-mix(in_oklch,var(--ink)_4%,transparent)] p-0.5 text-[12px]" role="tablist">
                    {(['prompt', 'command'] as const).map((t) => (
                      <button key={t} type="button" role="tab" aria-selected={tab === t} onClick={() => setTab(t)} className={`ring-focus h-6 flex-1 rounded-[4px] transition-colors duration-150 pointer-coarse:h-8 ${tab === t ? 'bg-surface text-ink shadow-[0_0_0_0.5px_var(--line-strong),0_1px_1px_rgb(0_0_0/0.04)]' : 'text-ink-3 hover:text-ink'}`}>
                        {t === 'prompt' ? 'Claude Code or Cursor' : 'Terminal'}
                      </button>
                    ))}
                  </div>
                  <pre className="mt-2 max-h-[104px] overflow-y-auto overscroll-contain whitespace-pre-wrap [scrollbar-width:thin] break-words rounded-[6px] bg-[color-mix(in_oklch,var(--ink)_4%,transparent)] px-3 py-2.5 font-mono text-[11.5px] leading-[1.6] text-ink-2" translate="no">
                    {tab === 'prompt' ? pick.prompt : `$ ${pick.command}`}
                  </pre>
                  <div className="mt-3 flex items-center justify-between gap-2">
                    <span className="text-[12px] text-ink-3">
                      Or start with{' '}
                      {(Object.keys(firsts) as Start[])
                        .filter((s) => s !== start)
                        .map((s, i) => (
                          <span key={s}>
                            {i > 0 && ' or '}
                            <button type="button" onClick={() => setStart(s)} className="ring-focus rounded-[4px] text-[var(--accent-ink)] hover:underline">
                              {firsts[s].name}
                            </button>
                          </span>
                        ))}
                    </span>
                    <CopyLine value={tab === 'prompt' ? pick.prompt : pick.command} label={tab === 'prompt' ? 'Copy prompt' : 'Copy'} primary onCopy={() => void api.answer('install', `copied_${tab}:${pick.id}`).catch(() => {})} />
                  </div>
                    <div className="-mx-4 -mb-4 mt-4 flex h-10 items-center justify-between px-4 shadow-[inset_0_0.5px_0_var(--line)]">
                      <span className="flex items-center gap-1.5 text-[12px] text-ink-3">
                        <Spinner size={11} />
                        {watch.used ? 'Your key just connected' : 'Watching for your first install'}
                      </span>
                      <button type="button" disabled={leaving} onClick={() => leave(false)} className="ring-focus rounded-[4px] text-[12px] text-ink-3 hover:text-ink">
                        I’ll do it later
                      </button>
                    </div>
                    </>
                  )}
                </>
              )}
            </motion.div>
          </AnimatePresence>
        </section>
        </div>

        <div className="relative order-2 overflow-hidden rounded-[14px] bg-[color-mix(in_oklch,var(--ink)_3.5%,transparent)] p-3 shadow-[inset_0_0_0_0.5px_var(--line)] sm:p-8 lg:order-none lg:min-h-[580px] lg:p-0">
          <p className="mb-3 flex items-center gap-1.5 text-[12px] text-ink-3 lg:absolute lg:left-10 lg:top-8 lg:mb-0">Your account, so far</p>
          <div className="lg:absolute lg:-bottom-px lg:left-10 lg:right-10 lg:top-[68px] lg:[&>div]:rounded-b-none">
            <Preview
              name={account.name || first}
              email={account.email}
              image={account.image}
              plan={plan}
              building={{ id: peekBuild ?? building, ghost: !!peekBuild && peekBuild !== building, note: peekBuild && peekBuild !== building ? '' : buildNote.trim() }}
              keyRow={keyRow}
              start={start}
              firsts={firsts}
              reached={step === 3 || reached >= 3 ? 3 : reached}
              watch={watch}
              step={step}
            />
          </div>
        </div>
      </div>
    </div>
  )
}
