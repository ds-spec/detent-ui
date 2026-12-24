import { LIBRARIES } from '@/app/premium-shadcn-components/libraries'
import REGISTRY from '@/catalog/registry-stats.json'

/* Drawn product moments for the guide cards, after Vercel's bento: the visual sits top right, the words bottom left.
   Each one shows what the guide is about, with the same data the guide and the live demo use. */

/* An agent's run, the way the Agent chat block lists it: two reads done, then the refund waiting for a yes
   (amber waits for a person). Same language as the comparison card: one panel, fading in from the left. */
const STEPS: { what: string; via: string; done?: string }[] = [
  { what: 'Looked up order #4471', via: 'Shopify', done: '1.1s' },
  { what: 'Tracked the parcel', via: 'DHL', done: '0.8s' },
  { what: 'Checked the refund policy', via: 'Help center', done: '0.4s' },
]

export function ApprovalsArt() {
  return (
    <div aria-hidden className="pointer-events-none relative -mr-6 mb-8 [mask-image:linear-gradient(90deg,transparent,#000_30%)] sm:absolute sm:right-0 sm:top-7 sm:mb-0 sm:mr-0 sm:w-[56%] sm:max-w-[440px]">
      <RunPanel className="rounded-l-[8px]" />
    </div>
  )
}

/* The run itself, on its own: used inside the card above and, larger, as the guide's cover. */
export function RunPanel({ className = 'rounded-[8px]' }: { className?: string }) {
  return (
      <div className={`overflow-hidden bg-surface shadow-[0_0_0_1px_var(--line)] ${className}`}>
        <ul>
          {STEPS.map((r) => (
            <li key={r.what} className="grid grid-cols-[1fr_auto] items-center gap-4 px-4 py-2.5 text-[13px] shadow-[0_1px_0_var(--line)]">
              <span className="text-ink-2">
                {r.what} <span className="text-ink-3">· {r.via}</span>
              </span>
              <span className="tnum flex items-center gap-1.5 text-ink-3">
                <svg width="11" height="11" viewBox="0 0 12 12" className="text-ok">
                  <path d="M2.5 6.2 5 8.5l4.5-5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                {r.done}
              </span>
            </li>
          ))}
        </ul>
        <div className="bg-[color-mix(in_oklab,#d97706_7%,var(--surface))] px-4 py-3.5">
          <div className="flex items-center justify-between gap-4 text-[13px]">
            <span className="text-ink">
              Refund $86.00 to Lucía <span className="text-ink-3">· Stripe</span>
            </span>
            <span className="flex items-center gap-1.5 text-[12px] text-[#b45309]">
              <span className="size-1.5 rounded-full bg-[#d97706]" /> Needs you
            </span>
          </div>
          <div className="mt-3 grid grid-cols-2 gap-2 text-[12.5px]">
            <span className="rounded-[6px] bg-surface py-1.5 text-center text-ink-2 shadow-[0_0_0_1px_var(--line)]">Deny</span>
            <span className="rounded-[6px] bg-ink py-1.5 text-center text-surface">Approve</span>
          </div>
        </div>
      </div>
  )
}

