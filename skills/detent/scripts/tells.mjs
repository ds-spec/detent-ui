#!/usr/bin/env node
// Finds the template tells in source code, with file and line, so a review can cite where each one lives.
// Usage: node tells.mjs [paths…] [--all] [--json out.json]
//   paths  files or folders to scan (default: the project, without node_modules, shadcn's ui/ and Detent's own pieces)
//   --all  also scan components/ui and components/detent
import { readFileSync, readdirSync, statSync, writeFileSync } from 'node:fs'
import { join, relative } from 'node:path'

const args = process.argv.slice(2)
const jsonAt = args.indexOf('--json')
const jsonOut = jsonAt === -1 ? null : args[jsonAt + 1]
const all = args.includes('--all')
const root = process.cwd()
const targets = args.filter((a, i) => !a.startsWith('--') && args[i - 1] !== '--json')

const SKIP = new Set(['node_modules', '.next', 'dist', 'build', 'out', '.git', '.turbo', '.vercel', '.agents', '.claude', '.cursor', '.detent', 'coverage', 'public'])
const OWNED = /(^|\/)components\/(ui|detent)(\/|$)/
const files = []
const walk = (p) => {
  let st
  try {
    st = statSync(p)
  } catch {
    return
  }
  if (st.isDirectory()) {
    const rel = relative(root, p)
    if (SKIP.has(p.split('/').pop()) || (!all && OWNED.test(rel))) return
    for (const n of readdirSync(p)) walk(join(p, n))
  } else if (/\.(tsx|jsx|ts|js|mdx|css|html|vue|svelte|astro)$/.test(p) && !/\.(test|spec|stories|d)\.[jt]sx?$/.test(p)) files.push(p)
}
for (const t of targets.length ? targets : [root]) walk(join(root, t === root ? '' : t))

