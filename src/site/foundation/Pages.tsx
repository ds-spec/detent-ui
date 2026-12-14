'use client'

import { useState } from 'react'
import type { ReactNode } from 'react'
import { motion } from 'motion/react'
import { spring, dur } from '@/lab/lib/motion'
import { TOP_SIZES, WEIGHTS } from './data'
import { Mono, Pair, PairHead, Panel, Row, useVar } from './Specimens'
import { ButtonPage } from './primitives/ButtonPage'
import { InputPage } from './primitives/InputPage'
import { SegmentedPage, TabsPage } from './primitives/ChoicePages'
import { CheckboxPage, SwitchPage } from './primitives/TogglePages'
import { KbdPage, SpinnerPage, TooltipPage } from './primitives/HintPages'
import { DialogPage, MenuPage } from './primitives/SurfacePages'

function Philosophy() {
  return (
    <>
      <Panel title="The direction" note="From DESIGN_PHILOSOPHY.md.">
        <Row>
          <p className="text-[22px] leading-[28px] tracking-[-0.02em] text-ink">Quietly exceptional.</p>
          <p className="mt-1 text-[14px] text-ink-3">Restrained, product-oriented interfaces with exceptional attention to visual detail.</p>
        </Row>
      </Panel>
      <Panel title="Core principles">
        {[
          'Restraint over decoration.',
          'Composition over complexity.',
          'Typography over unnecessary visual elements.',
          'Intentional whitespace.',
          'Subtle but meaningful interactions.',
          'Strong visual hierarchy.',
          'Consistent design language.',
          'Distinctive component concepts.',
        ].map((p) => (
          <Row key={p}>
            <p className="text-[14px] text-ink">{p}</p>
          </Row>
        ))}
      </Panel>
      <Panel title="The thesis: everything settles into place" note="From CREATIVITY.md, 2026-11-13.">
        {[
          ['The one motion is the settle.', 'Provisional is grey and dashed; checked, the dash draws solid and the text firms to ink.'],
          ['Rail, not cards.', 'Events are a quiet label, a time and one plain sentence. Box only what you can act on.'],
          ['Type does the design.', '11 / 12 / 13 / 14 / 15, plus one display size. Grey comes from three ink steps only.'],
          ['Colour only on facts and state.', 'The orange is “where the work is right now”, and nothing else.'],
          ['Where does settling happen here?', 'That moment is each part’s signature. If there isn’t one, the part isn’t finished.'],
        ].map(([a, b]) => (
          <Row key={a}>
            <p className="text-[14px] text-ink">{a}</p>
            <p className="mt-0.5 text-[13px] leading-[20px] text-ink-3">{b}</p>
          </Row>
        ))}
      </Panel>
      <Panel title="Avoid">
        {['Generic AI-generated aesthetics.', 'Unnecessary gradients and glows.', 'Excessive rounded cards.', 'Decorative elements without purpose.', 'Repetitive component layouts.', 'Unnecessary visual complexity.'].map((p) => (
          <Row key={p}>
            <p className="text-[14px] text-ink-2">{p}</p>
          </Row>
        ))}
      </Panel>
    </>
  )
}

const INK: [string, string][] = [
  ['--ink', 'Ink'],
  ['--ink-2', 'Ink 2'],
  ['--ink-3', 'Ink 3'],
  ['--quiet', 'Quiet'],
  ['--line', 'Line'],
  ['--line-strong', 'Line strong'],
]

function InkText({ scope }: { scope: 'site' | 'product' }) {
  const body = (
    <div className="space-y-1 px-5 py-4" style={{ fontSize: 14, lineHeight: '20px' }}>
      <p className="text-ink">Cash runs out in Nov 2027.</p>
      <p className="text-ink-2">Forecast from 14 months of ledger data.</p>
      <p className="text-ink-3">Updated 2 min ago</p>
      <p className="text-quiet">Quiet: second clause of a display line</p>
    </div>
  )
  return (
    <div>
      <p className="bg-surface-2 px-5 py-2 text-[12px] text-ink-3">{scope === 'site' ? 'Site' : 'Product (.pro-app)'}</p>
      {scope === 'product' ? <div className="pro-app">{body}</div> : body}
    </div>
  )
}

