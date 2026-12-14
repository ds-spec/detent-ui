'use client'

import { track } from '@/site/track'
import { memo, useEffect, useLayoutEffect, useRef, useState } from 'react'
import type { ComponentType, ReactNode } from 'react'
import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { AnimatePresence, animate, motion } from 'motion/react'
import type { AnimationPlaybackControls } from 'motion/react'
import { ArrowLeft, ArrowRight, Check, Close, Copy, Expand, Layers, Moon, Node, Note, Refresh, Sun } from '@/lab/icons'
import { useTheme } from '@/lab/lib/hooks'
import { tap } from '@/lab/lib/feel'
import { RollingText } from '@/lab/ui/RollingText'
import { BLOCK_VIEWS } from '@pro'
import { BLOCKS, BLOCK_GROUPS, BLOCK_ORDER, KINDS, propsOf } from '@/catalog/blocks'
import type { Block } from '@/catalog/blocks'
import { Kbd } from '@/lab/ui/Kbd'
import { Hover } from '@/lab/ui/Hover'
import { Code } from '../browser/Code'
import { Modes, Tool } from '../exhibit/Exhibit'
import { Install } from '../Install'
import { PropRows, PropsSection } from '../PropsTable'
import { isProBlock } from '@/catalog/pro'
import { FreeTag, ProTag } from './ProTag'
import { Rail } from '../exhibit/Rail'
import { Pager } from '../shell/Pager'
import { Shell, Trail } from '../shell/Shell'
import { useWant } from '../shell/want'
import type { RailGroup } from '../exhibit/Rail'
import { Backdrop, Window } from './Studio'
import { DeviceStage } from './DeviceStage'
import { useSideNew } from '../shell/side'
import { BlockPiece, MoreLike } from '../library/Library'
import { wellOf } from '../wells'
import { ProPitch } from '../ProPitch'
import { statesOf } from '@/catalog/states'
import { usePinnedState } from '../pinned'
import { States } from './States'
import { articleOf, type BlockArticle } from '@/catalog/block-articles'

const DETENTS = [
  { w: 390, name: 'Phone' },
  { w: 768, name: 'Tablet' },
  { w: 1024, name: 'Laptop' },
]
const MIN = 340
const SNAP = 14
const settle = { type: 'spring', stiffness: 460, damping: 44 } as const

const movesTo = (go: (id: string) => void, id: string) => (e: React.MouseEvent) => {
  if (e.metaKey || e.ctrlKey || e.shiftKey || e.button) return
  e.preventDefault()
  go(id)
}

const KIND_LOOK = { app: { icon: <Layers size={12} />, color: 'var(--data)' }, flow: { icon: <Node size={12} />, color: 'var(--agents)' }, section: { icon: <Note size={12} />, color: 'var(--marketing)' } } as const
const RAIL: RailGroup[] = BLOCK_GROUPS.filter((g) => g.items.length).map((g) => ({ id: g.k, name: `${KINDS[g.k]}s`, ...KIND_LOOK[g.k], items: g.items.map((b) => ({ id: b.id, name: b.name, line: b.short, pro: isProBlock(b.id), free: !isProBlock(b.id) })) }))

const peekBlock = (id: string, onReady: () => void) => (
  <div className="absolute inset-0" style={{ background: wellOf('blue') }}>
    <BlockPiece id={id} onReady={onReady} />
  </div>
)

export function BlockExhibit({ children }: { children: ReactNode }) {
  const router = useRouter()
  const { id, go } = useWant(usePathname().split('/')[2] ?? '', '/blocks')
  const b = BLOCKS.find((x) => x.id === id)
  const at = b ? BLOCK_ORDER.indexOf(b) : -1
  const prev = BLOCK_ORDER[(at - 1 + BLOCK_ORDER.length) % BLOCK_ORDER.length].id
  const next = BLOCK_ORDER[(at + 1) % BLOCK_ORDER.length].id
  useEffect(() => {
    router.prefetch(`/blocks/${next}`)
    router.prefetch(`/blocks/${prev}`)
  }, [router, next, prev])
  if (!b) return children
  return (
    <Shell bare list={<Rail label="Blocks" groups={RAIL} current={b.id} onPick={go} preview={peekBlock} />} bar={<Trail steps={['Blocks', `${KINDS[b.kind]}s`, b.name]} />}>
      <BlockViewer key={b.id} b={b} go={go} />
      <div className="mx-auto max-w-[1280px] px-4 pb-24 sm:px-8">
        <MoreLike key={`more-${b.id}`} shelf="blocks" id={b.id} />
      </div>
      {children}
    </Shell>
  )
}

