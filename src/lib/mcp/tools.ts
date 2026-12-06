/* The Detent MCP tools. Everything is read from the catalog in memory; only Pro calls touch the database (one key
   check, cached). Answers are plain markdown for the agent, kept short so they don't eat its context. See MCP.md. */
import { ENTRIES } from '@/catalog/meta'
import { BLOCKS } from '@/catalog/blocks'
import { TEMPLATES } from '@/catalog/templates'
import { PLANS, SITE, installCommand, isProBlock, isProComponent } from '@/catalog/pro'
import { GUIDE, PRO_ENV, PRO_REGISTRY, importOf } from '@/catalog/agent'
import { SEARCH } from '@/catalog/search'
import { checkLicence } from '@/catalog/licence'
import { renderMarkdown, renderMarkdownRich } from '@/lib/md/registry'
import { planItem } from '@pro-server'

type Kind = 'component' | 'block' | 'template'
type Piece = { id: string; kind: Kind; name: string; pro: boolean; line: string; use?: string; avoid?: string; instead?: string; words: [string, number][] }

const PRICE = `$${PLANS[0].price} once, every update for life`
const PRO_URL = `${SITE}/pro`
const ACCOUNT_URL = `${SITE}/account`

/* ---------- the catalog, flattened once per isolate ---------- */

const PIECES: Piece[] = [
  ...ENTRIES.map((e): Piece => {
    const g = GUIDE[e.id]
    return { id: e.id, kind: 'component', name: e.name, pro: isProComponent(e.id), line: e.line, use: g?.use, avoid: g?.avoid, instead: g?.instead, words: [[`${e.id} ${e.name}`, 6], [SEARCH[e.id] ?? '', 3], [g?.use ?? '', 3], [e.line, 2], [e.category, 1], [e.details.join(' '), 1]] }
  }),
  ...BLOCKS.map((b): Piece => ({ id: b.id, kind: 'block', name: b.name, pro: isProBlock(b.id), line: b.line, words: [[`${b.id} ${b.name}`, 6], [SEARCH[b.id] ?? '', 3], [b.short, 3], [b.line, 2], [b.details.join(' '), 1]] })),
  ...TEMPLATES.map((t): Piece => ({ id: t.id, kind: 'template', name: t.name, pro: true, line: t.line, words: [[`${t.id} ${t.name} template`, 6], [t.suits, 3], [t.details.join(" "), 2], [t.line, 2], [t.parts.map((p) => `${p.name} ${p.line}`).join(' '), 1]] })),
].map((p) => ({ ...p, words: p.words.map(([text, w]) => [text.toLowerCase(), w] as [string, number]) }))

const byId = (id: string) => PIECES.find((p) => p.id === id) ?? PIECES.find((p) => p.kind === 'template' && `template-${p.id}` === id) ?? null

const STOP = new Set(['a', 'an', 'the', 'for', 'to', 'of', 'and', 'or', 'in', 'on', 'with', 'my', 'our', 'that', 'this', 'is', 'it', 'i', 'we', 'need', 'want', 'some', 'something', 'component', 'components', 'react', 'ui', 'shadcn', 'detent', 'show', 'add', 'make', 'build'])
const tokens = (q: string) => [...new Set(q.toLowerCase().split(/[^a-z0-9]+/).filter((t) => t.length > 1 && !STOP.has(t)))]
const stem = (t: string) => t.replace(/(ies|es|s|ing|ed)$/, '') || t

function score(p: Piece, terms: string[]): number {
  let total = 0
  for (const term of terms) {
    const root = stem(term)
    let best = 0
    for (const [text, w] of p.words) if (w > best && (text.includes(term) || (root.length > 2 && text.includes(root)))) best = w
    total += best
  }
  return total
}

const tier = (p: Piece) => (p.pro ? 'Pro' : 'free')
const kindName = (k: Kind) => (k === 'component' ? 'component' : k === 'block' ? 'block (whole screen)' : 'template (whole app or site)')

