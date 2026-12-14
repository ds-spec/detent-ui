'use client'

import { PLANS } from '@/catalog/pro'
import { Check } from '@/lab/icons'
import { RollingText } from '@/lab/ui/RollingText'
import { useRef, useState } from 'react'
import type { KeyboardEvent, PointerEvent, ReactNode } from 'react'
import { capture } from '@/site/tools/spring/Slider'
import { Input } from '@/ui/Input'
import { PriceNow } from '@/site/Promo'

const PRICE = PLANS[0].price

/** The line under every Get Pro button: what you pay, what you keep, and how to judge it first. */
export function BuyLine({ className = '' }: { className?: string }) {
  return (
    <p className={`text-[13px] leading-[1.5] text-ink-3 ${className}`}>
      <PriceNow value={PRICE} /> once · lifetime updates · try every Pro screen live first.
    </p>
  )
}

/* The founder math with their own numbers: how long a designer and a developer would take to build these screens,
   and what they cost an hour. Two pairs of bars show the gap and resize as the sliders move. 8-hour days, 5-day weeks.
   Pro isn't counted as free: it carries the price plus one developer day to wire the screens to your own data. */
const HOURS = 8
const WIRE = 1
const usd = (n: number) => `$${Math.round(n).toLocaleString('en-US')}`
const weeks = (d: number) => {
  const w = d / 5
  return `${Number.isInteger(w) ? w : w.toFixed(1)} ${w === 1 ? 'week' : 'weeks'}`
}
const TAKE = ['Every loading, streaming, error and empty state built', 'Takes your shadcn theme and dark mode', 'Every new screen, for life']

export function Calculator({ className = '' }: { className?: string }) {
  const [design, setDesign] = useState(10)
  const [build, setBuild] = useState(15)
  const [designRate, setDesignRate] = useState(75)
  const [buildRate, setBuildRate] = useState(100)
  const days = design + build
  const cost = design * HOURS * designRate + build * HOURS * buildRate
  const pro = PRICE + WIRE * HOURS * buildRate
  const saved = Math.max(0, cost - pro)
  const back = Math.max(0, days - WIRE)
  return (
    <div className={`overflow-hidden rounded-[12px] bg-[var(--surface)] shadow-[0_0_0_1px_var(--line)] ${className}`}>
      <div className="grid grid-cols-2 items-end gap-x-4 gap-y-6 p-6 sm:gap-x-8 sm:p-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)_150px_150px]">
        <div className="col-span-2 sm:col-span-1">
          <Range label="Designer time" value={design} min={0} max={40} onChange={setDesign} />
        </div>
        <div className="col-span-2 sm:col-span-1">
          <Range label="Developer time" value={build} min={0} max={60} onChange={setBuild} />
        </div>
        <Rate label="Designer rate" value={designRate} onChange={setDesignRate} />
        <Rate label="Developer rate" value={buildRate} onChange={setBuildRate} />
      </div>
      <div className="grid gap-x-12 gap-y-8 border-t border-[var(--line)] p-6 sm:p-8 lg:grid-cols-2">
        <Pair title="Cost" own={usd(cost)} proName="Detent Pro + a day to wire it in" pro={usd(pro)} ratio={cost > 0 ? pro / cost : 1} empty={cost === 0} />
        <Pair title="Time to ship" own={weeks(days)} proName="Detent Pro" pro="About a day" ratio={days > 0 ? WIRE / days : 1} empty={days === 0} />
      </div>
      <div className="flex flex-col gap-5 border-t border-[var(--line)] bg-[var(--surface-2)] p-6 sm:p-8 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <p className="text-[17px] leading-[1.45] tracking-[-0.012em] text-ink-3">
            You keep{' '}
            <span className="tnum text-ink">
              <RollingText text={usd(saved)} />
            </span>{' '}
            and ship{' '}
            <span className="tnum text-ink">
              {back} working days
            </span>{' '}
            sooner.
          </p>
          <ul className="mt-2.5 flex flex-wrap gap-x-5 gap-y-1.5">
            {TAKE.map((t) => (
              <li key={t} className="flex items-center gap-1.5 text-[13px] text-ink-3">
                <Check size={12} className="shrink-0 text-ink-2" />
                {t}
              </li>
            ))}
          </ul>
        </div>
        <a href={PLANS[0].href} data-cta="calculator" className="ring-focus flex h-10 shrink-0 items-center justify-center rounded-[6px] bg-ink px-5 text-[14px] font-medium text-surface transition-[opacity,transform] duration-150 hover:opacity-90 active:scale-[0.98]">
          Get Pro · <PriceNow value={PRICE} /> once
        </a>
      </div>
    </div>
  )
}

