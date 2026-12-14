'use client'

import type { CSSProperties, ReactNode } from 'react'

/** The parts every primitive page is built from, so the pages read as one system. */

export const row = '[&+&]:shadow-[inset_0_1px_0_var(--line)]'

export function Section({ title, note, children, bare = false }: { title: string; note?: ReactNode; children: ReactNode; bare?: boolean }) {
  return (
    <section className="mt-14 first:mt-0">
      <h2 className="text-[14px] font-medium text-ink">{title}</h2>
      {note && <p className="mt-1 max-w-[620px] text-[13px] leading-[20px] text-ink-3">{note}</p>}
      {bare ? <div className="mt-4">{children}</div> : <div className="mt-4 overflow-hidden rounded-[8px] bg-surface shadow-border">{children}</div>}
    </section>
  )
}

export function Mono({ children }: { children: ReactNode }) {
  return <span className="font-mono text-[11px] text-ink-3">{children}</span>
}

/** A specimen on the left, its name and when to use it on the right. */
export function Uses({ items }: { items: { el: ReactNode; name: string; when: string; spec?: string }[] }) {
  return (
    <>
      {items.map((it) => (
        <div key={it.name} className={`grid grid-cols-[minmax(0,1fr)] items-center gap-3 px-5 py-4 sm:grid-cols-[220px_120px_minmax(0,1fr)_auto] sm:gap-4 ${row}`}>
          <span className="flex min-w-0 items-center">{it.el}</span>
          <span className="text-[13px] text-ink">{it.name}</span>
          <span className="text-[13px] leading-[20px] text-ink-3">{it.when}</span>
          {it.spec ? <Mono>{it.spec}</Mono> : <span />}
        </div>
      ))}
    </>
  )
}

/** Rows of variants against columns of pinned states. */
export function States<R extends string>({ rows, states, first = 96, min = 640, cell = 64, render }: { rows: R[]; states: string[]; first?: number; min?: number; cell?: number; render: (row: R, state: string) => ReactNode }) {
  const cols: CSSProperties = { gridTemplateColumns: `${first}px repeat(${states.length}, minmax(${cell}px, 1fr))` }
  return (
    <div className="overflow-x-auto">
      <div style={{ minWidth: min }}>
        <div style={cols} className="grid bg-surface-2 px-5 py-2 text-[12px] text-ink-3">
          <span />
          {states.map((s) => (
            <span key={s}>{s}</span>
          ))}
        </div>
        {rows.map((r) => (
          <div key={r} style={cols} className={`grid items-center px-5 py-4 ${row}`}>
            <span className="text-[13px] text-ink-2 capitalize">{r}</span>
            {states.map((s) => (
              <span key={s} className="flex min-w-0 items-center pr-3">
                {render(r, s)}
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}

/** For primitives with one variant: each pinned state in its own cell, wrapping on narrow screens. */
export function StateGrid({ states, cols = 4, render }: { states: string[]; cols?: 3 | 4; render: (state: string) => ReactNode }) {
  return (
    <div className={`grid grid-cols-2 gap-px bg-[var(--line)] ${cols === 4 ? 'sm:grid-cols-4' : 'sm:grid-cols-3'}`}>
      {states.map((s) => (
        <div key={s} className="flex min-h-[112px] flex-col justify-between gap-4 bg-surface px-5 py-4">
          <span className="text-[12px] text-ink-3">{s}</span>
          <span className="flex min-w-0 items-center">{render(s)}</span>
        </div>
      ))}
      {Array.from({ length: (cols - (states.length % cols)) % cols }, (_, i) => (
        <div key={`pad-${i}`} className="hidden bg-surface sm:block" />
      ))}
    </div>
  )
}

export function Rules({ items }: { items: [string, string][] }) {
  return (
    <Section title="Rules">
      {items.map(([a, b], i) => (
        <div key={a} className={`grid grid-cols-[28px_minmax(0,1fr)] px-5 py-4 ${row}`}>
          <Mono>{String(i + 1).padStart(2, '0')}</Mono>
          <span>
            <span className="block text-[14px] text-ink">{a}</span>
            <span className="mt-0.5 block text-[13px] leading-[20px] text-ink-3">{b}</span>
          </span>
        </div>
      ))}
    </Section>
  )
}

export function Tokens({ items }: { items: [string, string][] }) {
  return (
    <Section title="Tokens">
      {items.map(([k, v]) => (
        <div key={k} className={`grid grid-cols-[120px_minmax(0,1fr)] items-baseline gap-4 px-5 py-3 ${row}`}>
          <span className="text-[13px] text-ink-2">{k}</span>
          <span className="font-mono text-[12px] text-ink">{v}</span>
        </div>
      ))}
    </Section>
  )
}
