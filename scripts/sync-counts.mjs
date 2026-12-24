/* Keeps every piece count in step with the catalog (src/catalog/counts.ts).

   - README.md: numbers between <!-- count:<key> --> and <!-- /count --> are rewritten from COUNTS, and each
     "· N components" line in the free catalogue is recounted from the rows of its own table.
   - The site reads COUNTS directly, so the script also scans src/ for counts typed by hand ("25 free components",
     "five website blocks") that no longer match, and fails the build if it finds one.

   Runs before every build and dev start. `node scripts/sync-counts.mjs --check` only reports, writing nothing. */

import { readFileSync, readdirSync, statSync, writeFileSync } from 'node:fs'
import path from 'node:path'
import { createJiti } from 'jiti'

const root = process.cwd()
const check = process.argv.includes('--check')
const jiti = createJiti(import.meta.url, { alias: { '@/': path.join(root, 'src/') } })
const { COUNTS, numberWord } = await jiti.import('../src/catalog/counts.ts')

const problems = []

/* 1. README */
const readmePath = path.join(root, 'README.md')
const before = readFileSync(readmePath, 'utf8')
let readme = before.replace(/<!-- count:([a-zA-Z]+) -->(.*?)<!-- \/count -->/g, (all, key) => {
  if (!(key in COUNTS)) {
    problems.push(`README.md: unknown count "${key}"`)
    return all
  }
  return `<!-- count:${key} -->${COUNTS[key]}<!-- /count -->`
})
/* Each <details> group in the free catalogue says how many rows its table has. */
let listed = 0
readme = readme.replace(/(<summary>.*?· )(\d+)( components?<\/summary>)([\s\S]*?)<\/details>/g, (all, head, _n, tail, body) => {
  const rows = body.split('\n').filter((l) => /^\| \[/.test(l)).length
  listed += rows
  return `${head}${rows}${rows === 1 ? ' component</summary>' : ' components</summary>'}${body}</details>`
})
if (listed && listed !== COUNTS.free) problems.push(`README.md lists ${listed} free components in its tables, the catalog has ${COUNTS.free}. Add or remove rows.`)
if (readme !== before) {
  if (check) problems.push('README.md counts are out of date. Run node scripts/sync-counts.mjs')
  else {
    writeFileSync(readmePath, readme)
    console.log('[counts] README.md updated')
  }
}

/* 2. Counts typed by hand in the site. A digit or number word right before a kind of piece is checked against COUNTS. */
const KIND = {
  'free components': [COUNTS.free],
  'pro components': [COUNTS.proComponents],
  components: [COUNTS.components, COUNTS.free, COUNTS.proComponents],
  'free blocks': [COUNTS.freeBlocks],
  'website blocks': [COUNTS.freeBlocks],
  'free website blocks': [COUNTS.freeBlocks],
  blocks: [COUNTS.blocks, COUNTS.freeBlocks, COUNTS.proBlocks],
  templates: [COUNTS.templates],
}
const WORDS = Object.fromEntries(Array.from({ length: 12 }, (_, n) => [numberWord(n + 1), n + 1]))
const SKIP = ['src/catalog/counts.ts', 'src/app/preview', 'src/pro', 'src/lab', 'src/app/premium-shadcn-components/libraries.ts', 'src/app/guides', 'src/app/compare']
const pattern = new RegExp(`\\b(\\d{1,3}|${Object.keys(WORDS).join('|')}|both) (${Object.keys(KIND).sort((a, b) => b.length - a.length).join('|')})\\b`, 'gi')

const walk = (dir) =>
  readdirSync(dir).flatMap((name) => {
    const p = path.join(dir, name)
    const rel = path.relative(root, p)
    if (SKIP.some((s) => rel.startsWith(s))) return []
    if (statSync(p).isDirectory()) return walk(p)
    return /\.(tsx?|md|txt)$/.test(name) ? [p] : []
  })

for (const file of walk(path.join(root, 'src'))) {
  const text = readFileSync(file, 'utf8')
  for (const m of text.matchAll(pattern)) {
    const said = m[1].toLowerCase() === 'both' ? 2 : WORDS[m[1].toLowerCase()] ?? Number(m[1])
    const kind = m[2].toLowerCase()
    if (!KIND[kind].includes(said)) {
      const line = text.slice(0, m.index).split('\n').length
      problems.push(`${path.relative(root, file)}:${line}: "${m[0]}" is typed by hand and the catalog says ${KIND[kind][0]}. Use COUNTS from @/catalog/counts.`)
    }
  }
}

/* 3. The day the counts last changed, for "counts as of" on /about, brand-facts.json and llms.txt. A Worker has no clock
   outside a request (new Date() at module scope reads 1970), so the date is written here and the site reads it as data. */
const datePath = path.join(root, 'src/catalog/counts-date.json')
let stamp = null
try {
  stamp = JSON.parse(readFileSync(datePath, 'utf8'))
} catch {}
if (!stamp || JSON.stringify(stamp.counts) !== JSON.stringify(COUNTS)) {
  if (check) problems.push('src/catalog/counts-date.json is out of step with the catalog. Run node scripts/sync-counts.mjs')
  else {
    const asOf = new Date().toISOString().slice(0, 10)
    writeFileSync(datePath, `${JSON.stringify({ asOf, counts: COUNTS }, null, 2)}\n`)
    console.log(`[counts] counts-date.json: counts as of ${asOf}`)
  }
}

if (problems.length) {
  console.error(`[counts] ${problems.length} count${problems.length === 1 ? '' : 's'} out of step:\n  ${problems.join('\n  ')}`)
  process.exit(1)
}
console.log(`[counts] in step: ${COUNTS.components} components (${COUNTS.free} free), ${COUNTS.blocks} blocks (${COUNTS.freeBlocks} free), ${COUNTS.templates} templates`)
