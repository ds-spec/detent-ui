// The date each sitemap page last really changed, from git: a piece's page moves when its own source,
// examples, docs or search title change, not on every deploy. Google trusts lastmod only while it's honest.
// usage: node scripts/build-lastmod.mjs <out.json>   (run at the repo root, where .git and src/pro/.git are)
import { execFileSync } from 'node:child_process'
import { existsSync, readdirSync, writeFileSync } from 'node:fs'
import path from 'node:path'
import { createJiti } from 'jiti'

const root = process.cwd()
const out = process.argv[2] ?? path.join(root, 'src/catalog/lastmod.json')
const jiti = createJiti(import.meta.url, { alias: { '@/': path.join(root, 'src/') } })
const { FILES } = await jiti.import('../src/catalog/source.ts')
const { ENTRIES } = await jiti.import('../src/catalog/meta.ts')
const { BLOCKS } = await jiti.import('../src/catalog/blocks.ts')
const { TEMPLATES } = await jiti.import('../src/catalog/templates.ts')
const { DOCS } = await jiti.import('../src/catalog/docs.ts')
const { TOPICS } = await jiti.import('../src/catalog/topics.ts')
const { GUIDES } = await jiti.import('../src/catalog/guides.ts')
const { BLOCK_ARTICLES } = await jiti.import('../src/catalog/block-articles.ts')

const PRO = path.join(root, 'src/pro')
const seen = new Map()

/** Last commit date (YYYY-MM-DD) touching a file or folder, in whichever repo holds it. */
function changed(abs) {
  if (seen.has(abs)) return seen.get(abs)
  const pro = abs.startsWith(PRO + path.sep)
  const cwd = pro ? PRO : root
  let day = ''
  try {
    day = execFileSync('git', ['log', '-1', '--format=%cs', '--', path.relative(cwd, abs)], { cwd, encoding: 'utf8' }).trim()
  } catch {}
  seen.set(abs, day)
  return day
}

const latest = (paths) => paths.map((p) => changed(path.join(root, p))).filter(Boolean).sort().at(-1) ?? ''
const newest = (days) => days.filter(Boolean).sort().at(-1) ?? ''

/** Last commit date touching one piece's own lines in a catalog file that lists every piece, so adding or
    retitling one piece doesn't move every page's date. Line-keyed files (one piece per line) use -G; block-keyed
    files (`  id: {` … `  },`) use -L over that block. Falls back to the whole file if git can't find the piece. */
function keyed(file, id, block) {
  const key = id.includes('-') ? `'${id}'` : id
  const args = block
    ? ['log', '-1', '--format=%cs', '-s', '-L', `/^  ${key}: {/,/^  },/:${file}`]
    : ['log', '-1', '--format=%cs', `-G^[[:space:]]*'?${id}'?:`, '--', file]
  try {
    return execFileSync('git', args, { cwd: root, encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }).trim().split('\n')[0] ?? ''
  } catch {
    return latest([file])
  }
}

/** Last commit date touching one `{ id: '…', … }` entry of a catalog list (meta.ts, blocks.ts), from its id line to the
    entry's closing `  },`: the name, lines, details and props its page shows. Empty when git can't find it. */
function listed(file, id) {
  try {
    return execFileSync('git', ['log', '-1', '--format=%cs', '-s', '-L', `/^    id: '${id}',/,/^  },/:${file}`], { cwd: root, encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }).trim().split('\n')[0] ?? ''
  } catch {
    return ''
  }
}

function piece(id) {
  const own = (FILES[id] ?? []).map((f) => path.join('src/lab', f))
  const examples = [`src/lab/examples/${id}.tsx`, `src/pro/examples/${id}.tsx`].filter((p) => existsSync(path.join(root, p)))
  // What the piece's page says that lives in shared lists: its search title, and its docs.
  const shared = [keyed('src/catalog/search.ts', id, false), DOCS[id] ? keyed('src/catalog/docs.ts', id, true) : '']
  return newest([latest([...own, ...(DOCS[id] ? examples : [])]), ...shared])
}

