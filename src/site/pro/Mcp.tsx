'use client'

import { useEffect, useRef, useState, useSyncExternalStore } from 'react'
import Link from 'next/link'
import { AnimatePresence, motion, useInView, useReducedMotion } from 'motion/react'
import { SITE } from '@/catalog/site'
import { ArrowRight, Check } from '@/lab/icons'
import { DetentMark } from '@/lab/ui/DetentMark'
import { Snippet } from '@/site/account/Forms'
import { Segmented } from '@/ui/Choice'
import { Tooltip } from '@/ui/Hint'
import { buttonLook } from '@/ui/look'

/* Detent's MCP server, on its own section. The picture: the agents people build with, as their own app icons, wired into
   Detent like a circuit (traces merging into one bus per side, a port where each meets a part). One agent at a time makes a
   real tool call: a pulse runs in along its trace, the answer runs back, and the log under it reads what happened. No frame
   around it; the board sits on the page. Click an agent and its connect snippet comes up. Kept in step with MCP.md and the
   "Use the MCP server" part of /docs. */

const URL = `${SITE}/mcp`

const CONNECT = {
  claude: { label: 'Claude Code', file: undefined, code: `claude mcp add --transport http detent ${URL}` },
  cursor: { label: 'Cursor', file: '.cursor/mcp.json', code: `{\n  "mcpServers": {\n    "detent": { "url": "${URL}" }\n  }\n}` },
  any: { label: 'Any client', file: 'Server URL, as an HTTP server', code: URL },
  pro: { label: 'With Pro', file: undefined, code: `claude mcp add --transport http detent ${URL} \\\n  --header "Authorization: Bearer dtnt_your-key"` },
} as const
type Where = keyof typeof CONNECT

/* Each agent's real app icon, from its maker (public/media/agents): Claude's vector from claude.com, Cursor's 512px icon and
   Windsurf's SVG from their sites, Gemini's sparkle from Google's CDN, Zed's from its repository, and Codex from LobeHub Icons
   (MIT, licence beside it). `fit` says how each file fills a tile: a full-bleed icon fills it, a macOS icon is scaled past its
   built-in margin, a bare mark sits on a plate (drawn white when `invert`). */
type Fit = { kind: 'full' } | { kind: 'mac' } | { kind: 'mark'; plate: string; invert?: boolean }
type Agent = { id: string; name: string; icon: string; fit: Fit; where: Where }
const AGENTS: Agent[] = [
  { id: 'claude-code', name: 'Claude Code', icon: '/media/agents/claude.svg', fit: { kind: 'mark', plate: '#D97757', invert: true }, where: 'claude' },
  { id: 'cursor', name: 'Cursor', icon: '/media/agents/cursor.png', fit: { kind: 'full' }, where: 'cursor' },
  { id: 'windsurf', name: 'Windsurf', icon: '/media/agents/windsurf.svg', fit: { kind: 'full' }, where: 'any' },
  { id: 'gemini', name: 'Gemini CLI', icon: '/media/agents/gemini.png', fit: { kind: 'mark', plate: '#ffffff' }, where: 'any' },
  { id: 'zed', name: 'Zed', icon: '/media/agents/zed.png', fit: { kind: 'mac' }, where: 'any' },
  { id: 'codex', name: 'Codex', icon: '/media/agents/codex.svg', fit: { kind: 'full' }, where: 'any' },
]

/* One call per agent, each a real tool with what it really answers. */
const CALLS: Record<string, { tool: string; arg: string; reply: string }> = {
  'claude-code': { tool: 'find', arg: '"approve a refund"', reply: 'Pieces that fit, Pro ones marked' },
  cursor: { tool: 'get', arg: '"agent-circuit"', reply: 'Where it goes, its props, an example' },
  windsurf: { tool: 'install', arg: '["pricing"]', reply: 'One command for the shadcn CLI' },
  gemini: { tool: 'plan', arg: '"agent dashboard"', reply: 'The page, section by section' },
  zed: { tool: 'find', arg: '"usage chart"', reply: 'Pieces that fit, Pro ones marked' },
  codex: { tool: 'check_key', arg: '', reply: 'Your Pro key works' },
}

/* The board in two shapes: agents either side of Detent, or above and below it on phones. Coordinates are in the board's
   viewBox, and the box keeps the same aspect, so tiles placed by percentage sit exactly on their traces' ends. */