function lineOf(p: Piece): string {
  const parts = [`- **${p.id}** · ${kindName(p.kind)} · ${tier(p)}: ${p.use ?? p.line}`]
  if (p.avoid) parts.push(`  Not for: ${p.avoid.replace(/\.$/, '')}${p.instead ? ` (use ${p.instead})` : ''}.`)
  return parts.join('\n')
}

/* ---------- Pro keys ---------- */

type Check = Awaited<ReturnType<typeof checkLicence>>
const keyCache = new Map<string, { check: Check; at: number }>()
const checksByIp = new Map<string, { n: number; start: number }>()
const KEY_TTL = 10 * 60_000
const CHECKS_PER_MINUTE = 30

async function digest(key: string) {
  const bytes = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(key))
  return Array.from(new Uint8Array(bytes), (b) => b.toString(16).padStart(2, '0')).join('')
}

export type KeyState = { state: 'missing' } | { state: 'busy' } | { state: 'unavailable' } | { state: 'rejected'; reason: string } | { state: 'ok' }

export async function keyState(key: string | null, ip: string): Promise<KeyState> {
  if (!key) return { state: 'missing' }
  const id = await digest(key)
  const hit = keyCache.get(id)
  if (hit && Date.now() - hit.at < KEY_TTL) return hit.check.ok ? { state: 'ok' } : { state: 'rejected', reason: hit.check.reason }
  const now = Date.now()
  const seen = checksByIp.get(ip)
  if (seen && now - seen.start < 60_000) {
    if (seen.n >= CHECKS_PER_MINUTE) return { state: 'busy' }
    seen.n++
  } else {
    if (checksByIp.size > 5000) checksByIp.clear()
    checksByIp.set(ip, { n: 1, start: now })
  }
  let check: Check
  try {
    check = await checkLicence(key)
  } catch {
    return { state: 'unavailable' }
  }
  if (keyCache.size > 5000) keyCache.clear()
  keyCache.set(id, { check, at: now })
  return check.ok ? { state: 'ok' } : { state: 'rejected', reason: check.reason }
}

const CONNECT_KEY = `Pass the key to this MCP server as a header, \`Authorization: Bearer <key>\` (Claude Code: \`claude mcp add --transport http detent ${SITE}/mcp --header "Authorization: Bearer <key>"\`). Keys are made at ${ACCOUNT_URL} after buying Pro.`

function keyProblem(k: KeyState): string | null {
  if (k.state === 'ok') return null
  if (k.state === 'missing') return `This needs a Detent Pro key, and this MCP connection has none. ${CONNECT_KEY} No key yet? Detent Pro is ${PRICE}: ${PRO_URL}`
  if (k.state === 'busy') return 'Too many key checks from here in the last minute. Wait a minute and try again.'
  if (k.state === 'unavailable') return 'The key check is unavailable right now. Wait a minute and try again.'
  return `The Detent Pro key was rejected: ${k.reason} Make or copy a working key at ${ACCOUNT_URL} and update the MCP header. Still stuck: hello@detentui.com`
}

/* ---------- tools ---------- */

export type Ctx = { key: string | null; ip: string }
export type ToolResult = { text: string; isError?: boolean }
type Args = Record<string, unknown>

const str = (v: unknown) => (typeof v === 'string' ? v.trim() : '')
// What the agent sent, echoed back short.
const shown = (q: string) => (q.length > 80 ? `${q.slice(0, 80)}…` : q)