const days = {}
// A page also moves when its own catalog entry changes, and a block's when its long read (block-articles.ts) does.
for (const e of ENTRIES) days[`/components/${e.id}`] = newest([piece(e.id), listed('src/catalog/meta.ts', e.id)])
for (const b of BLOCKS)
  days[`/blocks/${b.id}`] = newest([piece(b.id), listed('src/catalog/blocks.ts', b.id), BLOCK_ARTICLES[b.id] ? keyed('src/catalog/block-articles.ts', b.id, true) : ''])
for (const t of TEMPLATES) days[`/templates/${t.id}`] = newest([piece(`template-${t.id}`), latest(['src/catalog/templates.ts'])])

const under = (prefix) => newest(Object.entries(days).filter(([p]) => p.startsWith(prefix)).map(([, d]) => d))
days['/components'] = newest([under('/components/'), latest(['src/app/components/page.tsx'])])
days['/blocks'] = newest([under('/blocks/'), latest(['src/app/blocks/page.tsx'])])
days['/templates'] = newest([under('/templates/'), latest(['src/app/templates/page.tsx'])])
days['/'] = newest([days['/components'], days['/blocks'], days['/templates'], latest(['src/app/page.tsx', 'src/site/home'])])
days['/pro'] = latest(['src/app/pro', 'src/site/pro'])
days['/ai-sdk'] = latest(['src/app/ai-sdk', 'src/site/ai'])
days['/docs'] = latest(['src/app/docs', 'src/catalog/agent.ts'])
for (const p of ['/changelog', '/system', '/licence', '/refunds', '/terms', '/privacy']) days[p] = latest([`src/app${p}`, 'src/catalog/trust.ts'])
// Pages that had no date of their own and fell back to the last release, which told crawlers a new page was old.
days['/about'] = latest(['src/app/about', 'src/catalog/facts.ts', 'src/site/quotes.ts', 'src/site/trust'])
/** Last commit date touching one entry of a list of `{ path: '…', … }` objects (topics.ts, guides.ts), from its
    path line to the entry's closing `  },`, so editing one topic or guide doesn't move the others' dates. */
function entry(file, p) {
  const re = `/^    path: '${p.replace(/[/.]/g, (c) => '\\' + c)}',/,/^  },/:${file}`
  try {
    return execFileSync('git', ['log', '-1', '--format=%cs', '-s', '-L', re], { cwd: root, encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }).trim().split('\n')[0] || latest([file])
  } catch {
    return latest([file])
  }
}
for (const t of TOPICS) days[t.path] = newest([latest([`src/app${t.path}`, 'src/site/topic']), entry('src/catalog/topics.ts', t.path)])
for (const g of GUIDES) days[g.path] = newest([latest([`src/app${g.path}`]), entry('src/catalog/guides.ts', g.path)])
days['/guides'] = newest([...GUIDES.map((g) => days[g.path]), latest(['src/app/guides/page.tsx', 'src/app/guides/Index.tsx'])])
days['/tools/spring-animation-generator'] = latest(['src/app/tools/spring-animation-generator', 'src/site/tools/spring', 'src/lab/lib/motion.ts'])
for (const p of ['/studio', '/agencies']) days[p] = latest([`src/app${p}`, `src/site${p}`])
// The compare pages had no date and fell back to the last release.
// Every page folder under /compare, so a new comparison gets a date (and an IndexNow ping) without touching this list.
const compares = readdirSync(path.join(root, 'src/app/compare')).filter((d) => existsSync(path.join(root, 'src/app/compare', d, 'page.tsx')))
for (const p of compares.map((d) => `/compare/${d}`)) days[p] = latest([`src/app${p}`, 'src/app/compare/Compare.tsx'])

const clean = Object.fromEntries(Object.entries(days).filter(([, d]) => d).sort(([a], [b]) => a.localeCompare(b)))
writeFileSync(out, `${JSON.stringify(clean, null, 2)}\n`)
console.log(`lastmod: ${Object.keys(clean).length} pages, newest ${newest(Object.values(clean))}`)