function BlockViewer({ b, go }: { b: Block; go: (id: string) => void }) {
  const at = BLOCK_ORDER.indexOf(b)
  const [mode, setMode] = useState<'preview' | 'code'>('preview')
  const [run, setRun] = useState(0)
  const [present, setPresent] = useState(false)
  const page = useTheme()
  const [stageTheme, setStageTheme] = useState<'light' | 'dark' | null>(null)
  const shown = stageTheme ?? page
  const side = useSideNew()
  const article = articleOf(b.id)

  useEffect(() => {
    if (!present) return
    const on = (e: KeyboardEvent) => e.key === 'Escape' && setPresent(false)
    window.addEventListener('keydown', on)
    return () => window.removeEventListener('keydown', on)
  }, [present])

  const prev = BLOCK_ORDER[(at - 1 + BLOCK_ORDER.length) % BLOCK_ORDER.length]
  const next = BLOCK_ORDER[(at + 1) % BLOCK_ORDER.length]

  useEffect(() => {
    const on = (e: KeyboardEvent) => {
      if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.altKey || e.shiftKey || present) return
      if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return
      const t = e.target as HTMLElement
      if (t.closest?.('input, textarea, select, [contenteditable], [role="slider"], [role="radiogroup"], [role="listbox"], [data-desk]')) return
      go((e.key === 'ArrowLeft' ? prev : next).id)
    }
    window.addEventListener('keydown', on)
    return () => window.removeEventListener('keydown', on)
  }, [go, prev, next, present])

  if (side)
    return (
      <main className="mx-auto max-w-[1280px] px-4 pb-24 sm:px-8 lg:pb-16">
        <header className="flex flex-col gap-4 pt-7 lg:flex-row lg:items-center lg:justify-between lg:gap-8">
          <div className="min-w-0">
            <p className="mb-2 flex items-center gap-2 text-[13px] text-ink-3">
              {article && <span className="text-ink-2">{b.name}</span>}
              {KINDS[b.kind]}
              {isProBlock(b.id) && <ProTag />}
            </p>
            <h1 className="text-[clamp(32px,3.8vw,48px)] font-normal leading-[1.08] tracking-[-0.045em] text-ink">{article?.heading ?? b.name}</h1>
            {article && <p className="mt-3 max-w-[620px] text-[15px] leading-[1.6] text-ink-3">{article.answer}</p>}
          </div>
          <div className="min-w-0 lg:w-[480px]">
            <Install id={b.id} free={!isProBlock(b.id)} bare />
          </div>
        </header>
        <DeviceStage
          title={b.window}
          chrome={b.chrome}
          mode={mode}
          setMode={setMode}
          pro={isProBlock(b.id)}
          theme={shown}
          onReplay={() => setRun((r) => r + 1)}
          onFull={() => {
            track('open_full', { item: b.id })
            window.open(`/full/blocks/${b.id}`, '_blank', 'noopener')
          }}
          run={run}
          view={<Live id={b.id} />}
          code={<Code id={b.id} />}
        />
        <States id={b.id} className="mt-3" />
        {article && <Article id={b.id} a={article} />}
        {present && <Desk title={b.window} chrome={b.chrome} run={run} mode={mode} theme={stageTheme} present onExit={() => setPresent(false)} view={<Live id={b.id} />} code={<Code id={b.id} />} />}
        <ProPitch id={b.id} shelf="blocks" />
        <Props b={b} />
        <nav aria-label="More blocks" className="mt-28 grid grid-cols-1 gap-3 sm:grid-cols-2">
          <Neighbour b={prev} dir="prev" go={go} />
          <Neighbour b={next} dir="next" go={go} />
        </nav>
        {!present && <Pager prev={{ name: prev.name, href: prev.id }} next={{ name: next.name, href: next.id }} onPick={go} />}
      </main>
    )

  return (
    <main className="mx-auto max-w-[1280px] px-4 pb-24 sm:px-8 lg:pb-16">
      <header className="pt-8 sm:pt-10">
        <div className="flex flex-wrap items-center gap-2.5">
          {article && <span className="text-[13px] text-ink">{b.name}</span>}
          <span className="text-[13px] text-ink-2">{KINDS[b.kind]}</span>
          {isProBlock(b.id) ? <ProTag /> : <FreeTag />}
          <span className="lg:hidden">
            <Switcher current={b.id} prev={prev} next={next} go={go} />
          </span>
        </div>
        <div className="mt-5 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div className="min-w-0">
            <h1 className="text-[clamp(36px,4vw,56px)] font-normal leading-[1.04] tracking-[-0.05em] text-ink">{article?.heading ?? b.name}</h1>
            {article && <p className="mt-4 max-w-[620px] text-[15px] leading-[1.6] text-ink-3">{article.answer}</p>}
          </div>
          <div className="w-full shrink-0 sm:w-[400px] lg:w-[460px]">
            <Install id={b.id} free={!isProBlock(b.id)} />
          </div>
        </div>
      </header>

      <div className="relative mt-8">
        <div className="mb-3 flex items-center justify-between">
          <span className="flex rounded-full bg-surface-2 p-1">
            <Modes mode={mode} setMode={setMode} pro={isProBlock(b.id)} />
          </span>
          <span className="flex items-center gap-0.5">
            <Tool label="Replay" onClick={() => setRun((r) => r + 1)}>
              <motion.span key={run} className="flex" initial={{ rotate: -180 }} animate={{ rotate: 0 }} transition={{ type: 'spring', stiffness: 300, damping: 22 }}>
                <Refresh size={16} />
              </motion.span>
            </Tool>
            <Tool label={shown === 'dark' ? 'View in light' : 'View in dark'} onClick={() => setStageTheme(stageTheme ? null : page === 'dark' ? 'light' : 'dark')}>
              {shown === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
            </Tool>
            <Tool className="hidden sm:block" label="Full screen" keys="Esc" onClick={() => setPresent(true)}>
              <Expand size={16} />
            </Tool>
          </span>
        </div>
        <Desk grow={b.kind === 'section'} title={b.window} chrome={b.chrome} run={run} mode={mode} theme={stageTheme} present={present} onExit={() => setPresent(false)} view={<Live id={b.id} />} code={<Code id={b.id} />} />
        <States id={b.id} className="mt-3" />
      </div>

      {article && <Article id={b.id} a={article} />}

      <ProPitch id={b.id} shelf="blocks" />

      <Props b={b} />

      <nav aria-label="More blocks" className="mt-28 grid grid-cols-1 gap-3 sm:grid-cols-2">
        <Neighbour b={prev} dir="prev" go={go} />
        <Neighbour b={next} dir="next" go={go} />
      </nav>
      {!present && <Pager prev={{ name: prev.name, href: prev.id }} next={{ name: next.name, href: next.id }} onPick={go} />}
    </main>
  )
}