function Colors() {
  return (
    <>
      <Panel title="Ink on real text" note="The same four lines in both palettes. Switch to dark to see how close Ink 2 and Ink 3 get.">
        <div className="grid sm:grid-cols-2 sm:[&>*+*]:shadow-[inset_1px_0_0_var(--line)]">
          <InkText scope="site" />
          <InkText scope="product" />
        </div>
      </Panel>
      <Panel title="Ink and lines">
        <PairHead />
        {INK.map(([n, l]) => (
          <Pair key={n} name={n} label={l} kind={n.startsWith('--line') ? 'line' : 'fill'} />
        ))}
      </Panel>
      <Panel title="Accent and the live colour" note="--signal is not defined anywhere. The status glyph falls back to #ff6a1f every time.">
        <PairHead />
        <Pair name="--accent" label="Accent" />
        <Pair name="--accent-ink" label="Accent ink" />
        <Pair name="--signal" label="Signal (orange)" />
        <Row token="PixelGlyph fallback">
          <span className="flex items-center gap-3">
            <span className="size-9 rounded-[8px]" style={{ background: '#ff6a1f' }} />
            <Mono>#ff6a1f</Mono>
          </span>
        </Row>
      </Panel>
      <Panel title="Semantic">
        <PairHead />
        {[
          ['--ok', 'Ok'],
          ['--warn', 'Warn'],
          ['--warn-ink', 'Warn ink'],
          ['--danger', 'Danger'],
        ].map(([n, l]) => (
          <Pair key={n} name={n} label={l} />
        ))}
      </Panel>
      <Panel title="AI spectrum" note="Five hues on the site. Inside the product, all of them become shades of the accent.">
        <PairHead />
        {['--ai-1', '--ai-2', '--ai-3', '--ai-4', '--ai-5'].map((n) => (
          <Pair key={n} name={n} label={n.replace('--ai-', 'AI ')} />
        ))}
      </Panel>
      <Panel title="Catalog family tints" note="Used for catalog tags only.">
        <PairHead />
        {['agents', 'data', 'inputs', 'feedback', 'essentials', 'marketing'].map((n) => (
          <Pair key={n} name={`--${n}`} label={n[0].toUpperCase() + n.slice(1)} />
        ))}
      </Panel>
    </>
  )
}

function Surfaces() {
  return (
    <>
      <Panel title="Core" note="The surfaces CREATIVITY.md names.">
        <PairHead />
        {[
          ['--bg', 'Background'],
          ['--surface', 'Surface'],
          ['--surface-2', 'Surface 2'],
          ['--surface-3', 'Surface 3'],
          ['--plate', 'Plate'],
          ['--card', 'Card'],
        ].map(([n, l]) => (
          <Pair key={n} name={n} label={l} />
        ))}
      </Panel>
      <Panel title="Site and shell surfaces" note="Added later for the site chrome and stages. Not in the doc.">
        <PairHead />
        {['ground', 'leaf', 'nav', 'paper', 'mount', 'bezel', 'well', 'shell', 'panel', 'sheet'].map((n) => (
          <Pair key={n} name={`--${n}`} label={n[0].toUpperCase() + n.slice(1)} />
        ))}
      </Panel>
    </>
  )
}

const RADII: [string, string][] = [
  ['--radius-chip', 'Chip'],
  ['--radius-control', 'Control'],
  ['--radius-row', 'Row'],
  ['--radius-menu', 'Menu'],
  ['--radius-card', 'Card'],
  ['--radius-panel', 'Panel'],
]

function RadiusBox({ name }: { name: string }) {
  const [ref, value] = useVar(name)
  return (
    <span ref={ref} className="flex flex-col items-start gap-2">
      <span className="h-16 w-24 bg-surface-2 shadow-[inset_0_0_0_1px_var(--line-strong)]" style={{ borderRadius: `var(${name})` }} />
      <Mono>{value}</Mono>
    </span>
  )
}

function Radius() {
  return (
    <Panel title="Corner scale" note="The doc asks for concentric radii: chip 6, control 10, row 14–16, card 22–26, panel 28.">
      <PairHead />
      {RADII.map(([n, l]) => (
        <div key={n} className="grid grid-cols-[minmax(0,1fr)] gap-3 px-5 py-4 sm:grid-cols-[150px_minmax(0,1fr)_minmax(0,1fr)] sm:items-center [&+&]:shadow-[inset_0_1px_0_var(--line)]">
          <div>
            <p className="text-[13px] text-ink">{l}</p>
            <Mono>{n}</Mono>
          </div>
          <RadiusBox name={n} />
          <div className="pro-app" style={{ background: 'transparent' }}>
            <RadiusBox name={n} />
          </div>
        </div>
      ))}
    </Panel>
  )
}

