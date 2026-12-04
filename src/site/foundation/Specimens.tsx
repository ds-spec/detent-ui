'use client'

import { useEffect, useRef, useState } from 'react'
import type { CSSProperties, ReactNode } from 'react'
import { DECISIONS } from './data'

/** Re-reads a CSS custom property whenever the theme flips, so labels never lie. */
export function useVar(name: string) {
  const ref = useRef<HTMLSpanElement>(null)
  const [state, setState] = useState({ value: '', tick: 0 })
  useEffect(() => {
    const read = () => {
      if (ref.current) {
        const value = getComputedStyle(ref.current).getPropertyValue(name).trim()
        setState((s) => ({ value, tick: s.tick + 1 }))
      }
    }
    read()
    const mo = new MutationObserver(read)
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] })
    return () => mo.disconnect()
  }, [name])
  return [ref, state.value, state.tick] as const
}

export function PageHead({ title, line }: { title: string; line: string }) {
  return (
    <header className="mb-12">
      <h1 className="text-[28px] leading-[34px] font-normal tracking-[-0.03em] text-pretty text-ink">{title}</h1>
      <p className="mt-2 max-w-[560px] text-[15px] leading-[23px] text-ink-3">{line}</p>
    </header>
  )
}

export function Panel({ title, note, children }: { title: string; note?: ReactNode; children: ReactNode }) {
  return (
    <section className="mt-12 first:mt-0">
      <h2 className="text-[14px] font-medium text-ink">{title}</h2>
      {note && <p className="mt-1 max-w-[620px] text-[13px] leading-[20px] text-ink-3">{note}</p>}
      <div className="mt-4 overflow-hidden rounded-[12px] bg-surface shadow-border">{children}</div>
    </section>
  )
}

export function Row({ children, token, className = '' }: { children: ReactNode; token?: ReactNode; className?: string }) {
  return (
    <div className={`flex min-h-14 items-center justify-between gap-6 px-5 py-3 [&+&]:shadow-[inset_0_1px_0_var(--line)] ${className}`}>
      <div className="min-w-0">{children}</div>
      {token && <code className="shrink-0 text-right font-mono text-[11px] leading-[16px] text-ink-3">{token}</code>}
    </div>
  )
}

export function Mono({ children }: { children: ReactNode }) {
  return <code className="font-mono text-[11px] text-ink-3">{children}</code>
}

const hex = (rgb: string) => {
  const m = rgb.match(/[\d.]+/g)
  if (!m || m.length < 3) return rgb
  const [r, g, b, a] = m.map(Number)
  const h = '#' + [r, g, b].map((x) => Math.round(x).toString(16).padStart(2, '0')).join('')
  return a !== undefined && a < 1 ? `${h} · ${Math.round(a * 100)}%` : h
}

function Probe({ name, style, children, resolve }: { name: string; style: (v: string) => CSSProperties; children?: ReactNode; resolve?: boolean }) {
  const [ref, raw, tick] = useVar(name)
  const swatch = useRef<HTMLSpanElement>(null)
  const [resolved, setResolved] = useState('')
  useEffect(() => {
    if (resolve && swatch.current) setResolved(raw ? hex(getComputedStyle(swatch.current).backgroundColor) : '')
  }, [raw, resolve, tick])
  const value = resolve ? resolved || (raw ? '' : 'not defined') : raw || 'not defined'
  return (
    <span ref={ref} className="flex min-w-0 items-center gap-3">
      <span ref={swatch} className="size-9 shrink-0 rounded-[8px]" style={style(`var(${name})`)} />
      <span className="min-w-0">
        {children}
        <span className="block truncate font-mono text-[11px] text-ink-3" title={raw}>{value || ' '}</span>
      </span>
    </span>
  )
}

/** One token, shown on the site (:root) and inside the product (.pro-app) side by side. */
export function Pair({ name, label, kind = 'fill' }: { name: string; label: string; kind?: 'fill' | 'line' | 'shadow' }) {
  const style = (v: string): CSSProperties =>
    kind === 'line' ? { boxShadow: `inset 0 0 0 1px ${v}` } : kind === 'shadow' ? { boxShadow: v, background: 'var(--surface)' } : { background: v, boxShadow: 'inset 0 0 0 1px var(--line)' }
  return (
    <div className="grid grid-cols-[minmax(0,1fr)] gap-3 px-5 py-3 sm:grid-cols-[150px_minmax(0,1fr)_minmax(0,1fr)] sm:items-center [&+&]:shadow-[inset_0_1px_0_var(--line)]">
      <div>
        <p className="text-[13px] text-ink">{label}</p>
        <Mono>{name}</Mono>
      </div>
      <Probe name={name} style={style} resolve={kind === 'fill'}>
        <span className="block text-[12px] text-ink-2 sm:hidden">Site</span>
      </Probe>
      <div className="pro-app" style={{ background: 'transparent' }}>
        <Probe name={name} style={style} resolve={kind === 'fill'}>
          <span className="block text-[12px] text-ink-2 sm:hidden">Product</span>
        </Probe>
      </div>
    </div>
  )
}

export function PairHead() {
  return (
    <div className="hidden grid-cols-[150px_minmax(0,1fr)_minmax(0,1fr)] gap-3 bg-surface-2 px-5 py-2 text-[12px] text-ink-3 sm:grid">
      <span>Token</span>
      <span>Site</span>
      <span>Product (.pro-app)</span>
    </div>
  )
}

export function Decisions({ slug }: { slug: string }) {
  const list = DECISIONS[slug] ?? []
  if (!list.length) return null
  return (
    <Panel title="Open decisions" note="Yours to make. Each one gets marked locked here once you decide.">
      {list.map((d) => (
        <div key={d.q} className="px-5 py-4 [&+&]:shadow-[inset_0_1px_0_var(--line)]">
          <div className="flex items-baseline justify-between gap-6">
            <p className="text-[14px] text-ink">{d.q}</p>
            <span className={`shrink-0 font-mono text-[11px] uppercase tracking-[0.04em] ${d.status === 'locked' ? 'text-ink' : 'text-ink-3'}`}>{d.status}</span>
          </div>
          <p className="mt-1 max-w-[680px] text-[13px] leading-[20px] text-ink-3">{d.context}</p>
          {d.answer && <p className="mt-2 text-[13px] text-ink">{d.answer}</p>}
        </div>
      ))}
    </Panel>
  )
}