/* One measure, two bars: building it yourself in grey at full length, Pro in ink at its share of it. */
function Pair({ title, own, proName, pro, ratio, empty }: { title: string; own: ReactNode; proName: string; pro: ReactNode; ratio: number; empty: boolean }) {
  const bar = 'h-1.5 rounded-full transition-[width] duration-300 ease-out motion-reduce:transition-none'
  return (
    <div>
      <p className="text-[13px] text-ink-3">{title}</p>
      <div className="mt-4 flex flex-col gap-4">
        <div>
          <div className="flex items-baseline justify-between gap-4 text-[14px]">
            <span className="text-ink-3">Building it yourself</span>
            <span className="tnum text-ink-2">{own}</span>
          </div>
          <div className="mt-2 h-1.5 rounded-full bg-[var(--surface-2)]">
            <div className={`${bar} bg-[var(--line-strong)]`} style={{ width: empty ? '0%' : '100%' }} />
          </div>
        </div>
        <div>
          <div className="flex items-baseline justify-between gap-4 text-[14px]">
            <span className="text-ink">{proName}</span>
            <span className="tnum text-ink">{pro}</span>
          </div>
          <div className="mt-2 h-1.5 rounded-full bg-[var(--surface-2)]">
            <div className={`${bar} bg-ink`} style={{ width: `max(6px, ${Math.min(1, ratio) * 100}%)` }} />
          </div>
        </div>
      </div>
    </div>
  )
}

/* A days slider: the label and value on a line, a track with a knob under it. Drag it, or use the arrow keys. */
function Range({ label, value, min, max, onChange }: { label: string; value: number; min: number; max: number; onChange: (v: number) => void }) {
  const track = useRef<HTMLDivElement>(null)
  const clamp = (v: number) => Math.min(max, Math.max(min, Math.round(v)))
  const at = (value - min) / (max - min)
  const fromPointer = (e: PointerEvent) => {
    const r = track.current?.getBoundingClientRect()
    if (r) onChange(clamp(min + ((e.clientX - r.left) / r.width) * (max - min)))
  }
  const onKey = (e: KeyboardEvent) => {
    const big = e.shiftKey ? 5 : 1
    const next = e.key === 'ArrowRight' || e.key === 'ArrowUp' ? value + big : e.key === 'ArrowLeft' || e.key === 'ArrowDown' ? value - big : e.key === 'Home' ? min : e.key === 'End' ? max : null
    if (next === null) return
    e.preventDefault()
    onChange(clamp(next))
  }
  return (
    <div>
      <div className="flex items-baseline justify-between text-[14px]">
        <span className="text-ink">{label} (days)</span>
        <span className="tnum text-ink-3">{value}d</span>
      </div>
      <div
        ref={track}
        role="slider"
        tabIndex={0}
        aria-label={`${label} in days`}
        aria-valuemin={min}
        aria-valuemax={max}
        aria-valuenow={value}
        onKeyDown={onKey}
        onPointerDown={(e) => {
          capture(e.currentTarget, e.pointerId)
          fromPointer(e)
        }}
        onPointerMove={(e) => {
          if (e.currentTarget.hasPointerCapture(e.pointerId)) fromPointer(e)
        }}
        className="ring-focus group relative mt-2.5 flex h-6 cursor-pointer touch-none items-center rounded-[6px] pointer-coarse:h-10"
      >
        <span className="absolute inset-x-0 h-1.5 rounded-full bg-[var(--surface-3)]" />
        <span className="absolute left-0 h-1.5 rounded-full bg-ink" style={{ width: `${at * 100}%` }} />
        <span
          className="absolute size-[18px] -translate-x-1/2 rounded-full bg-[var(--surface)] shadow-[0_0_0_1.5px_var(--ink),0_1px_3px_rgba(0,0,0,0.15)] transition-transform duration-150 group-active:scale-110"
          style={{ left: `${at * 100}%` }}
        />
      </div>
    </div>
  )
}

function Rate({ label, value, onChange }: { label: string; value: number; onChange: (v: number) => void }) {
  return (
    <label className="block">
      <span className="text-[14px] text-ink">{label}</span>
      <Input
        className="mt-2"
        lead="$"
        trail={<span className="text-ink-3">/hr</span>}
        inputMode="numeric"
        value={String(value)}
        onChange={(e) => onChange(Math.min(1000, Number(e.target.value.replace(/[^0-9]/g, '')) || 0))}
      />
    </label>
  )
}