function Elevation() {
  return (
    <>
      <Panel title="Shadow tokens">
        <PairHead />
        {[
          ['--elev-border', 'Border'],
          ['--elev-raised', 'Raised'],
          ['--elev-float', 'Float'],
          ['--elev-modal', 'Modal'],
          ['--elev-field', 'Field'],
          ['--elev-field-error', 'Field error'],
        ].map(([n, l]) => (
          <Pair key={n} name={n} label={l} kind="shadow" />
        ))}
      </Panel>
      <Panel title="Site edges" note="Separate edge tokens used by the site chrome.">
        <PairHead />
        {[
          ['--panel-edge', 'Panel edge'],
          ['--leaf-edge', 'Leaf edge'],
          ['--card-edge', 'Card edge'],
          ['--card-lift', 'Card lift'],
        ].map(([n, l]) => (
          <Pair key={n} name={n} label={l} kind="shadow" />
        ))}
      </Panel>
    </>
  )
}

const SPRINGS = Object.entries(spring) as [keyof typeof spring, (typeof spring)[keyof typeof spring]][]

function Motion() {
  const [on, setOn] = useState(false)
  return (
    <>
      <Panel title="Springs" note="Every preset in lab/lib/motion.ts, moving the same distance. Press play to run them together.">
        <Row>
          <button type="button" onClick={() => setOn((v) => !v)} className="h-8 rounded-[8px] bg-ink px-3 text-[13px] font-medium text-bg transition-transform duration-150 active:scale-[0.97]">
            {on ? 'Back' : 'Play'}
          </button>
        </Row>
        {SPRINGS.map(([name, t]) => (
          <Row key={name} token={`spring.${name}`}>
            <div className="w-[min(420px,52vw)]">
              <div className="relative h-6 rounded-full bg-surface-2">
                <motion.span className="absolute top-1 left-1 size-4 rounded-full bg-ink" animate={{ x: on ? 'calc(min(420px, 52vw) - 24px)' : 0 }} transition={t} />
              </div>
            </div>
          </Row>
        ))}
      </Panel>
      <Panel title="Durations" note="dur in lab/lib/motion.ts. Ease out is cubic-bezier(0.2, 0.9, 0.25, 1).">
        {Object.entries(dur).map(([k, v]) => (
          <Row key={k} token={`dur.${k}`}>
            <p className="text-[14px] text-ink">
              {Math.round(v * 1000)}
              <span className="text-ink-3"> ms</span>
            </p>
          </Row>
        ))}
      </Panel>
      <Panel title="When to move" note="The frequency matrix from CREATIVITY.md.">
        {[
          ['Many times a minute', 'None. Instant.', 'Typing, keyboard navigation, ⌘K, menu open, row hover.'],
          ['Many times a day', 'Short, physical, 120–200ms.', 'Toggle, select, submit, tab switch.'],
          ['A few times a day', 'Choreographed, 200–400ms, springs.', 'A forecast bending, a card landing, a list reordering.'],
          ['Rarely', 'The full moment, up to ~900ms.', 'First run, milestone, 404, completing a big task.'],
        ].map(([a, b, c]) => (
          <Row key={a}>
            <p className="text-[14px] text-ink">
              {a}
              <span className="text-ink-3">: {b}</span>
            </p>
            <p className="mt-0.5 text-[13px] text-ink-3">{c}</p>
          </Row>
        ))}
      </Panel>
    </>
  )
}

function FontFamilies() {
  return (
    <Panel title="Families">
      <Row token="font-sans · Geist">
        <p className="text-[32px] leading-[38px] tracking-[-0.03em] text-ink">Cash runs out in Nov 2027</p>
        <p className="mt-1 text-[14px] text-ink-3">Aa Bb Cc 0123456789 −$187k/mo</p>
      </Row>
      <Row token="font-mono · Geist Mono">
        <p className="font-mono text-[20px] text-ink">CHK-418 · v4.18.2</p>
        <p className="mt-1 font-mono text-[11px] tracking-[0.04em] text-ink-3 uppercase">System voice only: labels, IDs, axes</p>
      </Row>
    </Panel>
  )
}

const NAMED: [string, string][] = [
  ['caption', 'text-caption'],
  ['footnote', 'text-footnote'],
  ['callout', 'text-callout'],
  ['body', 'text-body'],
  ['headline', 'text-headline'],
  ['lead', 'text-lead'],
  ['title', 'text-title'],
  ['large', 'text-large'],
  ['display', 'text-display'],
]

