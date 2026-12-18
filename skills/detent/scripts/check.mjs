#!/usr/bin/env node
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs'
import { dirname, join, relative } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = process.cwd()
const here = dirname(fileURLToPath(import.meta.url))
const tokens = JSON.parse(readFileSync(join(here, 'detent-tokens.json'), 'utf8'))
const read = (p) => {
  try {
    return readFileSync(join(root, p), 'utf8')
  } catch {
    return null
  }
}
const SKIP = new Set(['node_modules', '.next', 'dist', 'build', 'out', '.git', '.turbo', '.vercel', '.agents', '.claude', '.cursor'])
const walk = (dir, test, found = []) => {
  let names = []
  try {
    names = readdirSync(dir)
  } catch {
    return found
  }
  for (const name of names) {
    if (SKIP.has(name)) continue
    const full = join(dir, name)
    let st
    try {
      st = statSync(full)
    } catch {
      continue
    }
    if (st.isDirectory()) walk(full, test, found)
    else if (test(full)) found.push(full)
  }
  return found
}
const esc = (s) => s.replace(/[-/\\^$*+?.()|[\]{}]/g, '\\$&')

const lines = []
const todo = []
const ok = (s) => lines.push(`  ✓ ${s}`)
const no = (s, fix) => {
  lines.push(`  ✗ ${s}`)
  if (fix && !todo.some((t) => t.split('  (')[0] === fix.split('  (')[0])) todo.push(fix)
}
const note = (s) => lines.push(`  · ${s}`)

const pkg = JSON.parse(read('package.json') ?? '{}')
const deps = { ...pkg.dependencies, ...pkg.devDependencies }
const major = (v) => Number(String(v ?? '').replace(/^[^\d]*/, '').split('.')[0]) || null

lines.push('Project')
const react = major(deps.react)
const tw = major(deps.tailwindcss)
const framework = deps.next ? `Next.js ${deps.next}` : deps.vite ? `Vite ${deps.vite}` : deps['react-router'] ? 'React Router' : 'unknown framework'
note(framework)
if (react === null) no('React not found in package.json', 'Detent needs a React 19 project.')
else if (react < 19) no(`React ${deps.react}: Detent needs React 19`, 'Tell the user Detent needs React 19; do not backport.')
else ok(`React ${deps.react}`)
if (tw === null) no('Tailwind CSS not found', 'Detent needs Tailwind CSS v4.')
else if (tw < 4) no(`Tailwind ${deps.tailwindcss}: Detent needs Tailwind v4`, 'Tell the user Detent needs Tailwind v4; do not backport.')
else ok(`Tailwind CSS ${deps.tailwindcss}`)
const src = existsSync(join(root, 'src')) ? 'src/' : ''