/* The comparison: every library's price and how you pay, our row lit. Fades in from the left like a table seen in passing. */
export function ComparisonArt() {
  const rows = LIBRARIES.map((l) => ({ name: l.name, price: l.price.split(',')[0].replace(' for a year', '/yr').replace(' a month or $389 a year', '/mo'), once: l.model === 'One-time', ours: !!l.ours }))
  return (
    <div aria-hidden className="pointer-events-none relative -mr-6 mb-8 [mask-image:linear-gradient(90deg,transparent,#000_30%)] sm:absolute sm:right-0 sm:top-7 sm:mb-0 sm:mr-0 sm:w-[56%] sm:max-w-[440px]">
      <ul className="overflow-hidden rounded-l-[8px] bg-surface shadow-[0_0_0_1px_var(--line)]">
        {rows.map((r) => (
          <li key={r.name} className={`grid grid-cols-[1fr_auto_88px] items-center gap-4 px-4 py-2.5 text-[13px] shadow-[0_1px_0_var(--line)] last:shadow-none ${r.ours ? 'bg-[color-mix(in_oklab,var(--accent)_7%,var(--surface))]' : ''}`}>
            <span className={r.ours ? 'text-ink' : 'text-ink-2'}>{r.name}</span>
            <span className="tnum text-ink">{r.price}</span>
            <span className={`justify-self-start rounded-full px-2 py-0.5 text-[11.5px] ${r.ours ? 'bg-[var(--accent)] text-white' : 'bg-surface-2 text-ink-3'}`}>{r.ours ? 'Ours' : r.once ? 'Once' : 'Monthly'}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}

/* Your components/ai-elements folder after the move: most files have a shadcn/ui pattern now, a few were not rebuilt.
   Grey says it moved and keeps working; amber says you choose what replaces it. Facts from ui.shadcn.com/docs/ai-elements. */
const FILES: { file: string; to: string; gone?: boolean }[] = [
  { file: 'message.tsx', to: 'Message' },
  { file: 'prompt-input.tsx', to: 'Prompt Input' },
  { file: 'confirmation.tsx', to: 'Confirmation' },
  { file: 'audio-player.tsx', to: 'Not rebuilt', gone: true },
  { file: 'transcription.tsx', to: 'Not rebuilt', gone: true },
  { file: 'artifact.tsx', to: 'Not rebuilt', gone: true },
]

/* The whole folder, for the tall bento card: enough rows to carry the card down to its title. Same facts, more of them. */
const ALL_FILES: { file: string; to: string; gone?: boolean }[] = [
  { file: 'conversation.tsx', to: 'Chat' },
  { file: 'message.tsx', to: 'Message' },
  { file: 'prompt-input.tsx', to: 'Prompt Input' },
  { file: 'reasoning.tsx', to: 'Reasoning' },
  { file: 'tool.tsx', to: 'Tool' },
  { file: 'confirmation.tsx', to: 'Confirmation' },
  { file: 'sources.tsx', to: 'Sources' },
  { file: 'model-selector.tsx', to: 'Model Selector' },
  { file: 'audio-player.tsx', to: 'Not rebuilt', gone: true },
  { file: 'transcription.tsx', to: 'Not rebuilt', gone: true },
  { file: 'artifact.tsx', to: 'Not rebuilt', gone: true },
  { file: 'web-preview.tsx', to: 'Not rebuilt', gone: true },
]

export function MigratePanel({ className = 'rounded-[8px]', all = false }: { className?: string; all?: boolean }) {
  return (
    <div className={`overflow-hidden bg-surface shadow-[0_0_0_1px_var(--line)] ${className}`}>
      <p className="px-4 py-2.5 font-mono text-[12px] text-ink-3 shadow-[0_1px_0_var(--line)]">components/ai-elements</p>
      <ul>
        {(all ? ALL_FILES : FILES).map((f) => (
          <li key={f.file} className={`items-center gap-4 px-4 py-2.5 text-[13px] shadow-[0_1px_0_var(--line)] last:shadow-none ${all && !FILES.some((s) => s.file === f.file) ? 'hidden lg:grid lg:grid-cols-[1fr_auto]' : 'grid grid-cols-[1fr_auto]'} ${f.gone ? 'bg-[color-mix(in_oklab,#d97706_6%,var(--surface))]' : ''}`}>
            <span className="font-mono text-[12.5px] text-ink-2">{f.file}</span>
            {f.gone ? (
              <span className="flex items-center gap-1.5 text-[12px] text-[#b45309]">
                <span className="size-1.5 rounded-full bg-[#d97706]" /> {f.to}
              </span>
            ) : (
              <span className="flex items-center gap-1.5 text-[12px] text-ink-3">
                <svg width="11" height="11" viewBox="0 0 12 12" aria-hidden>
                  <path d="M2 6h7M6.5 3.5 9 6 6.5 8.5" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                {f.to}
              </span>
            )}
          </li>
        ))}
      </ul>
    </div>
  )
}

/* In the tall card the whole folder runs down beside the title; in a short card, six rows. */
export function MigrateArt({ tall = false }: { tall?: boolean }) {
  return (
    <div aria-hidden className={`pointer-events-none relative -mr-6 mb-8 [mask-image:linear-gradient(90deg,transparent,#000_30%)] sm:absolute sm:right-0 sm:top-7 sm:mb-0 sm:mr-0 ${tall ? 'sm:w-[58%] sm:max-w-[480px]' : 'sm:w-[56%] sm:max-w-[440px]'}`}>
      <MigratePanel className="rounded-l-[8px]" all={tall} />
    </div>
  )
}

/* The libraries people move to after AI Elements, with what each one is: a pattern set, a runtime, a kit, finished pieces.
   Same facts as the alternatives guide (checked Dec 4, 2026); our row lit as on the comparison card. */
export const ALTS: { name: string; kind: string; price: string; ours?: boolean }[] = [
  { name: 'shadcn/ui AI Elements', kind: 'Patterns', price: 'Free' },
  { name: 'assistant-ui', kind: 'Runtime + UI', price: 'Free' },
  { name: 'prompt-kit', kind: 'Chat kit', price: 'Free' },
  { name: 'CopilotKit', kind: 'Agent framework', price: 'Free' },
  { name: 'ElevenLabs UI', kind: 'Voice kit', price: 'Free' },
  { name: 'HextaUI', kind: 'AI blocks', price: 'Free + $49' },
  { name: 'chatcn', kind: 'Large kit', price: 'Free + $99' },
  { name: 'Detent UI', kind: 'Finished pieces', price: 'Free + $149', ours: true },
]

/* The same panel for the CopilotKit alternatives guide (checked Dec 19, 2026). */
export const COPILOT_ALTS: typeof ALTS = [
  { name: 'assistant-ui', kind: 'Runtime + UI', price: 'Free' },
  { name: 'shadcn/ui AI Elements', kind: 'Patterns', price: 'Free' },
  { name: 'LangGraph useStream', kind: 'React hooks', price: 'Free' },
  { name: 'OpenAI ChatKit', kind: 'Chat embed', price: 'Free' },
  { name: 'Thesys', kind: 'Generative UI API', price: 'Free + $49' },
  { name: 'Detent UI', kind: 'Finished pieces', price: 'Free + $149', ours: true },
]

/* The same panel for the agent UI kits guide (checked Dec 19, 2026): the lowest one-time price for each. */
export const KIT_ALTS: typeof ALTS = [
  { name: 'Candor UI', kind: 'Agent pieces', price: 'Free + $149' },
  { name: 'HextaUI', kind: 'AI blocks', price: 'Free + $49' },
  { name: 'Charcoal UI', kind: 'Large kit', price: 'Free + $69' },
  { name: 'HeroUI Pro', kind: 'Design system', price: '$299' },
  { name: 'Shadcnblocks Admin', kind: 'Admin kit', price: '$299' },
  { name: 'Shadcnspace', kind: 'Ops template', price: '$49' },
  { name: 'Detent UI', kind: 'Finished pieces', price: 'Free + $149', ours: true },
]

/* The same panel for the shadcnblocks alternatives guide: list prices for one person (shadcnblocks checked Dec 21, 2026;
   the rest from premium-shadcn-components/libraries.ts, re-checked Dec 18). */
export const BLOCK_ALTS: typeof ALTS = [
  { name: 'shadcn.io', kind: 'Subscription', price: '$49/mo' },
  { name: 'shadcn studio', kind: 'Figma + code', price: '$219' },
  { name: 'Aceternity UI Pro', kind: 'Motion', price: '$249' },
  { name: 'Magic UI Pro', kind: 'Motion', price: '$199' },
  { name: 'Tailark', kind: 'Calm blocks', price: '$249' },
  { name: 'shadcn/ui blocks', kind: 'Official', price: 'Free' },
  { name: 'Detent UI', kind: 'Product pieces', price: 'Free + $149', ours: true },
]

export function AltPanel({ className = 'rounded-[8px]', rows = ALTS, label = 'After AI Elements' }: { className?: string; rows?: typeof ALTS; label?: string }) {
  return (
    <div className={`overflow-hidden bg-surface shadow-[0_0_0_1px_var(--line)] ${className}`}>
      <p className="px-4 py-2.5 text-[12px] text-ink-3 shadow-[0_1px_0_var(--line)]">{label}</p>
      <ul>
        {rows.map((a) => (
          <li key={a.name} className={`grid grid-cols-[1fr_auto_76px] items-center gap-4 px-4 py-2.5 text-[13px] shadow-[0_1px_0_var(--line)] last:shadow-none ${a.ours ? 'bg-[color-mix(in_oklab,var(--accent)_7%,var(--surface))]' : ''}`}>
            <span className={a.ours ? 'text-ink' : 'text-ink-2'}>{a.name}</span>
            <span className="sr-only">: </span>
            <span className="text-[12px] text-ink-3">{a.kind}</span>
            <span className="sr-only">, </span>
            <span className="tnum justify-self-end text-[12.5px] text-ink">{a.price}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}

export function CopilotArt() {
  return (
    <div aria-hidden className="pointer-events-none relative -mr-6 mb-8 [mask-image:linear-gradient(90deg,transparent,#000_30%)] sm:absolute sm:right-0 sm:top-7 sm:mb-0 sm:mr-0 sm:w-[56%] sm:max-w-[440px]">
      <AltPanel className="rounded-l-[8px]" rows={COPILOT_ALTS} label="Instead of CopilotKit" />
    </div>
  )
}

/* The registry statistics guide's panel: what registries say they are for, as counts with a bar to scale. */
export function StatsPanel({ className = 'rounded-[8px]' }: { className?: string }) {
  const max = Math.max(...REGISTRY.topics.map((t) => t.count))
  return (
    <div className={`overflow-hidden bg-surface shadow-[0_0_0_1px_var(--line)] ${className}`}>
      <p className="px-4 py-2.5 text-[12px] text-ink-3 shadow-[0_1px_0_var(--line)]">{REGISTRY.total} shadcn registries, by focus</p>
      <ul>
        {REGISTRY.topics.map((t) => (
          <li key={t.label} className={`grid grid-cols-[1fr_72px_40px] items-center gap-4 px-4 py-2.5 text-[13px] shadow-[0_1px_0_var(--line)] last:shadow-none ${t.label.startsWith('AI') ? 'bg-[color-mix(in_oklab,var(--accent)_7%,var(--surface))]' : ''}`}>
            <span className={t.label.startsWith('AI') ? 'text-ink' : 'text-ink-2'}>{t.label}</span>
            <span aria-hidden className="h-1.5 rounded-full bg-surface-2">
              <span className="block h-full rounded-full bg-[var(--accent)]" style={{ width: `${(t.count / max) * 100}%` }} />
            </span>
            <span className="tnum justify-self-end text-[12.5px] text-ink">{t.pct}%</span>
          </li>
        ))}
      </ul>
    </div>
  )
}

export function StatsArt() {
  return (
    <div aria-hidden className="pointer-events-none relative -mr-6 mb-8 [mask-image:linear-gradient(90deg,transparent,#000_30%)] sm:absolute sm:right-0 sm:top-7 sm:mb-0 sm:mr-0 sm:w-[56%] sm:max-w-[440px]">
      <StatsPanel className="rounded-l-[8px]" />
    </div>
  )
}

export function KitsArt() {
  return (
    <div aria-hidden className="pointer-events-none relative -mr-6 mb-8 [mask-image:linear-gradient(90deg,transparent,#000_30%)] sm:absolute sm:right-0 sm:top-7 sm:mb-0 sm:mr-0 sm:w-[56%] sm:max-w-[440px]">
      <AltPanel className="rounded-l-[8px]" rows={KIT_ALTS} label="Agent UI kits" />
    </div>
  )
}

export function BlocksArt() {
  return (
    <div aria-hidden className="pointer-events-none relative -mr-6 mb-8 [mask-image:linear-gradient(90deg,transparent,#000_30%)] sm:absolute sm:right-0 sm:top-7 sm:mb-0 sm:mr-0 sm:w-[56%] sm:max-w-[440px]">
      <AltPanel className="rounded-l-[8px]" rows={BLOCK_ALTS} label="Instead of shadcnblocks" />
    </div>
  )
}

export function AlternativesArt() {
  return (
    <div aria-hidden className="pointer-events-none relative -mr-6 mb-8 [mask-image:linear-gradient(90deg,transparent,#000_30%)] sm:absolute sm:right-0 sm:top-7 sm:mb-0 sm:mr-0 sm:w-[56%] sm:max-w-[440px]">
      <AltPanel className="rounded-l-[8px]" />
    </div>
  )
}

/* The React diff viewers, by what they take and whether they install on React 19 (npm, checked Dec 7, 2026).
   The one that doesn't is the one people search for, so its row carries the amber of something that needs you. */
export const DIFFS: { name: string; input: string; ok: boolean; extra?: boolean }[] = [
  { name: 'react-diff-viewer', input: 'Strings', ok: false },
  { name: 'react-diff-viewer-continued', input: 'Strings', ok: true },
  { name: 'react-diff-view', input: 'Git patch', ok: true },
  { name: '@git-diff-view/react', input: 'Files or patch', ok: true },
  { name: '@pierre/diffs', input: 'Files or patch', ok: true },
  { name: 'Monaco DiffEditor', input: 'Strings', ok: true, extra: true },
  { name: 'CodeMirror merge', input: 'Strings', ok: true, extra: true },
]

export function DiffsPanel({ className = 'rounded-[8px]', all = false }: { className?: string; all?: boolean }) {
  return (
    <div className={`overflow-hidden bg-surface shadow-[0_0_0_1px_var(--line)] ${className}`}>
      <p className="grid grid-cols-[1fr_auto_64px] gap-4 px-4 py-2.5 text-[12px] text-ink-3 shadow-[0_1px_0_var(--line)]">
        <span>React diff viewers</span>
        <span>Input</span>
        <span className="justify-self-end">React 19</span>
      </p>
      <ul>
        {DIFFS.filter((d) => all || !d.extra).map((d) => (
          <li key={d.name} className={`grid grid-cols-[1fr_auto_64px] items-center gap-4 px-4 py-2.5 text-[13px] shadow-[0_1px_0_var(--line)] last:shadow-none ${d.ok ? '' : 'bg-[color-mix(in_oklab,#d97706_6%,var(--surface))]'}`}>
            <span className="truncate font-mono text-[12.5px] text-ink-2">{d.name}</span>
            <span className="text-[12px] text-ink-3">{d.input}</span>
            {d.ok ? (
              <span className="justify-self-end text-[12px] text-ink-3">Yes</span>
            ) : (
              <span className="flex items-center gap-1.5 justify-self-end text-[12px] text-[#b45309]">
                <span className="size-1.5 rounded-full bg-[#d97706]" /> No
              </span>
            )}
          </li>
        ))}
      </ul>
    </div>
  )
}

export function DiffsArt({ tall = false }: { tall?: boolean }) {
  return (
    <div aria-hidden className={`pointer-events-none relative -mr-6 mb-8 [mask-image:linear-gradient(90deg,transparent,#000_30%)] sm:absolute sm:right-0 sm:top-7 sm:mb-0 sm:mr-0 ${tall ? 'sm:w-[58%] sm:max-w-[480px]' : 'sm:w-[56%] sm:max-w-[440px]'}`}>
      <DiffsPanel className="rounded-l-[8px]" all={tall} />
    </div>
  )
}

/* AI SDK majors and how long each is supported (Vercel, AI SDK 7.1 post, Dec 3, 2026). The one running out this month
   carries the amber of something that needs you. */
export const VERSIONS: { v: string; status: string; until: string; soon?: boolean; now?: boolean }[] = [
  { v: 'ai@5', status: 'Support ends', until: 'Dec 31, 2026', soon: true },
  { v: 'ai@6', status: 'Bug fixes until', until: 'Jun 1, 2027' },
  { v: 'ai@7', status: 'Current', until: 'Latest', now: true },
]

export function VersionsPanel({ className = 'rounded-[8px]' }: { className?: string }) {
  return (
    <div className={`overflow-hidden bg-surface shadow-[0_0_0_1px_var(--line)] ${className}`}>
      <p className="grid grid-cols-[72px_1fr_auto] gap-4 px-4 py-2.5 text-[12px] text-ink-3 shadow-[0_1px_0_var(--line)]">
        <span>Version</span>
        <span>Support</span>
        <span />
      </p>
      <ul>
        {VERSIONS.map((r) => (
          <li key={r.v} className={`grid grid-cols-[72px_1fr_auto] items-center gap-4 px-4 py-2.5 text-[13px] shadow-[0_1px_0_var(--line)] last:shadow-none ${r.soon ? 'bg-[color-mix(in_oklab,#d97706_6%,var(--surface))]' : ''}`}>
            <span className="font-mono text-[12.5px] text-ink-2">{r.v}</span>
            <span className="truncate text-[12px] text-ink-3">{r.status}</span>
            {r.soon ? (
              <span className="flex items-center gap-1.5 justify-self-end whitespace-nowrap text-[12px] text-[#b45309]">
                <span className="size-1.5 rounded-full bg-[#d97706]" /> {r.until}
              </span>
            ) : (
              <span className={`justify-self-end whitespace-nowrap text-[12px] ${r.now ? 'text-ink' : 'text-ink-3'}`}>{r.until}</span>
            )}
          </li>
        ))}
      </ul>
    </div>
  )
}

export function VersionsArt({ tall = false }: { tall?: boolean }) {
  return (
    <div aria-hidden className={`pointer-events-none relative -mr-6 mb-8 [mask-image:linear-gradient(90deg,transparent,#000_30%)] sm:absolute sm:right-0 sm:top-7 sm:mb-0 sm:mr-0 ${tall ? 'sm:w-[58%] sm:max-w-[480px]' : 'sm:w-[56%] sm:max-w-[440px]'}`}>
      <VersionsPanel className="rounded-l-[8px]" />
    </div>
  )
}

/* A team of agents at a glance, the way the agent status piece draws them: colour only for status, blue working, amber
   needs a person, green done. The amber row is the one the guide is about. */
const AGENTS: { name: string; doing: string; state: 'working' | 'waiting' | 'done' }[] = [
  { name: 'Support agent', doing: 'Refund $86.00 to Maya Chen', state: 'waiting' },
  { name: 'Research agent', doing: 'Reading 14 sources', state: 'working' },
  { name: 'Coding agent', doing: 'Opened PR #482, 3 files', state: 'done' },
  { name: 'Billing agent', doing: 'Checking 212 invoices', state: 'working' },
]
const AGENT_LABEL = { working: 'Working', waiting: 'Needs you', done: 'Done' }
const AGENT_DOT = { working: 'bg-[var(--accent)]', waiting: 'bg-[#d97706]', done: 'bg-[#16a34a]' }

export function AgentsPanel({ className = 'rounded-[8px]' }: { className?: string }) {
  return (
    <div className={`overflow-hidden bg-surface shadow-[0_0_0_1px_var(--line)] ${className}`}>
      <p className="px-4 py-2.5 text-[12px] text-ink-3 shadow-[0_1px_0_var(--line)]">Agents</p>
      <ul>
        {AGENTS.map((a) => (
          <li key={a.name} className={`grid grid-cols-[1fr_auto] items-center gap-4 px-4 py-2.5 shadow-[0_1px_0_var(--line)] last:shadow-none ${a.state === 'waiting' ? 'bg-[color-mix(in_oklab,#d97706_6%,var(--surface))]' : ''}`}>
            <span className="min-w-0">
              <span className="block truncate text-[13px] text-ink">{a.name}</span>
              <span className="block truncate text-[12px] text-ink-3">{a.doing}</span>
            </span>
            <span className={`flex items-center gap-1.5 whitespace-nowrap text-[12px] ${a.state === 'waiting' ? 'text-[#b45309]' : 'text-ink-3'}`}>
              <span className={`size-1.5 rounded-full ${AGENT_DOT[a.state]}`} /> {AGENT_LABEL[a.state]}
            </span>
          </li>
        ))}
      </ul>
    </div>
  )
}

export function AgentsArt({ tall = false }: { tall?: boolean }) {
  return (
    <div aria-hidden className={`pointer-events-none relative -mr-6 mb-8 [mask-image:linear-gradient(90deg,transparent,#000_30%)] sm:absolute sm:right-0 sm:top-7 sm:mb-0 sm:mr-0 ${tall ? 'sm:w-[58%] sm:max-w-[480px]' : 'sm:w-[56%] sm:max-w-[440px]'}`}>
      <AgentsPanel className="rounded-l-[8px]" />
    </div>
  )
}

export const ART: Record<'approvals' | 'blocks' | 'comparison' | 'migrate' | 'alternatives' | 'copilot' | 'kits' | 'stats' | 'diffs' | 'versions' | 'agents', (p: { tall?: boolean }) => React.JSX.Element> = {
  approvals: ApprovalsArt,
  blocks: BlocksArt,
  kits: KitsArt,
  stats: StatsArt,
  copilot: CopilotArt,
  comparison: ComparisonArt,
  migrate: MigrateArt,
  alternatives: AlternativesArt,
  diffs: DiffsArt,
  versions: VersionsArt,
  agents: AgentsArt,
}