function SizeLabel({ name }: { name: string }) {
  const [ref, size] = useVar(`--text-${name}`)
  const [lhRef, lh] = useVar(`--text-${name}--line-height`)
  return (
    <span ref={ref}>
      <span ref={lhRef}>
        <Mono>
          {size}
          {lh ? ` / ${lh}` : ''}
        </Mono>
      </span>
    </span>
  )
}

function Scale() {
  const max = TOP_SIZES[0][1]
  return (
    <>
      <Panel title="Named sizes" note="The text-* tokens. The product redefines every name smaller.">
        <PairHead />
        {NAMED.map(([n, cls]) => (
          <div key={n} className="grid grid-cols-[minmax(0,1fr)] gap-3 px-5 py-3 sm:grid-cols-[150px_minmax(0,1fr)_minmax(0,1fr)] sm:items-baseline [&+&]:shadow-[inset_0_1px_0_var(--line)]">
            <Mono>text-{n}</Mono>
            <div className="min-w-0">
              <p className={`${cls} truncate text-ink`}>Refund rules</p>
              <SizeLabel name={n} />
            </div>
            <div className="pro-app min-w-0" style={{ background: 'transparent' }}>
              <p className={`${cls} truncate text-ink`}>Refund rules</p>
              <SizeLabel name={n} />
            </div>
          </div>
        ))}
      </Panel>
      <Panel title="Used in components" note="Hardcoded text-[Npx] sizes across src/, most used first. 87 distinct sizes in all.">
        {TOP_SIZES.map(([px, n]) => (
          <Row key={px} token={`${n.toLocaleString()} uses`}>
            <div className="flex items-baseline gap-4">
              <span className="w-12 shrink-0 font-mono text-[11px] text-ink-3">{px}px</span>
              <span className="truncate text-ink" style={{ fontSize: px, lineHeight: 1.25 }}>
                Refund rules
              </span>
            </div>
            <span className="mt-1 block h-px bg-ink-3" style={{ width: `${Math.max(2, (n / max) * 100)}%`, maxWidth: 240 }} />
          </Row>
        ))}
      </Panel>
      <Panel title="Unused tokens" note="Defined in globals.css, zero uses. Weight 600, which the doc rules out.">
        {[
          ['label-12 / 13 / 14', '12, 13, 14'],
          ['copy-13 / 14', '13, 14'],
          ['heading-16 / 20 / 24 / 32', '16, 20, 24, 32 at 600'],
        ].map(([a, b]) => (
          <Row key={a} token="0 uses">
            <p className="text-[14px] text-ink-2">
              text-{a}
              <span className="text-ink-3"> · {b}</span>
            </p>
          </Row>
        ))}
      </Panel>
    </>
  )
}

function Weights() {
  return (
    <Panel title="Weights in use" note="The doc: 400 for almost everything, 500 for button labels and the rare title, never 600+ inside components.">
      {WEIGHTS.map(([w, cls, n]) => (
        <Row key={w} token={`${cls} · ${n.toLocaleString()} uses`}>
          <p className="text-[20px] tracking-[-0.02em] text-ink" style={{ fontWeight: w }}>
            Payment methods <span className="font-mono text-[11px] font-normal text-ink-3">{w}</span>
          </p>
        </Row>
      ))}
    </Panel>
  )
}

function Labels() {
  return (
    <Panel title="Mono labels" note="Doc: Geist Mono 10–11px, uppercase, +0.04em, ink-3.">
      {[
        [10, '0.04em'],
        [10.5, '0.04em'],
        [11, '0.04em'],
        [11, '0.06em'],
        [11, '0.08em'],
      ].map(([s, t]) => (
        <Row key={`${s}${t}`} token={`${s}px · ${t}`}>
          <p className="font-mono text-ink-3 uppercase" style={{ fontSize: s as number, letterSpacing: t as string }}>
            Verified · INV-2041 · 14:02
          </p>
        </Row>
      ))}
    </Panel>
  )
}

export const BODIES: Record<string, () => ReactNode> = {
  philosophy: Philosophy,
  colors: Colors,
  surfaces: Surfaces,
  radius: Radius,
  elevation: Elevation,
  motion: Motion,
  'font-families': FontFamilies,
  scale: Scale,
  weights: Weights,
  labels: Labels,
  button: ButtonPage,
  input: InputPage,
  segmented: SegmentedPage,
  tabs: TabsPage,
  switch: SwitchPage,
  checkbox: CheckboxPage,
  kbd: KbdPage,
  tooltip: TooltipPage,
  spinner: SpinnerPage,
  menu: MenuPage,
  dialog: DialogPage,
}