lines.push('', 'Detent')
const shadcn = read('components.json')
let cfg = null
try {
  cfg = shadcn ? JSON.parse(shadcn) : null
} catch {}
if (!cfg) no('No components.json', 'Run: npx shadcn@latest init --defaults --yes')
else ok(`components.json (alias ${cfg.aliases?.components ?? '@/components'})`)
const detentCss = [`${src}components/detent/detent.css`, 'components/detent/detent.css', 'src/components/detent/detent.css'].find((p) => existsSync(join(root, p)))
const detentDir = detentCss ? dirname(detentCss) : null
if (!detentCss) no('Detent theme not installed', 'Run: npx shadcn@latest add https://detentui.com/r/theme')
else ok(`Theme at ${detentCss}`)
const pieces = detentDir ? ['components', 'blocks'].flatMap((k) => readdirSyncSafe(join(root, detentDir, k)).map((n) => `${n}${k === 'blocks' ? ' (block)' : ''}`)) : []
function readdirSyncSafe(d) {
  try {
    return readdirSync(d).filter((n) => statSync(join(d, n)).isDirectory())
  } catch {
    return []
  }
}
if (pieces.length) ok(`Pieces installed: ${pieces.join(', ')}`)
else if (detentCss) note('No pieces installed yet')
if (deps.motion) ok(`motion ${deps.motion}`)
else if (detentCss) no('motion is not installed', 'Run: npm i motion')
const code = walk(root, (f) => /\.(tsx|jsx)$/.test(f)).map((f) => readFileSync(f, 'utf8'))
if (code.some((c) => /MotionConfig[^>]*reducedMotion=["']user["']/.test(c))) ok('MotionConfig reducedMotion="user" is set')
else if (detentCss) no('No <MotionConfig reducedMotion="user"> at the root', 'Wrap the root layout once in <MotionConfig reducedMotion="user"> from motion/react.')
if (deps['next-themes'] || code.some((c) => /data-theme|dataset\.theme|classList\.(add|toggle|remove)\(["']dark/.test(c))) ok('The project handles light and dark')
else if (detentCss) no('Nothing sets .dark or data-theme on <html>', 'Add next-themes with attribute="class" (see installation.md).')
const rules = ['AGENTS.md', 'CLAUDE.md'].find((p) => (read(p) ?? '').includes('detent:start'))
if (rules) ok(`Detent agent rules in ${rules}`)
else if (detentCss) no('No Detent agent rules in AGENTS.md or CLAUDE.md', 'Append https://detentui.com/agents.md to AGENTS.md.')

lines.push('', 'Detent Pro')
const pro = cfg?.registries?.['@detent-pro']
const env = read('.env.local') ?? ''
const hasKey = /^DETENT_PRO_KEY=\S+/m.test(env)
if (pro) ok(`@detent-pro registry: ${pro.url ?? pro}`)
else note('No @detent-pro registry (free pieces only)')
if (hasKey) ok('DETENT_PRO_KEY is set in .env.local (not shown)')
else if (pro) no('The registry is set but DETENT_PRO_KEY is missing from .env.local', 'Ask the user to add their key to .env.local; never make one up.')
const plans = readdirSyncSafe(join(root, '.detent')).length || existsSync(join(root, '.detent/plans')) ? walk(join(root, '.detent'), (f) => f.endsWith('.md')).map((f) => relative(root, f)) : []
if (plans.length) ok(`Page plans: ${plans.join(', ')}`)

lines.push('', 'Design system')
const css = walk(root, (f) => f.endsWith('.css') && !(detentDir && relative(root, f).startsWith(detentDir)))
const own = css.map((f) => readFileSync(f, 'utf8')).join('\n')
const defined = (name) => new RegExp(`(^|[^a-z0-9-])${esc(name)}\\s*:`, 'm').test(own)
const clash = [...tokens.plain.filter(defined), ...tokens.theme.filter(defined)]
const done = (() => {
  try {
    return JSON.parse(read('.detent/namespace.json') ?? '{}').names ?? []
  } catch {
    return []
  }
})()
const open = clash.filter((n) => !done.includes(n))
if (!css.length) note('No stylesheets of its own')
else if (!clash.length) ok("No clashes: the project's CSS defines none of Detent's token names")
else if (!open.length) ok(`Clashing tokens already namespaced: ${done.join(' ')}`)
else {
  no(`The project defines ${open.length} of Detent's token names: ${open.join(' ')}`, `Run: node ${relative(root, join(here, 'namespace.mjs'))}  (after installing the theme and pieces, and again after every new piece)`)
  note(detentCss ? 'Installing Detent as is would recolour the app wherever these names are used.' : 'Installing the theme as is would recolour the app wherever these names are used.')
}
const SHADCN = ['--background', '--foreground', '--card', '--muted-foreground']
const BORROWED = ['--background', '--foreground', '--card', '--popover', '--primary', '--muted', '--muted-foreground', '--accent', '--border', '--input', '--destructive']
const shadcnThemed = SHADCN.every(defined)
const reused = BORROWED.filter(defined)
if (shadcnThemed) ok("shadcn-themed: Detent's pieces will follow the project's shadcn colours")
else if (reused.length) {
  const done2 = (() => { try { return JSON.parse(read('.detent/namespace.json') ?? '{}').standalone ?? [] } catch { return [] } })()
  if (reused.every((v) => done2.includes(v))) ok(`Detent uses its own values for ${reused.join(' ')}`)
  else {
    no(`Not shadcn-themed, but defines ${reused.join(' ')} for its own use; Detent would borrow them and read the wrong colours`, `Run: node ${relative(root, join(here, 'namespace.mjs'))}`)
  }
}
if (/prefers-color-scheme:\s*dark/.test(own) && detentCss) {
  const t = read(detentCss) ?? ''
  if (t.includes(':root:not([data-theme="light"]):not(.light)')) ok('Detent follows the system dark mode like the project')
  else no('The project goes dark with the system (prefers-color-scheme) but Detent only follows .dark or data-theme', `Run: node ${relative(root, join(here, 'namespace.mjs'))}`)
}
const own2 = own.match(/--(primary|accent|brand)[a-z0-9-]*\s*:/g)
if (own2) note(`Its own accent: ${[...new Set(own2.map((s) => s.replace(/\s*:$/, '')))].slice(0, 4).join(' ')}. Keep it; don't replace it with Detent's.`)

console.log(lines.join('\n'))
// In a project with its own design system, adding Detent is the user's call: say so before the steps.
const ownSystem = !detentCss && (clash.length > 0 || reused.length > 0)
console.log(
  todo.length
    ? `\n${detentCss ? 'To do, in order:' : ownSystem ? 'To add Detent, in order (this project has its own design system: only after the user says yes to Detent):' : 'To set Detent up, in order:'}\n${todo.map((t, i) => `  ${i + 1}. ${t}`).join('\n')}`
    : '\nEverything Detent needs is in place.',
)