// Each tell: what it is, how it shows in code, and how loud one match is.
// "each" tells are reported line by line; "volume" tells are only a count, because one is fine and forty is the problem.
const TELLS = [
  { id: 'purple', name: 'Saturated indigo/violet/purple', re: /\b(?:bg|text|from|to|via|fill|stroke|border|ring|shadow|outline|decoration)-(?:indigo|violet|purple|fuchsia)-(?:[3-9]00|950)\b/i, test: (ln) => hexes(ln).some(isPurple), kind: 'each' },
  // Colour-to-colour gradients only: fades and masks (to transparent, black or white) are craft, not a tell.
  { id: 'gradient', name: 'Colour-to-colour gradient', re: /(?:linear|radial|conic)-gradient\((?=[^)]*(?:#[0-9a-f]{6}|\$\{))[^)]*(?:#[0-9a-f]{6}|\$\{)[^)]*(?:#[0-9a-f]{6}|\$\{)/i, test: (ln) => twGradient(ln), kind: 'each' },
  { id: 'gradient-text', name: 'Gradient text', re: /\bbg-clip-text\b|background-clip:\s*text/, kind: 'each' },
  { id: 'glow', name: 'Glow or blurred colour blob', re: /\bblur-(?:2xl|3xl|\[\d{2,}px\])\b|\bshadow-(?:indigo|violet|purple|fuchsia|blue|pink)-\d|drop-shadow-\[0_0_|box-shadow:[^;]*0 0 \d{2,}px/, kind: 'each' },
  { id: 'grid-bg', name: 'Faint grid or dot pattern behind content', re: /\b(?:GridPattern|DotPattern|bg-grid|bg-dot)|\[background-size:\d+px_\d+px\]|bg-\[linear-gradient\(to_right|radial-gradient\(circle,[^)]*1px/, kind: 'each' },
  { id: 'eyebrow', name: 'ALL-CAPS tracked eyebrow', re: /\buppercase\b[^"'`]*\btracking-(?:wide|wider|widest|\[0?\.[1-9]\d*em\])|\btracking-(?:wider|widest)\b[^"'`]*\buppercase\b/, kind: 'each' },
  { id: 'arrow', name: '"→" or arrow icon appended to a button or link', re: /(?:\w|\s)→\s*<\/|→['"`]|<(?:ArrowRight|ArrowRightIcon|ChevronRight)\b[^>]*\/>\s*<\/(?:Button|button|a|Link)>/, kind: 'each' },
  { id: 'sparkles', name: 'Sparkle icon or ✨ for "AI"', re: /\bSparkles?(?:Icon)?\b|✨/, kind: 'each' },
  { id: 'popular', name: '"Most popular" badge', re: /most popular|best value|recommended for most/i, kind: 'each' },
  { id: 'proof', name: 'Social proof that may be invented', re: /trusted by|loved by|used by (?:over )?\d|\b\d{1,3}(?:,\d{3})+\+?\s+(?:teams|users|customers|developers|companies)|\b\d+k\+\s+(?:teams|users|customers)|★★★★★|\b4\.\d\/5\b|\bSOC\s?2\b|\bISO\s?27001\b|\bGDPR compliant\b|\bHIPAA\b/i, kind: 'each' },
  { id: 'fake-names', name: 'Placeholder people and companies', re: /\b(?:John|Jane) (?:Doe|Smith)\b|\bAcme(?: Inc| Corp)?\b|\blorem ipsum\b|\bexample\.com\b/i, kind: 'each' },
  { id: 'stock-copy', name: 'Stock marketing phrase', re: /\b(?:supercharge|unlock the (?:power|full potential)|seamless(?:ly)?|revolutioni[sz]e|elevate your|game[- ]chang|next[- ]level|cutting[- ]edge|empower(?:s|ing)? (?:you|teams)|take .{1,20} to the next level|in today'?s fast[- ]paced|harness the power|effortless(?:ly)?)\b/i, kind: 'each' },
  { id: 'announce', name: 'Announcement pill above a headline', re: />\s*(?:✨\s*)?(?:(?:New|Introducing|Announcing)\s*[:·—–!-]|Now in beta|Just launched)[^<]{0,40}</, kind: 'each' },
  { id: 'numbered', name: 'Numbered markers (01 / 02 / 03)', re: /['"`>]\s*0[1-9]\s*[<'"`.]/, kind: 'each' },
  { id: 'generic-error', name: 'Error that says nothing', re: /something went wrong|an error (?:has )?occurred|oops[!,.]/i, kind: 'each' },
  { id: 'demo-chrome', name: 'Demo chrome left in the product', re: /preview data|sample data|demo mode|mock data|fake data/i, kind: 'each' },
  { id: 'pie', name: 'Pie or donut chart', re: /<(?:PieChart|Pie|Doughnut|DonutChart|RadialBarChart)\b|type:\s*['"](?:pie|doughnut|donut)['"]/, kind: 'each' },
  { id: 'sparkline', name: 'Sparklines (a tell in stat tiles; fine in table rows)', re: /\bSpark(?:line|Line|lines|Chart)\b/, kind: 'each' },
  { id: 'off-scale', name: 'Off-grid font size', re: /\btext-\[\d+\.\d+(?:px|rem)\]|font-size:\s*\d+\.5px/, kind: 'each' },
  { id: 'shadow-heavy', name: 'Heavy shadow (shadow-lg and up)', re: /\bshadow-(?:lg|xl|2xl)\b/g, kind: 'volume', loud: 12 },
  { id: 'round-heavy', name: 'Large radius (rounded-2xl and up)', re: /\brounded-(?:2xl|3xl)\b/g, kind: 'volume', loud: 20 },
  { id: 'bold', name: 'Bold and heavier weights', re: /\bfont-(?:bold|extrabold|black)\b|font-weight:\s*(?:[7-9]00|bold)/g, kind: 'volume', loud: 10 },
  { id: 'card', name: '<Card> wrappers', re: /<Card\b/g, kind: 'volume', loud: 12 },
  { id: 'raw-colour', name: 'Hard-coded Tailwind palette colours (not tokens)', re: /\b(?:bg|text|border|fill|stroke)-(?:slate|gray|zinc|neutral|stone|red|orange|amber|yellow|lime|green|emerald|teal|cyan|sky|blue|indigo|violet|purple|fuchsia|pink|rose)-\d{2,3}\b/g, kind: 'volume', loud: 40 },
]

// Any hex colour on the line whose hue sits in indigo to purple and is saturated enough to read as an accent.
function hexes(ln) {
  return [...ln.matchAll(/#([0-9a-f]{6})\b/gi)].map((m) => [0, 2, 4].map((i) => parseInt(m[1].slice(i, i + 2), 16) / 255))
}
function isPurple([r, g, b]) {
  const mx = Math.max(r, g, b)
  const mn = Math.min(r, g, b)
  const l = (mx + mn) / 2
  const d = mx - mn
  if (!d || l < 0.2 || l > 0.85) return false
  const sat = d / (1 - Math.abs(2 * l - 1))
  const h = (mx === r ? ((g - b) / d) % 6 : mx === g ? (b - r) / d + 2 : (r - g) / d + 4) * 60
  const hue = (h + 360) % 360
  return sat > 0.4 && hue >= 236 && hue <= 300
}
// Tailwind gradients between two colours. Fades (to transparent, black, white) and grey-to-grey are not tells.
const FADE = /^(?:transparent|black|white|current|inherit|bg|surface)$/
const GREY = /^(?:slate|gray|grey|zinc|neutral|stone)$/
function twGradient(ln) {
  if (!/\bbg-(?:gradient|linear|radial|conic)/.test(ln)) return false
  // Class tokens only: the "to-b" in bg-gradient-to-b is a direction, not a colour.
  const from = ln.match(/(?:^|[\s"'`:])from-([a-z]+)(?:-\d{2,3})?\b/)?.[1]
  const to = ln.match(/(?:^|[\s"'`:])(?:to|via)-([a-z]+)(?:-\d{2,3})?\b/)?.[1]
  if (!from || !to || FADE.test(from) || FADE.test(to)) return false
  return !(GREY.test(from) && GREY.test(to))
}
// Copy tells only count where a person reads them. A line that is plainly sample data (an object with a
// question, message or body field) is flagged as "in data", so the reviewer checks whether it's shown as proof.
const COPY = new Set(['proof', 'fake-names', 'stock-copy', 'generic-error'])
const inData = (ln) => /\b(?:q|question|message|body|text|content|preview|reply|subject|quote)['"]?\s*:\s*['"`]/.test(ln)

const hits = Object.fromEntries(TELLS.map((t) => [t.id, []]))
const volume = Object.fromEntries(TELLS.filter((t) => t.kind === 'volume').map((t) => [t.id, { total: 0, byFile: {} }]))
for (const f of files) {
  let text
  try {
    text = readFileSync(f, 'utf8')
  } catch {
    continue
  }
  if (text.length > 400_000) continue
  const rel = relative(root, f)
  const lines = text.split('\n')
  lines.forEach((ln, i) => {
    if (/^\s*(?:\/\/|\*|\/\*|import\s)/.test(ln)) return
    for (const t of TELLS) {
      if (t.kind === 'each') {
        if (!(t.re.test(ln) || t.test?.(ln)) || hits[t.id].length >= 25) continue
        hits[t.id].push({ at: `${rel}:${i + 1}`, text: ln.trim().slice(0, 110), data: COPY.has(t.id) && inData(ln) })
      } else {
        const n = (ln.match(t.re) ?? []).length
        if (n) {
          volume[t.id].total += n
          volume[t.id].byFile[rel] = (volume[t.id].byFile[rel] ?? 0) + n
        }
      }
    }
  })
}

if (!files.length) {
  console.log(`No files scanned. ${targets.length ? `Check the paths (${targets.join(', ')}); node_modules, build output and public/ are skipped.` : 'Run it from the project root.'}`)
  process.exit(1)
}
const out = [`Scanned ${files.length} files${all ? '' : ' (not components/ui or components/detent; pass --all to include them)'}.`, '']
let found = 0
for (const t of TELLS.filter((x) => x.kind === 'each')) {
  const h = hits[t.id]
  if (!h.length) continue
  found++
  out.push(`✗ ${t.name}: ${h.length}${h.length === 25 ? '+' : ''}`)
  for (const x of h.slice(0, 8)) out.push(`    ${x.at}  ${x.data ? '(in sample data: is it shown as proof?) ' : ''}${x.text}`)
  if (h.length > 8) out.push(`    … ${h.length - 8} more`)
}
out.push('', 'Volume (one is fine; many is the tell)')
for (const t of TELLS.filter((x) => x.kind === 'volume')) {
  const v = volume[t.id]
  const top = Object.entries(v.byFile).sort((a, b) => b[1] - a[1]).slice(0, 3).map(([f, n]) => `${f} ${n}`).join(', ')
  out.push(`  ${v.total >= t.loud ? '✗' : '·'} ${t.name}: ${v.total}${top ? `  (most in ${top})` : ''}`)
}
out.push('', found ? `${found} kinds of tell found. Confirm each on screen before reporting it: code can hold a tell the page never shows.` : 'No line-level tells found in code. Still check the screenshots: layout tells (KPI-card rows, same card everywhere) only show on screen.')
console.log(out.join('\n'))
if (jsonOut) writeFileSync(jsonOut, JSON.stringify({ files: files.length, hits, volume }, null, 2))