type Board = { w: number; h: number; hub: [number, number]; at: [number, number][]; wires: string[]; ends: [number, number][]; tile: number; core: number }
const WIDE: Board = {
  w: 600,
  h: 330,
  hub: [300, 165],
  tile: 46,
  core: 72,
  at: [
    [64, 55],
    [64, 165],
    [64, 275],
    [536, 55],
    [536, 165],
    [536, 275],
  ],
  wires: [
    'M92,55 H168 Q186,55 186,73 V147 Q186,165 204,165 H262',
    'M92,165 H262',
    'M92,275 H168 Q186,275 186,257 V183 Q186,165 204,165 H262',
    'M508,55 H432 Q414,55 414,73 V147 Q414,165 396,165 H338',
    'M508,165 H338',
    'M508,275 H432 Q414,275 414,257 V183 Q414,165 396,165 H338',
  ],
  ends: [
    [92, 55],
    [92, 165],
    [92, 275],
    [508, 55],
    [508, 165],
    [508, 275],
    [262, 165],
    [338, 165],
  ],
}
const TALL: Board = {
  w: 340,
  h: 460,
  hub: [170, 230],
  tile: 40,
  core: 60,
  at: [
    [60, 50],
    [170, 50],
    [280, 50],
    [60, 410],
    [170, 410],
    [280, 410],
  ],
  wires: [
    'M60,74 V128 Q60,144 76,144 H154 Q170,144 170,160 V198',
    'M170,74 V198',
    'M280,74 V128 Q280,144 264,144 H186 Q170,144 170,160 V198',
    'M60,386 V332 Q60,316 76,316 H154 Q170,316 170,300 V262',
    'M170,386 V262',
    'M280,386 V332 Q280,316 264,316 H186 Q170,316 170,300 V262',
  ],
  ends: [
    [60, 74],
    [170, 74],
    [280, 74],
    [60, 386],
    [170, 386],
    [280, 386],
    [170, 198],
    [170, 262],
  ],
}

const SM = '(min-width: 640px)'
const onWidth = (fn: () => void) => {
  const mq = matchMedia(SM)
  mq.addEventListener('change', fn)
  return () => mq.removeEventListener('change', fn)
}

const CALL_MS = 950
const PAUSE_MS = 450
const STEP_MS = 3000

export function Mcp() {
  const [where, setWhere] = useState<Where>('claude')
  const c = CONNECT[where]
  return (
    <div className="grid items-start gap-x-14 gap-y-12 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)]">
      <div className="min-w-0">
        <p className="max-w-[460px] text-[15px] leading-[1.6] text-ink-3">
          <span className="text-ink">Add one URL to your editor.</span> Your agent asks Detent which piece fits, reads how it works and installs it. It’s free, there’s nothing to run, and it never calls a model.
        </p>
        <div className="-mx-5 mt-7 overflow-x-auto px-5 [scrollbar-width:none] sm:mx-0 sm:px-0 [&>*]:w-max">
          <Segmented label="Where you connect it" value={where} onChange={setWhere} options={(Object.keys(CONNECT) as Where[]).map((k) => ({ value: k, label: <span className="whitespace-nowrap">{CONNECT[k].label}</span> }))} />
        </div>
        {/* Room for the tallest snippet (Cursor's five lines) and its note, so switching tabs changes only the text, never the layout. */}
        <div className="mt-4 min-h-[214px]">
          <Snippet key={where} file={c.file} code={c.code} />
          <p className="mt-3 text-[13px] leading-[1.6] text-ink-3">
          {where === 'pro'
            ? 'Your Pro key opens page plans, and the same key goes in .env.local for installs.'
            : where === 'any'
              ? 'Windsurf, Gemini CLI, Zed, Codex: add it as a remote MCP server in their settings.'
              : 'Anywhere else, add the same URL as an HTTP server.'}
          </p>
        </div>
        <Link href="/docs#mcp" {...buttonLook({ variant: 'ghost', size: 'md', trail: true, extra: 'group/go mt-6 -ml-3' })}>
          MCP setup in the docs
          <ArrowRight size={13} className="transition-transform duration-150 group-hover/go:translate-x-0.5" />
        </Link>
      </div>

      <Hub onPick={(a) => setWhere(a.where)} />
    </div>
  )
}