async function find(args: Args): Promise<ToolResult> {
  const query = str(args.query)
  const kind = (['component', 'block', 'template'] as const).find((k) => k === args.kind)
  const limit = Math.min(Math.max(Number(args.limit) || 6, 1), 8)
  const pool = kind ? PIECES.filter((p) => p.kind === kind) : PIECES
  const terms = tokens(query)
  // A query of only filler words ("the", "x") names nothing: say so rather than answer with the whole catalog.
  if (query && !terms.length) return { text: `Nothing in Detent matches "${shown(query)}". Describe what the piece does, like "model picker" or "usage chart", or call \`find\` with no query to see every piece.` }

  if (!terms.length) {
    const groups = (['component', 'block', 'template'] as const).filter((k) => !kind || k === kind)
    const text = [
      `Everything in Detent${kind ? ` (${kind}s)` : ''}. Call \`get\` with an id for when to use it, props and an example.`,
      ...groups.flatMap((k) => ['', `## ${k[0].toUpperCase()}${k.slice(1)}s`, ...pool.filter((p) => p.kind === k).map((p) => `- ${p.id} · ${tier(p)}: ${(p.use ?? p.line).split('. ')[0].replace(/\.$/, '')}`)]),
    ].join('\n')
    return { text }
  }

  const ranked = pool.map((p) => ({ p, s: score(p, terms) })).filter((r) => r.s > 0).sort((a, b) => b.s - a.s || Number(a.p.pro) - Number(b.p.pro))
  // Weak matches (a third of the best score or less) are noise next to a strong one.
  const floor = (ranked[0]?.s ?? 0) / 3
  const top = ranked.filter((r) => r.s > floor).slice(0, limit).map((r) => r.p)
  if (!top.length) return { text: `Nothing in Detent matches "${shown(query)}". Call \`find\` with no query to see every piece, or build it with the project's own components.` }

  const pro = top.some((p) => p.pro)
  return {
    text: [
      `Detent pieces for "${shown(query)}", best match first:`,
      '',
      ...top.map(lineOf),
      '',
      `Next: call \`get\` with an id before using it (when to use, placement, props, example), then \`install\` with the ids you picked.`,
      ...(pro ? ['', `Pro pieces need Detent Pro (${PRICE}): ${PRO_URL}. If the user has no Pro, offer a free piece only when it genuinely does the same job.`] : []),
    ].join('\n'),
  }
}