/** `code` and [links](/path) inside a line of article text. */
function Inline({ text }: { text: string }) {
  const parts = text.split(/(`[^`]+`|\[[^\]]+\]\([^)]+\))/g)
  return (
    <>
      {parts.map((p, i) => {
        if (p.startsWith('`') && p.endsWith('`')) return <code key={i} className="font-mono text-[13.5px] text-ink-2">{p.slice(1, -1)}</code>
        const link = p.match(/^\[([^\]]+)\]\(([^)]+)\)$/)
        if (link)
          return (
            <Link key={i} href={link[2]} className="ring-focus rounded-[4px] text-ink-2 underline decoration-[var(--line-strong)] underline-offset-[3px] transition-colors hover:text-ink hover:decoration-ink">
              {link[1]}
            </Link>
          )
        return p
      })}
    </>
  )
}

/** The long read under the demo: what it draws, its states, how to wire it, and questions. One reading column. */
function Article({ id, a }: { id: string; a: BlockArticle }) {
  return (
    <article className="mt-20 max-w-[680px] sm:mt-28">
      {a.sections.map((s) => (
        <section key={s.id} id={s.id} aria-labelledby={`${s.id}-h`} className="mt-16 scroll-mt-28 first:mt-0">
          <h2 id={`${s.id}-h`} className="text-[19px] font-medium tracking-[-0.02em] text-ink">
            {s.title}
          </h2>
          {s.body.map((p, i) => (
            <p key={i} className="mt-2 text-[15px] leading-[1.65] text-ink-3">
              <Inline text={p} />
            </p>
          ))}
          {s.list && (
            <dl className="mt-5 divide-y divide-[var(--line)] border-y border-[var(--line)]">
              {s.list.map((l) => (
                <div key={l.term} className="grid gap-1 py-3 sm:grid-cols-[140px_1fr] sm:gap-6">
                  <dt className="text-[14px] text-ink">{l.term}</dt>
                  <dd className="text-[14px] leading-[1.6] text-ink-3">{l.text}</dd>
                </div>
              ))}
            </dl>
          )}
          {s.code && (
            <div className="mt-5 flex flex-col gap-3">
              {s.code.map((c) => (
                <Snippet key={c.label} id={id} label={c.label} file={`article-${c.label.toLowerCase()}`} text={c.text} />
              ))}
            </div>
          )}
        </section>
      ))}
      <section id="questions" aria-labelledby="questions-h" className="mt-16 scroll-mt-28">
        <h2 id="questions-h" className="text-[19px] font-medium tracking-[-0.02em] text-ink">
          Questions
        </h2>
        <dl className="mt-5 divide-y divide-[var(--line)] border-y border-[var(--line)]">
          {a.faq.map((f) => (
            <div key={f.q} className="py-4">
              <dt className="text-[15px] font-medium text-ink">{f.q}</dt>
              <dd className="mt-1 text-[14px] leading-[1.6] text-ink-3">{f.a}</dd>
            </div>
          ))}
        </dl>
      </section>
    </article>
  )
}

function Switcher({ current, prev, next, go }: { current: string; prev: Block; next: Block; go: (id: string) => void }) {
  const [open, setOpen] = useState(false)
  const box = useRef<HTMLDivElement>(null)
  const list = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      if (e.key === 'Escape') return setOpen(false)
      const typing = (e.target as HTMLElement | null)?.closest('input, textarea, [contenteditable="true"]')
      if (e.key === '/' && !typing && !e.metaKey && !e.ctrlKey) {
        e.preventDefault()
        setOpen((o) => !o)
      }
    }
    window.addEventListener('keydown', key)
    return () => window.removeEventListener('keydown', key)
  }, [])
  useEffect(() => {
    if (!open) return
    const down = (e: PointerEvent) => !box.current?.contains(e.target as Node) && setOpen(false)
    window.addEventListener('pointerdown', down)
    const menu = list.current
    const on = menu?.querySelector<HTMLElement>('[aria-selected="true"]')
    if (menu && on) menu.scrollTop += on.getBoundingClientRect().top - menu.getBoundingClientRect().top - (menu.clientHeight - on.offsetHeight) / 2
    return () => window.removeEventListener('pointerdown', down)
  }, [open])
  return (
    <div ref={box} className="relative flex items-center gap-0.5">
      <Step b={prev} dir="prev" go={go} />
      <button
        type="button"
        aria-expanded={open}
        aria-haspopup="listbox"
        onClick={() => setOpen((o) => !o)}
        className={`ring-focus flex h-8 items-center gap-2 rounded-full pl-3 pr-1.5 text-footnote transition-colors ${open ? 'bg-surface-2 text-ink' : 'text-ink-3 hover:bg-surface-2 hover:text-ink'}`}
      >
        All blocks
        <Kbd>/</Kbd>
      </button>
      <Step b={next} dir="next" go={go} />
      <AnimatePresence>
        {open && (
          <motion.div
            ref={list}
            role="listbox"
            aria-label="Blocks"
            className="absolute right-0 top-[calc(100%+8px)] z-30 max-h-[min(460px,70vh)] w-[280px] overflow-y-auto rounded-[12px] bg-surface p-1.5 shadow-modal [scrollbar-width:thin]"
            initial={{ opacity: 0, y: -4, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -4, scale: 0.98, transition: { duration: 0.12 } }}
            transition={{ type: 'spring', stiffness: 520, damping: 38 }}
            style={{ transformOrigin: 'top right' }}
          >
            <Hover radius={9} className="flex flex-col">
              {BLOCK_GROUPS.map(({ k, items }) => (
                <div key={k} className="flex flex-col">
                  <p className="flex h-8 items-end px-2.5 pb-1.5 text-caption text-ink-3">
                    {KINDS[k]}s <span className="tnum ml-1.5">{items.length}</span>
                  </p>
                  {items.map((x) => (
                    <Link key={x.id} href={`/blocks/${x.id}`} role="option" aria-selected={x.id === current} data-row onClick={(e) => (setOpen(false), movesTo(go, x.id)(e))} className="ring-focus relative flex h-9 items-center gap-3 rounded-[8px] px-2.5">
                      <span className={`min-w-0 flex-1 truncate text-footnote ${x.id === current ? 'font-medium text-ink' : 'text-ink-2'}`}>{x.name}</span>
                      {x.id === current && <Check size={14} className="shrink-0 text-ink" />}
                    </Link>
                  ))}
                </div>
              ))}
            </Hover>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

function Step({ b, dir, go }: { b: Block; dir: 'prev' | 'next'; go: (id: string) => void }) {
  const [tip, setTip] = useState(false)
  return (
    <span className="relative" onPointerEnter={() => setTip(true)} onPointerLeave={() => setTip(false)}>
      <Link href={`/blocks/${b.id}`} onClick={movesTo(go, b.id)} aria-label={`${dir === 'prev' ? 'Previous' : 'Next'} block: ${b.name}`} className="ring-focus flex size-8 items-center justify-center rounded-full text-ink-3 transition-colors hover:bg-surface-2 hover:text-ink">
        {dir === 'prev' ? <ArrowLeft size={14} /> : <ArrowRight size={14} />}
      </Link>
      <AnimatePresence>
        {tip && (
          <motion.span
            className={`pointer-events-none absolute top-[calc(100%+8px)] z-30 flex h-7 items-center gap-2 whitespace-nowrap rounded-full bg-ink pl-3 pr-1.5 text-footnote text-surface shadow-float ${dir === 'prev' ? 'left-0' : 'right-0'}`}
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, transition: { duration: 0.08 } }}
            transition={{ duration: 0.15 }}
          >
            {b.name}
            <kbd className="flex h-5 min-w-5 items-center justify-center rounded-[4px] bg-[color-mix(in_oklch,var(--surface)_18%,transparent)] px-1 font-sans text-caption">{dir === 'prev' ? '←' : '→'}</kbd>
          </motion.span>
        )}
      </AnimatePresence>
    </span>
  )
}

function Neighbour({ b, dir, go }: { b: Block; dir: 'prev' | 'next'; go: (id: string) => void }) {
  const back = dir === 'prev'
  return (
    <Link
      href={`/blocks/${b.id}`}
      onClick={movesTo(go, b.id)}
      className={`ring-focus group/n flex items-center gap-4 rounded-[12px] p-5 shadow-[inset_0_0_0_1px_var(--line)] transition-[background-color,box-shadow] duration-200 active:bg-[color-mix(in_oklch,var(--accent)_9%,transparent)] hover:bg-[color-mix(in_oklch,var(--accent)_5%,transparent)] hover:shadow-[inset_0_0_0_1px_color-mix(in_oklch,var(--accent)_30%,transparent)] ${back ? '' : 'flex-row-reverse text-right'}`}
    >
      <span
        className={`flex size-9 shrink-0 items-center justify-center rounded-full bg-surface-2 text-ink-2 transition-[transform,color,background-color] duration-300 ease-[cubic-bezier(0.2,0.9,0.25,1)] group-hover/n:bg-accent group-hover/n:text-white ${back ? 'group-hover/n:-translate-x-1' : 'group-hover/n:translate-x-1'}`}
      >
        {back ? <ArrowLeft size={16} /> : <ArrowRight size={16} />}
      </span>
      <span className="min-w-0 flex-1">
        <span className="block text-caption text-ink-3">
          {back ? 'Previous' : 'Next'} · {KINDS[b.kind]}
        </span>
        <span className="mt-0.5 block truncate text-title text-ink">{b.name}</span>
      </span>
    </Link>
  )
}

const isEvent = (p: { type: string }) => p.type.includes('=>')
const argsOf = (type: string) => [...type.split('=>')[0].matchAll(/(\w+)\s*:/g)].map((m) => m[1]).join(', ')
const weight = (p: { type: string }) => (/\[\]|Record<|\{/.test(p.type) ? 0 : 1)

function Usage({ b }: { b: Block }) {
  const data = b.props.filter((p) => !isEvent(p)).sort((x, y) => weight(x) - weight(y)).slice(0, 3)
  const events = b.props.filter(isEvent).slice(0, 3)
  const lines = [...data.map((p) => `  ${p.name}={${p.name}}`), ...events.map((p) => `  ${p.name}={(${argsOf(p.type)}) => {}}`)]
  const text = lines.length ? `<${b.component}\n${lines.join('\n')}\n/>` : `<${b.component} />`
  return <Snippet id={b.id} label="Usage" file="usage" text={text} />
}

function Snippet({ id, label, file, text }: { id: string; label: string; file: string; text: string }) {
  const [copied, setCopied] = useState(false)
  return (
    <div className="overflow-hidden rounded-[12px] bg-surface-2">
      <div className="flex h-10 items-center justify-between pl-4 pr-1.5 shadow-[inset_0_-1px_0_var(--line)]">
        <span className="text-caption text-ink-3">{label}</span>
        <button
          type="button"
          aria-label={copied ? 'Copied' : `Copy ${label.toLowerCase()}`}
          onClick={() => {
            navigator.clipboard?.writeText(text).catch(() => {})
            track('copy_code', { item: id, file })
            setCopied(true)
            setTimeout(() => setCopied(false), 1400)
          }}
          className="ring-focus grid size-8 shrink-0 place-items-center rounded-full text-ink-3 transition-[background-color,color,transform] duration-150 hover:bg-surface hover:text-ink active:scale-[0.97]"
        >
          <span className={`col-start-1 row-start-1 transition-opacity ${copied ? 'opacity-0' : ''}`}>
            <Copy size={14} />
          </span>
          <span className={`col-start-1 row-start-1 text-accent transition-opacity ${copied ? '' : 'opacity-0'}`}>
            <Check size={14} />
          </span>
        </button>
      </div>
      <pre className="overflow-x-auto px-4 py-3.5 font-mono text-[12.5px] leading-[1.7] text-ink-2 [scrollbar-width:thin]" translate="no">
        {text}
      </pre>
    </div>
  )
}

function Props({ b }: { b: Block }) {
  const data = propsOf(b).filter((p) => !isEvent(p)).sort((x, y) => weight(x) - weight(y))
  const events = propsOf(b).filter(isEvent)
  return (
    <PropsSection className="mt-6" title="Wire it up" blurb="All optional. Installed, it starts still and waits for your users; pass autoplay to play the demo you see here.">
      <div className="flex flex-col gap-3 px-6 pb-5">
        <Usage b={b} />
        {b.recipe && <Snippet id={b.id} label={b.recipe.label} file="recipe" text={b.recipe.code} />}
      </div>
      {data.length > 0 && <PropRows list={data} title="Your data" />}
      {events.length > 0 && (
        <div className={data.length ? 'shadow-[inset_0_1px_0_var(--line)]' : ''}>
          <PropRows list={events} title="What it tells you" />
        </div>
      )}
      <p className="px-6 py-4 text-footnote leading-[1.6] text-ink-3 shadow-[inset_0_1px_0_var(--line)]">
        Every block also takes <code className="font-mono text-ink-2">accent</code>, the one colour everything in it derives from; <code className="font-mono text-ink-2">autoplay</code>, which plays the demo until someone touches it; and <code className="font-mono text-ink-2">className</code>.
      </p>
    </PropsSection>
  )
}

const LINKED: Record<string, Record<string, string>> = {}

const Live = memo(function Live({ id }: { id: string }) {
  const router = useRouter()
  const View = BLOCK_VIEWS[id] as ComponentType<{ onNavigate?: (page: string) => void; state?: string; at?: number }>
  const { state, at } = usePinnedState(statesOf(id).map((s) => s.id))
  const links = LINKED[id]
  const pin = state ? { state, at } : {}
  return links ? <View key={state ?? ''} {...pin} onNavigate={(page) => links[page] && router.push(`/blocks/${links[page]}`, { scroll: false })} /> : <View key={state ?? ''} {...pin} />
})

export function Desk({ title, chrome, run, mode, theme, present, onExit, view, code, grow = false }: { /** A page section, not a screen: below a laptop the window grows to hold it, so nothing scrolls inside a scroll. */ grow?: boolean; title: string; chrome?: 'app' | 'titled' | 'browser'; run: number; mode: 'preview' | 'code'; theme: 'light' | 'dark' | null; present: boolean; onExit: () => void; view: ReactNode; code: ReactNode }) {
  const track = useRef<HTMLDivElement>(null)
  const [tall, setTall] = useState<number | null>(null)
  useEffect(() => {
    const box = track.current
    if (!grow || !box || present) return
    setTall(null)
    const measure = () => {
      const app = box.querySelector('.pro-app')
      if (window.innerWidth >= 1280) return setTall(null)
      if (app) setTall((was) => Math.max(was ?? 0, app.scrollHeight + box.clientHeight - app.clientHeight))
    }
    measure()
    const poll = setInterval(measure, 300)
    const stop = setTimeout(() => clearInterval(poll), 4000)
    window.addEventListener('resize', measure)
    return () => {
      clearInterval(poll)
      clearTimeout(stop)
      window.removeEventListener('resize', measure)
    }
  }, [grow, present, title])
  const [max, setMax] = useState(0)
  const [w, setW] = useState<number | null>(null)
  const [dragging, setDragging] = useState(false)
  const glide = useRef<AnimationPlaybackControls | null>(null)

  useLayoutEffect(() => {
    const el = track.current
    if (!el) return
    const read = () => setMax(el.clientWidth)
    read()
    const ro = new ResizeObserver(read)
    ro.observe(el)
    return () => ro.disconnect()
  }, [present])

  const width = w === null ? max : Math.min(w, max)
  const stops = DETENTS.filter((d) => d.w < max - 40)
  const atStop = (v: number) => (Math.abs(v - max) < 1 ? 'full' : (stops.find((d) => Math.abs(d.w - v) < 1)?.name ?? null))
  const here = atStop(width)

  const to = (target: number | null) => {
    glide.current?.stop()
    const end = target ?? max
    if (end === width) return setW(target)
    tap()
    glide.current = animate(width, end, { ...settle, onUpdate: (v) => setW(v), onComplete: () => setW(target) })
  }

  const drag = (e: React.PointerEvent<HTMLElement>) => {
    e.preventDefault()
    glide.current?.stop()
    const el = e.currentTarget
    el.setPointerCapture(e.pointerId)
    const x0 = e.clientX
    const w0 = width
    let last = here
    setDragging(true)
    const move = (ev: PointerEvent) => {
      const raw = Math.max(MIN, Math.min(max, w0 + ev.clientX - x0))
      const near = raw > max - SNAP ? max : stops.find((d) => Math.abs(d.w - raw) < SNAP)?.w
      const v = near ?? Math.round(raw)
      const now = atStop(v)
      if (now && now !== last) tap()
      last = now
      setW(v >= max ? null : v)
    }
    const up = () => {
      setDragging(false)
      el.removeEventListener('pointermove', move)
      el.removeEventListener('pointerup', up)
      el.removeEventListener('pointercancel', up)
    }
    el.addEventListener('pointermove', move)
    el.addEventListener('pointerup', up)
    el.addEventListener('pointercancel', up)
  }

  const key = (e: React.KeyboardEvent) => {
    const step = e.shiftKey ? 100 : 10
    if (e.key === 'ArrowLeft') to(Math.max(MIN, Math.round(width - step)))
    else if (e.key === 'ArrowRight') to(width + step >= max ? null : Math.round(width + step))
    else if (e.key === 'Home') to(MIN)
    else if (e.key === 'End') to(null)
    else return
    e.preventDefault()
  }

  if (present)
    return (
      <motion.div data-theme={theme ?? undefined} className="fixed inset-0 z-50 bg-bg text-ink" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.2 }}>
        <div key={run} className={`h-full transition-opacity duration-300 ${mode === 'code' ? 'pointer-events-none opacity-0' : ''}`}>
          {view}
        </div>
        <AnimatePresence>
          {mode === 'code' && (
            <motion.div key="code" className="absolute inset-0 z-[5] bg-surface" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 6, transition: { duration: 0.15 } }} transition={{ duration: 0.3 }}>
              {code}
            </motion.div>
          )}
        </AnimatePresence>
        <ExitFull onExit={onExit} />
      </motion.div>
    )

  return (
    <>
      <div data-desk data-theme={theme ?? undefined} className="relative mt-6 rounded-[12px] px-1.5 pb-1.5 pt-1.5 text-ink max-sm:-mx-3 sm:px-8 sm:pb-8 sm:pt-0 [&>span>span:first-child]:top-[-15vh]">
        <Backdrop />
        <Ruler max={max} width={width} stops={stops} here={here} onPick={to} />
        <div ref={track} className="relative h-[clamp(560px,calc(100dvh-320px),840px)] max-sm:h-[max(560px,calc(100dvh-150px))]" style={{ height: tall ?? undefined }}>
          {max > 0 && (
            <Window title={title} chrome={chrome} width={width} compact={width < 520}>
              <div key={run} className={`h-full transition-opacity duration-300 ${mode === 'code' ? 'pointer-events-none opacity-0' : ''}`}>
                {view}
              </div>
              <AnimatePresence>
                {mode === 'code' && (
                  <motion.div key="code" className="absolute inset-0 z-[5] bg-surface" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 6, transition: { duration: 0.15 } }} transition={{ duration: 0.3 }}>
                    {code}
                  </motion.div>
                )}
              </AnimatePresence>
            </Window>
          )}

          {max > 0 && (
            <button
              type="button"
              role="slider"
              aria-label="Frame width"
              aria-valuemin={MIN}
              aria-valuemax={max}
              aria-valuenow={Math.round(width)}
              aria-valuetext={`${Math.round(width)} pixels${here && here !== 'full' ? `, ${here}` : ''}`}
              onPointerDown={drag}
              onKeyDown={key}
              onDoubleClick={() => to(null)}
              className="ring-focus group/h absolute top-1/2 hidden h-20 w-5 -translate-y-1/2 cursor-ew-resize touch-none items-center justify-center rounded-full sm:flex"
              style={{ left: width + 4 }}
            >
              <span className={`h-16 w-[5px] rounded-full transition-[background-color,transform] duration-200 group-hover/h:scale-y-100 group-hover/h:bg-ink-2 ${dragging ? 'bg-ink' : 'scale-y-75 bg-[color-mix(in_oklch,var(--ink)_30%,transparent)]'}`} />
            </button>
          )}
        </div>
      </div>
    </>
  )
}

function Ruler({ max, width, stops, here, onPick }: { max: number; width: number; stops: typeof DETENTS; here: string | null; onPick: (w: number | null) => void }) {
  const marks = [...stops, ...(max > 0 ? [{ w: max, name: 'Full' }] : [])]
  const free = !here
  const x = Math.min(max - 28, Math.max(28, width))
  return (
    <div className="relative hidden h-12 sm:block">
      <span
        aria-hidden
        className="absolute inset-x-0 bottom-2 h-2.5"
        style={{
          backgroundImage: 'repeating-linear-gradient(to right, var(--line-strong) 0 1px, transparent 1px 100px), repeating-linear-gradient(to right, var(--line) 0 1px, transparent 1px 50px)',
          backgroundSize: '100% 10px, 100% 5px',
          backgroundPosition: 'left bottom, left bottom',
          backgroundRepeat: 'no-repeat',
        }}
      />
      {marks.map((m) => {
        const on = m.name === 'Full' ? here === 'full' : here === m.name
        const last = m.name === 'Full'
        const covered = free && Math.abs((last ? m.w - 40 : m.w) - x) < 76
        return (
          <span key={m.name}>
            <span aria-hidden className={`absolute bottom-2 h-3.5 w-px transition-colors duration-200 ${on ? 'bg-ink' : 'bg-ink-3/60'}`} style={{ left: m.w - 1 }} />
            <button
              type="button"
              onClick={() => onPick(last ? null : m.w)}
              tabIndex={covered ? -1 : 0}
              className={`ring-focus absolute top-1 flex h-6 items-center gap-1.5 rounded-full px-2 text-caption transition-[color,opacity] duration-200 ${last ? '-translate-x-full' : '-translate-x-1/2'} ${on ? 'text-ink' : 'text-ink-3 hover:text-ink-2'} ${covered ? 'pointer-events-none opacity-0' : ''}`}
              style={{ left: last ? m.w + 8 : m.w }}
            >
              {m.name}
              {!last && <span className="tnum opacity-70">{m.w}</span>}
            </button>
          </span>
        )
      })}
      <span aria-hidden className="absolute bottom-1.5 h-4 w-[2px] rounded-full bg-ink" style={{ transform: `translateX(${Math.max(0, width - 1)}px)` }} />
      <span aria-hidden className="pointer-events-none absolute left-0 top-1 flex h-6 -translate-x-1/2 items-center rounded-full bg-ink px-2 text-caption font-medium text-surface transition-opacity duration-150" style={{ left: x, opacity: free ? 1 : 0 }}>
        <RollingText text={String(Math.round(width))} />
      </span>
    </div>
  )
}

export function ExitFull({ onExit }: { onExit: () => void }) {
  return (
    <motion.button
      type="button"
      onClick={onExit}
      className="ring-focus fixed bottom-5 left-1/2 z-[60] flex h-9 -translate-x-1/2 items-center gap-2 rounded-full bg-[var(--sheet)] pl-3 pr-2 text-footnote text-ink-2 shadow-float transition-opacity duration-200 hover:!opacity-100 focus-visible:!opacity-100"
      initial={{ y: 12, opacity: 0 }}
      animate={{ y: 0, opacity: 0.6 }}
      transition={{ delay: 0.2, duration: 0.25 }}
    >
      <Close size={13} /> Exit full screen
      <Kbd>Esc</Kbd>
    </motion.button>
  )
}