/** The board: Detent in the middle, the agents wired in, one tool call at a time. */
function Hub({ onPick }: { onPick: (a: Agent) => void }) {
  const reduce = useReducedMotion()
  const wide = useSyncExternalStore(
    onWidth,
    () => matchMedia(SM).matches,
    () => true,
  )
  const b = wide ? WIDE : TALL
  const box = useRef<HTMLDivElement>(null)
  const seen = useInView(box, { margin: '-15% 0px' })
  const [at, setAt] = useState(0)
  const [phase, setPhase] = useState<'call' | 'reply' | 'rest'>('rest')
  const [picked, setPicked] = useState<number | null>(null)
  const playing = seen && !reduce && picked === null

  /* Each step: the call runs in, a beat, the answer runs back, then the next agent. */
  useEffect(() => {
    if (!playing) return
    const t = [setTimeout(() => setPhase('call'), 0), setTimeout(() => setPhase('reply'), CALL_MS + PAUSE_MS), setTimeout(() => setPhase('rest'), CALL_MS * 2 + PAUSE_MS), setTimeout(() => setAt((i) => (i + 1) % AGENTS.length), STEP_MS)]
    return () => t.forEach(clearTimeout)
  }, [playing, at])

  const live = picked ?? at
  const agent = AGENTS[live]
  const call = CALLS[agent.id]
  const steady = picked !== null || !!reduce
  const answered = steady || phase !== 'call'
  const pct = (x: number, total: number) => `${(x / total) * 100}%`

  return (
    <div ref={box} className="min-w-0">
      <div className="relative mx-auto w-full max-w-[640px]" style={{ aspectRatio: `${b.w} / ${b.h}` }}>
        <svg aria-hidden viewBox={`0 0 ${b.w} ${b.h}`} className="absolute inset-0 size-full overflow-visible">
          {b.wires.map((d, i) => (
            <path key={i} d={d} fill="none" stroke="var(--line-strong)" strokeWidth={1} />
          ))}
          {/* The live trace: lit steady when picked, or a pulse running in for the call and back out for the answer. */}
          {steady ? (
            <path d={b.wires[live]} fill="none" stroke="var(--accent)" strokeWidth={1.5} />
          ) : (
            phase !== 'rest' && (
              <motion.path
                key={`${at}-${phase}`}
                d={b.wires[live]}
                fill="none"
                stroke="var(--accent)"
                strokeWidth={2}
                strokeLinecap="round"
                pathLength={100}
                strokeDasharray="22 100"
                initial={{ strokeDashoffset: phase === 'call' ? 22 : -100 }}
                animate={{ strokeDashoffset: phase === 'call' ? -100 : 22 }}
                transition={{ duration: CALL_MS / 1000, ease: [0.45, 0, 0.25, 1] }}
              />
            )
          )}
          {/* Ports, where each trace meets a part. */}
          {b.ends.map(([x, y], i) => {
            const lit = (i === live && phase !== 'rest') || (i === live && steady) || (i >= AGENTS.length && (steady || phase !== 'rest') && (live < 3 ? i === AGENTS.length : i === AGENTS.length + 1))
            return <circle key={i} cx={x} cy={y} r={2.75} fill="var(--bg)" stroke={lit ? 'var(--accent)' : 'var(--line-strong)'} strokeWidth={1.25} className="transition-[stroke] duration-300" />
          })}
        </svg>

        <div className="absolute" style={{ left: pct(b.hub[0], b.w), top: pct(b.hub[1], b.h), transform: 'translate(-50%, -50%)' }}>
          <span className="block rounded-[16px] shadow-[0_1px_2px_rgb(0_0_0/0.08),0_12px_28px_-14px_rgb(0_0_0/0.35)]">
            <DetentMark size={b.core} />
          </span>
        </div>

        {AGENTS.map((a, i) => {
          const on = i === live && (steady || phase !== 'rest')
          return (
            <div key={a.id} className="absolute" style={{ left: pct(b.at[i][0], b.w), top: pct(b.at[i][1], b.h), transform: 'translate(-50%, -50%)' }}>
              <Tooltip content={a.name} side={i < 3 && !wide ? 'top' : i < 3 ? 'left' : wide ? 'right' : 'bottom'}>
                <button
                  type="button"
                  aria-label={`Connect ${a.name}`}
                  aria-pressed={picked === i}
                  onClick={() => {
                    setPicked(i)
                    onPick(a)
                  }}
                  className={`ring-focus grid place-items-center overflow-hidden rounded-[12px] transition-[box-shadow,transform] duration-200 [transition-timing-function:cubic-bezier(0.2,0,0,1)] active:scale-[0.96]`}
                  style={{
                    width: b.tile,
                    height: b.tile,
                    background: a.fit.kind === 'mark' ? a.fit.plate : 'var(--surface)',
                    boxShadow: on ? '0 0 0 2px var(--bg), 0 0 0 3.5px var(--accent), 0 1px 2px rgb(0 0 0 / 0.08)' : '0 0 0 1px var(--line-strong), 0 1px 2px rgb(0 0 0 / 0.06), 0 6px 14px -10px rgb(0 0 0 / 0.3)',
                  }}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={a.icon}
                    alt=""
                    width={128}
                    height={128}
                    draggable={false}
                    className={`[outline:none] ${a.fit.kind === 'mark' ? `size-[56%] object-contain ${a.fit.invert ? '[filter:brightness(0)_invert(1)]' : ''}` : a.fit.kind === 'mac' ? 'size-full scale-[1.22] object-cover' : 'size-full object-cover'}`}
                  />
                </button>
              </Tooltip>
            </div>
          )
        })}
      </div>

      {/* The log: what the live agent asked, and what Detent answered. */}
      <div className="mt-5 flex min-h-[28px] items-center justify-center" aria-live="polite">
        <AnimatePresence initial={false} mode="wait">
          <motion.p
            key={`${live}-${answered}`}
            initial={{ opacity: 0, y: reduce ? 0 : 3 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: reduce ? 0 : -3 }}
            transition={{ duration: reduce ? 0 : 0.18 }}
            className="flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1 text-center text-[13px] text-ink-3"
          >
            <span className="text-ink-2">{agent.name}</span>
            <code className="rounded-[4px] bg-[color-mix(in_srgb,var(--ink)_6%,transparent)] px-1.5 py-0.5 font-mono text-[12px] text-ink">
              {call.tool}({call.arg})
            </code>
            {answered && (
              <span className="inline-flex items-center gap-1.5">
                <span className="text-[var(--ok)]">
                  <Check size={13} strokeWidth={2.4} />
                </span>
                {call.reply}
              </span>
            )}
          </motion.p>
        </AnimatePresence>
      </div>
    </div>
  )
}