async function get(args: Args): Promise<ToolResult> {
  const id = str(args.id).replace(/^@detent(-pro)?\//, '')
  const p = byId(id)
  if (!p) {
    const near = PIECES.map((x) => ({ x, s: score(x, tokens(id)) })).filter((r) => r.s > 0).sort((a, b) => b.s - a.s).slice(0, 3).map((r) => r.x.id)
    return { text: `There's no "${id}" in Detent.${near.length ? ` Did you mean ${near.map((n) => `\`${n}\``).join(', ')}?` : ''} Call \`find\` to search by what you're building.`, isError: true }
  }
  const path = p.kind === 'component' ? `/components/${p.id}` : p.kind === 'block' ? `/blocks/${p.id}` : `/templates/${p.id}`
  const { content } = p.kind === 'template' ? renderMarkdown(path) : await renderMarkdownRich(path)
  if (!content) return { text: `Couldn't load the doc for ${p.id}. It's also at ${SITE}${path}.md`, isError: true }
  const head = p.pro ? `${p.name} is part of Detent Pro (${PRICE}, ${PRO_URL}). Check the user has Pro before installing it; \`check_key\` tells you.\n\n` : ''
  return { text: head + content }
}

async function install(args: Args): Promise<ToolResult> {
  const given = Array.isArray(args.ids) ? args.ids : typeof args.ids === 'string' ? args.ids.split(/[\s,]+/) : []
  const ids = [...new Set(given.map(str).map((s) => s.replace(/^@detent(-pro)?\//, '')).filter(Boolean))].slice(0, 20)
  if (!ids.length) return { text: 'Pass `ids`: the Detent pieces to install, from `find`.', isError: true }
  const found = ids.map((id) => ({ id, p: byId(id) }))
  const missing = found.filter((f) => !f.p).map((f) => f.id)
  if (missing.length) return { text: `Not in Detent: ${missing.join(', ')}. Call \`find\` to get the right ids.`, isError: true }
  const pieces = found.map((f) => f.p!)
  const pro = pieces.filter((p) => p.pro)
  const target = (p: Piece) => (p.kind === 'template' ? `@detent-pro/template-${p.id}` : installCommand(p.id, !p.pro).replace(/^npx shadcn add /, ''))
  const command = `npx shadcn@latest add ${pieces.map(target).join(' ')}`
  const imports = pieces.filter((p) => p.kind !== 'template').map((p) => [p, importOf(p.id)] as const).filter(([, from]) => from)

  const steps = [
    'Check package.json: Detent needs React 19 and Tailwind CSS v4. If either is missing or older, stop and tell the user.',
    'If the project root has no components.json, run `npx shadcn@latest init --defaults --yes` there.',
    ...(pro.length
      ? [
          `${pro.map((p) => p.id).join(', ')} ${pro.length === 1 ? 'is' : 'are'} Pro. In components.json, add inside "registries" (keep what's there):\n\n\`\`\`json\n{\n  ${PRO_REGISTRY.replace(/\n/g, '\n  ')}\n}\n\`\`\`\n\nand put \`${PRO_ENV}=<key>\` in .env.local (make sure .gitignore covers it). Ask the user for the key; never invent one or print it back. Check it with \`npx shadcn@latest view @detent-pro/theme\`. If the user has no Pro, leave the Pro pieces out and tell them what they'd add (${PRO_URL}).`,
        ]
      : []),
    `Install from the project root:\n\n\`\`\`bash\n${command}\n\`\`\``,
    'Make sure the root layout (in Next.js, app/layout.tsx) wraps its children once in `<MotionConfig reducedMotion="user">` from motion/react. Add it only if it is not there.',
    ...(imports.length ? [`Import from:\n${imports.map(([p, from]) => `- ${p.id}: \`${from}\``).join('\n')}\n\nCall \`get\` for each piece's props, placement and example, and pass the project's real data, not the demo values.`] : []),
    'Detent pieces are client components: pass them functions only from a client component.',
    `If AGENTS.md or CLAUDE.md has no Detent section yet, add the block from ${SITE}/agents.md so later tasks pick the right pieces.`,
    "Run the project's typecheck and tell the user what you added and where.",
  ]
  return { text: [`Steps to add ${pieces.map((p) => p.id).join(', ')}:`, '', ...steps.map((s, i) => `${i + 1}. ${s}`)].join('\n') }
}

type PlanFile = { title?: string; description?: string; files?: { content?: string }[] }
const planGuide = () => planItem('plans') as PlanFile | null
const PLAN_LINE = /^- \*\*(.+?):\*\* `npx shadcn@latest add @detent-pro\/plan-([a-z0-9-]+)`\. (.*)$/

function planList() {
  const content = planGuide()?.files?.[0]?.content ?? ''
  return content.split('\n').map((l) => l.match(PLAN_LINE)).filter((m): m is RegExpMatchArray => !!m).map((m) => ({ name: m[1], id: m[2], says: m[3] }))
}

async function plan(args: Args, ctx: Ctx): Promise<ToolResult> {
  const id = str(args.id).replace(/^plan-/, '')
  const list = planList()
  const k = await keyState(ctx.key, ctx.ip)
  const problem = keyProblem(k)
  if (problem) {
    const menu = list.length ? `\n\nPlans in Detent Pro:\n${list.map((p) => `- ${p.name} (\`${p.id}\`): ${p.says}`).join('\n')}` : ''
    return { text: `Page plans are part of Detent Pro: a whole screen worked out, with the pieces, layout, states and copy to use.${menu}\n\n${problem}`, isError: k.state !== 'missing' }
  }
  if (!id) {
    const guide = planGuide()?.files?.[0]?.content
    return guide ? { text: `${guide}\n\nCall \`plan\` with an id for the full plan.` } : { text: 'Page plans are not available on this server right now.', isError: true }
  }
  const item = planItem(`plan-${id}`) as PlanFile | null
  const content = item?.files?.[0]?.content
  if (!content) return { text: `There's no "${id}" plan.${list.length ? ` Plans: ${list.map((p) => p.id).join(', ')}.` : ''}`, isError: true }
  return { text: content }
}

async function checkKey(_: Args, ctx: Ctx): Promise<ToolResult> {
  const k = await keyState(ctx.key, ctx.ip)
  if (k.state === 'ok')
    return { text: `The Detent Pro key works. Pro pieces, blocks, templates and page plans are open. For \`shadcn add\` the same key must also be in .env.local as ${PRO_ENV}, with the @detent-pro registry in components.json (\`install\` lists both).` }
  return { text: keyProblem(k)!, isError: k.state !== 'missing' }
}

/* ---------- the list the client sees ---------- */

const READ_ONLY = { readOnlyHint: true, destructiveHint: false, idempotentHint: true, openWorldHint: false }

export const TOOLS = [
  {
    name: 'find',
    title: 'Find Detent pieces',
    description: 'Search Detent (React components, whole-screen blocks and templates for AI products and dashboards) by what you are building, like "model picker", "approval screen" or "usage chart". Returns the best pieces with when to use each and when not. Call with no query for the whole catalog.',
    inputSchema: {
      type: 'object',
      properties: {
        query: { type: 'string', description: 'What the user is building or needs, in plain words.' },
        kind: { type: 'string', enum: ['component', 'block', 'template'], description: 'Only this kind of piece.' },
        limit: { type: 'number', description: 'How many results, 1 to 8. Default 6.' },
      },
    },
    annotations: { title: 'Find Detent pieces', ...READ_ONLY },
  },
  {
    name: 'get',
    title: 'Get a Detent piece',
    description: "One Detent piece's full doc: what it is, when to use it and not, where it goes on the page, its props, a working example and its install command. Call before using a piece.",
    inputSchema: { type: 'object', properties: { id: { type: 'string', description: 'The piece id from find, like "models" or "agent-dashboard".' } }, required: ['id'] },
    annotations: { title: 'Get a Detent piece', ...READ_ONLY },
  },
  {
    name: 'install',
    title: 'Install Detent pieces',
    description: "The exact steps and the one shadcn command to add Detent pieces to this project, including Pro setup when a piece needs it. Doesn't change anything itself: run the steps it gives.",
    inputSchema: { type: 'object', properties: { ids: { type: 'array', items: { type: 'string' }, description: 'Piece ids from find.' } }, required: ['ids'] },
    annotations: { title: 'Install Detent pieces', ...READ_ONLY },
  },
  {
    name: 'plan',
    title: 'Plan a whole page',
    description: 'A Detent Pro page plan: a whole screen (like an agent dashboard, settings or onboarding) worked out with the pieces, layout, states and copy to use. With no id, lists the plans. Needs a Detent Pro key on this connection.',
    inputSchema: { type: 'object', properties: { id: { type: 'string', description: 'The plan id. Leave out to list them.' } } },
    annotations: { title: 'Plan a whole page', ...READ_ONLY },
  },
  {
    name: 'check_key',
    title: 'Check the Pro key',
    description: 'Checks the Detent Pro key on this MCP connection and says exactly what to fix if it is missing or rejected.',
    inputSchema: { type: 'object', properties: {} },
    annotations: { title: 'Check the Pro key', ...READ_ONLY },
  },
] as const

const HANDLERS: Record<string, (args: Args, ctx: Ctx) => Promise<ToolResult>> = { find, get, install, plan, check_key: checkKey }

export async function callTool(name: string, args: Args, ctx: Ctx): Promise<ToolResult | null> {
  const handler = HANDLERS[name]
  return handler ? handler(args ?? {}, ctx) : null
}

export const INSTRUCTIONS = `Detent (${SITE}) is a library of React components, whole-screen blocks and templates for AI products and dashboards, installed with the shadcn CLI as source the project owns. Use find to pick pieces by what the user is building, get before using one (props, placement, example), and install for the exact steps. Never write a Detent piece from memory; install it. Pro pieces need a Detent Pro key: check_key says whether this connection has one.`

export const catalogSize = () => ({ components: ENTRIES.length, blocks: BLOCKS.length, templates: TEMPLATES.length })
