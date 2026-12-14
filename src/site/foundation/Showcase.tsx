'use client'

import Link from 'next/link'
import type { ReactNode } from 'react'
import { ArrowUpRight, Search } from '@/lab/icons'
import { Button } from '@/ui/Button'
import { Input } from '@/ui/Input'
import { Segmented, Tabs } from '@/ui/Choice'
import { Checkbox, Switch } from '@/ui/Toggle'
import { Bubble, Kbd, Spinner } from '@/ui/Hint'
import { MenuPanel } from '@/ui/Surface'
import { GROUPS } from './data'

/**
 * The Foundation's front page: every primitive, rendered for real on one wall of hairline tiles.
 * Each tile opens its page. Specimens are inert here (no focus, no pointer), so a tile is one link.
 */

const noop = () => {}

const TILES: { slug: string; name: string; wide?: boolean; tall?: boolean; el: ReactNode }[] = [
  {
    slug: 'button',
    name: 'Button',
    wide: true,
    el: (
      <span className="flex items-center gap-2">
        <Button variant="ghost">Cancel</Button>
        <Button>Save draft</Button>
        <Button variant="primary" hint="⌘↵">
          Deploy
        </Button>
      </span>
    ),
  },
  { slug: 'input', name: 'Input', el: <Input lead={<Search size={14} strokeWidth={2.2} />} placeholder="Search runs" className="w-[200px]" aria-label="Search runs" /> },
  {
    slug: 'segmented',
    name: 'Segmented',
    el: (
      <Segmented
        label="Range"
        value="week"
        onChange={noop}
        options={[
          { value: 'day', label: 'Day' },
          { value: 'week', label: 'Week' },
          { value: 'month', label: 'Month' },
        ]}
      />
    ),
  },
  {
    slug: 'tabs',
    name: 'Tabs',
    el: (
      <Tabs
        label="Agent"
        value="runs"
        onChange={noop}
        options={[
          { value: 'overview', label: 'Overview' },
          { value: 'runs', label: 'Runs', count: 128 },
          { value: 'evals', label: 'Evals', count: 6 },
        ]}
      />
    ),
  },
  {
    slug: 'menu',
    name: 'Menu',
    tall: true,
    el: (
      <MenuPanel
        active={1}
        entries={[
          { label: 'Rerun', shortcut: 'R' },
          { label: 'Edit prompt', shortcut: 'E' },
          { label: 'Copy run ID', shortcut: '⌘C' },
          { kind: 'sep' },
          { label: 'Delete run', shortcut: '⌘⌫', danger: true },
        ]}
      />
    ),
  },
  {
    slug: 'switch',
    name: 'Switch',
    el: (
      <span className="flex items-center gap-3">
        <Switch checked={false} label="Off" />
        <Switch checked label="On" />
      </span>
    ),
  },
  {
    slug: 'checkbox',
    name: 'Checkbox',
    el: (
      <span className="flex flex-col gap-2.5">
        <Checkbox checked label="Web search" />
        <Checkbox checked={false} label="Run code" />
      </span>
    ),
  },
  {
    slug: 'tooltip',
    name: 'Tooltip',
    wide: true,
    el: (
      <Bubble shortcut={['⌘', 'C']}>Copy run ID</Bubble>
    ),
  },
  { slug: 'kbd', name: 'Kbd', el: <Kbd keys={['⇧', '⌘', 'P']} /> },
  {
    slug: 'spinner',
    name: 'Spinner',
    el: (
      <span className="f-ui flex items-center gap-2 text-[13px] text-ink-2">
        <Spinner size={14} /> Indexing 1,204 files
      </span>
    ),
  },
  {
    slug: 'dialog',
    name: 'Dialog',
    wide: true,
    el: (
      <span className="f-ui w-[300px] rounded-[12px] bg-surface p-4 text-left shadow-[0_0_0_0.5px_rgb(0_0_0/0.1),0_12px_32px_-12px_rgb(0_0_0/0.2)] dark:bg-surface-2 dark:shadow-[inset_0_0_0_0.5px_rgb(255_255_255/0.1),0_12px_32px_-12px_rgb(0_0_0/0.6)]">
        <span className="block text-[14px] leading-5 font-medium tracking-[-0.009em] text-ink">Delete Support triage?</span>
        <span className="mt-1 block text-[12px] leading-4 text-ink-2">Its 128 runs go with it. This can’t be undone.</span>
        <span className="mt-3 flex justify-end gap-1.5">
          <Button size="sm">Cancel</Button>
          <Button size="sm" variant="danger">
            Delete agent
          </Button>
        </span>
      </span>
    ),
  },
]

function Tile({ slug, name, wide, tall, children }: { slug: string; name: string; wide?: boolean; tall?: boolean; children: ReactNode }) {
  return (
    <Link
      href={`/foundation/${slug}`}
      className={`group/tile relative flex min-h-[188px] flex-col bg-surface outline-none focus-visible:z-10 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[var(--accent)] ${wide ? 'sm:col-span-2' : ''} ${tall ? 'sm:row-span-2' : ''}`}
    >
      {/* inert: specimens show, but the tile is the only thing to press */}
      <span inert className="pointer-events-none flex flex-1 items-center justify-center px-6 pt-8 pb-2">
        {children}
      </span>
      <span className="flex items-center justify-between px-4 pb-3 text-[12px]">
        <span className="text-ink-3 transition-colors duration-150 group-hover/tile:text-ink">{name}</span>
        <ArrowUpRight size={12} strokeWidth={2.2} className="text-ink-3 opacity-0 transition-opacity duration-150 group-hover/tile:opacity-100" />
      </span>
    </Link>
  )
}

export function Showcase() {
  const foundations = GROUPS.filter((g) => g.name !== 'Primitives')
  return (
    <>
      <header className="mb-10">
        <h1 className="text-[28px] leading-[34px] font-normal tracking-[-0.03em] text-ink">Detent Foundation</h1>
        <p className="mt-2 max-w-[560px] text-[15px] leading-[23px] text-ink-3">
          The primitives every Detent screen is built from, and the type, colour and motion under them. Each one is drawn with every state and the rules for using it.
        </p>
      </header>

      <div className="grid grid-cols-1 gap-px overflow-hidden rounded-[12px] bg-[var(--line)] shadow-border sm:auto-rows-[188px] sm:grid-cols-3 sm:grid-flow-dense">
        {TILES.map((t) => (
          <Tile key={t.slug} slug={t.slug} name={t.name} wide={t.wide} tall={t.tall}>
            {t.el}
          </Tile>
        ))}
      </div>

      <div className="mt-14 grid grid-cols-1 gap-10 sm:grid-cols-2">
        {foundations.map((g) => (
          <section key={g.name}>
            <h2 className="text-[13px] text-ink-3">{g.name}</h2>
            <ul className="mt-3">
              {g.pages.map((p) => (
                <li key={p.slug} className="[&+&]:shadow-[inset_0_1px_0_var(--line)]">
                  <Link href={`/foundation/${p.slug}`} className="group/row flex items-baseline justify-between gap-4 py-2.5 outline-none focus-visible:underline">
                    <span className="text-[14px] text-ink">{p.title}</span>
                    <span className="truncate text-[12px] text-ink-3 transition-colors group-hover/row:text-ink-2">{p.line}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </>
  )
}
