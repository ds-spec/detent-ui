'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { AnimatePresence, motion } from 'motion/react'
import { Check, Copy } from '@/lab/icons'
import { PLANS, PRO_BLOCK_COUNT, PRO_COMPONENTS } from '@/catalog/pro'
import { TEMPLATES } from '@/catalog/templates'
import type { SourceFile } from '@/catalog/source'
import { BTN, useSideNew } from '../shell/side'
import { ProTag } from '../blocks/ProTag'
import { BuyTerms, PriceNow, SaleClock } from '../Promo'
import { track } from '../track'
import { useMe } from '../UserMenu'

const cache = new Map<string, Promise<SourceFile[]>>()
const load = (id: string) => {
  if (!cache.has(id)) cache.set(id, fetch(`/source/${id}`).then((r) => r.json()))
  return cache.get(id)!
}

export const warmSource = (id: string) => void load(id).catch(() => cache.delete(id))

export function Code({ id }: { id: string }) {
  const side = useSideNew()
  const [files, setFiles] = useState<SourceFile[] | null>(null)
  const [at, setAt] = useState(0)
  const [copied, setCopied] = useState(false)
  const t = useRef(0)

  const [seen, setSeen] = useState(id)
  if (seen !== id) {
    setSeen(id)
    setFiles(null)
    setAt(0)
  }
  useEffect(() => {
    let live = true
    load(id).then((f) => live && setFiles(f))
    return () => {
      live = false
    }
  }, [id])
  useEffect(() => () => clearTimeout(t.current), [])

  const file = files?.[at]
  if (files?.[0]?.teaser) return <Locked id={id} files={files} />
  const copy = async () => {
    if (!file) return
    try {
      await navigator.clipboard.writeText(file.code)
    } catch {
    }
    track('copy_code', { item: id, file: file.name })
    setCopied(true)
    clearTimeout(t.current)
    t.current = window.setTimeout(() => setCopied(false), 1500)
  }

  return (
    <div className="absolute inset-x-3 bottom-3 top-[68px] flex flex-col overflow-hidden rounded-[12px] bg-surface shadow-border">
      <div className="flex h-12 shrink-0 items-center gap-1 px-2.5 shadow-[inset_0_-1px_0_var(--line)]">
        {(files ?? []).map((f, i) => (
          <button
            key={`${i}-${f.name}`}
            type="button"
            onClick={() => setAt(i)}
            className={`ring-focus h-8 px-3 font-mono text-caption transition-colors duration-150 ${side ? 'rounded-[8px]' : 'rounded-full'} ${i === at ? (side ? BTN.plate : 'bg-card text-ink') : 'text-ink-3 hover:text-ink-2'}`}
          >
            {f.name}
          </button>
        ))}
        <span className="flex-1" />
        {file && <span className="tnum mr-2 font-mono text-caption text-ink-3">{file.lines} lines</span>}
        <button type="button" onClick={copy} disabled={!file} className={`ring-focus flex h-8 w-[84px] items-center justify-center gap-1.5 text-caption font-medium text-ink-2 transition-[background-color,color,transform] duration-150 hover:text-ink active:scale-[0.97] ${side ? 'rounded-[8px] hover:bg-[var(--shell-hover)]' : 'rounded-full hover:bg-card'}`}>
          <AnimatePresence initial={false} mode="popLayout">
            <motion.span key={copied ? 'y' : 'n'} className={`flex items-center gap-1.5 ${copied ? 'text-ok' : ''}`} initial={{ opacity: 0, y: 5 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -5 }} transition={{ duration: 0.16 }}>
              {copied ? <Check size={12} strokeWidth={2.6} /> : <Copy size={12} style={{ ['--icon-cutout' as string]: 'var(--surface)' }} />}
              {copied ? 'Copied' : 'Copy'}
            </motion.span>
          </AnimatePresence>
        </button>
      </div>
      <div className="code min-h-0 flex-1 overflow-auto px-2 py-4 font-mono text-footnote leading-5" style={{ scrollbarWidth: 'thin' }}>
        {file ? (
          <motion.div key={`${id}-${at}`} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.2 }} dangerouslySetInnerHTML={{ __html: file.html }} />
        ) : (
          <div className="flex flex-col gap-2.5 px-4 pt-1">
            {[62, 48, 74, 40, 66, 52, 30, 58].map((w, i) => (
              <span key={i} className="h-3 animate-pulse rounded-full bg-card" style={{ width: `${w}%` }} />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

function Locked({ id, files }: { id: string; files: SourceFile[] }) {
  const side = useSideNew()
  const plan = PLANS[0]
  const app = TEMPLATES.find((t) => t.form === 'app')
  const total = files.reduce((n, f) => n + f.lines, 0)
  /* The source here is the public teaser for everyone, so ask who's looking: an owner gets the way in, not a price.
     The card waits for the answer, so an owner never sees Buy flash first. */
  const me = useMe()
  const owns = me?.plan === 'pro' || me?.plan === 'all'
  return (
    <div className="absolute inset-x-3 bottom-3 top-[68px] flex flex-col overflow-hidden rounded-[12px] bg-surface shadow-border">
      <div className="flex h-12 shrink-0 items-center gap-1 px-2.5 shadow-[inset_0_-1px_0_var(--line)]">
        <div className="flex min-w-0 flex-1 items-center gap-1 overflow-hidden">
          {files.map((f, i) => (
            <span key={`${i}-${f.name}`} className={`flex h-8 shrink-0 items-center px-3 font-mono text-caption ${side ? 'rounded-[8px]' : 'rounded-full'} ${i === 0 ? (side ? BTN.plate : 'bg-card text-ink') : 'text-ink-3'}`}>
              {f.name}
            </span>
          ))}
        </div>
        <span className="tnum mr-2 shrink-0 font-mono text-caption text-ink-3">{total.toLocaleString('en-US')} lines</span>
      </div>
      <div className="relative min-h-0 flex-1 overflow-hidden">
        <div className="absolute inset-x-0 top-0 flex justify-center px-6 pt-[clamp(32px,9vh,96px)]">
          {me !== undefined && (
          <motion.div
            className="w-full max-w-[400px] rounded-[12px] bg-surface p-6 text-center shadow-modal"
            initial={{ opacity: 0, y: 10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.22, ease: [0.2, 0.9, 0.25, 1] }}
          >
            {owns ? <Owned id={id} side={side} /> : <>
            <ProTag />
            <p className="mt-4 text-title text-ink">This code is yours with Pro.</p>
            <p className="mx-auto mt-2 max-w-[320px] text-callout text-ink-3">
              {total.toLocaleString('en-US')} lines across {files.length === 1 ? 'one file' : `${files.length} files`}. Plus the full {app?.name ?? 'Detent'} workspace template, {PRO_BLOCK_COUNT} whole screens and {PRO_COMPONENTS.length} Pro components.
            </p>
            <SaleClock className="mt-4" />
            <div className="mt-3 flex flex-col gap-2 sm:flex-row sm:justify-center">
              <a href={plan.href} data-cta="code-lock" className={side ? `ring-focus flex h-10 items-center justify-center rounded-[6px] ${BTN.accent} px-5 text-footnote font-medium transition-[opacity,transform] duration-150 active:scale-[0.97]` : "ring-focus flex h-10 items-center justify-center rounded-full bg-ink px-5 text-footnote font-medium text-surface transition-[opacity,transform] duration-150 hover:opacity-90 active:scale-[0.97]"}>
                {plan.cta} · <PriceNow value={plan.price} /> once
              </a>
              <Link href="/pro" className={side ? `ring-focus flex h-10 items-center justify-center rounded-[6px] ${BTN.plate} px-5 text-footnote font-medium text-ink transition-[background-color,transform] duration-150 active:scale-[0.97]` : "ring-focus flex h-10 items-center justify-center rounded-full bg-surface-2 px-5 text-footnote font-medium text-ink transition-[background-color,transform] duration-150 hover:bg-card active:scale-[0.97]"}>
                What&rsquo;s in Pro
              </Link>
            </div>
            <BuyTerms className="mx-auto mt-4 max-w-[300px]" />
            </>}
          </motion.div>
          )}
        </div>
      </div>
    </div>
  )
}

/* What an owner sees in place of the price: the one line that puts this source in their project, and where to set
   the registry up if they haven't yet. */
function Owned({ id, side }: { id: string; side: boolean }) {
  const line = `npx shadcn add @detent-pro/${id}`
  const [copied, setCopied] = useState(false)
  const t = useRef(0)
  useEffect(() => () => clearTimeout(t.current), [])
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(line)
    } catch {}
    track('copy_install', { item: id, from: 'code-owner' })
    setCopied(true)
    clearTimeout(t.current)
    t.current = window.setTimeout(() => setCopied(false), 1500)
  }
  const second = side
    ? `ring-focus flex h-10 items-center justify-center rounded-[6px] ${BTN.plate} px-5 text-footnote font-medium text-ink transition-[background-color,transform] duration-150 active:scale-[0.97]`
    : 'ring-focus flex h-10 items-center justify-center rounded-full bg-surface-2 px-5 text-footnote font-medium text-ink transition-[background-color,transform] duration-150 hover:bg-card active:scale-[0.97]'
  return (
    <>
      <ProTag />
      <p className="mt-4 text-title text-ink">You own this.</p>
      <p className="mx-auto mt-2 max-w-[320px] text-callout text-ink-3">Install it with the shadcn CLI. The full source lands in your project.</p>
      <button
        type="button"
        onClick={copy}
        aria-label="Copy the install command"
        className="ring-focus group mt-5 flex min-h-10 w-full items-center gap-2 rounded-[6px] bg-surface-2 py-2 pl-3 pr-2 text-left transition-colors duration-150 hover:bg-card"
      >
        <span className="min-w-0 flex-1 font-mono text-caption text-ink-2">npx shadcn add <span className="whitespace-nowrap">@detent-pro/{id}</span></span>
        <span className={`flex w-[64px] shrink-0 items-center justify-end gap-1.5 text-caption font-medium ${copied ? 'text-ok' : 'text-ink-3 group-hover:text-ink'}`}>
          {copied ? <Check size={12} strokeWidth={2.6} /> : <Copy size={12} style={{ ['--icon-cutout' as string]: 'var(--surface-2)' }} />}
          {copied ? 'Copied' : 'Copy'}
        </span>
      </button>
      <div className="mt-3 flex flex-col gap-2 sm:flex-row sm:justify-center">
        <Link href="/pro#install" className={second}>
          Set up the registry
        </Link>
        <Link href="/account" className={second}>
          Your keys
        </Link>
      </div>
    </>
  )
}
