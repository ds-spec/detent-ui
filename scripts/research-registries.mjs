// Recomputes the numbers in src/catalog/registry-stats.json from the official shadcn registry index
// (https://ui.shadcn.com/r/registries.json), for the guide at /guides/shadcn-registry-statistics.
// Run: node scripts/research-registries.mjs  (no key, no cost; one public request)
import { writeFileSync } from 'node:fs'

const SOURCE = 'https://ui.shadcn.com/r/registries.json'
const res = await fetch(SOURCE)
if (!res.ok) throw new Error(`${SOURCE}: ${res.status}`)
const all = await res.json()

const pct = (n, of) => Math.round((n / of) * 100)
const median = (xs) => {
  const s = [...xs].sort((a, b) => a - b)
  const m = Math.floor(s.length / 2)
  return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2
}

const total = all.length
const status = {}
for (const r of all) status[r.health?.status ?? 'unknown'] = (status[r.health?.status ?? 'unknown'] ?? 0) + 1

const months = {}
for (const r of all) {
  const m = (r.health?.firstObservedAt ?? '').slice(0, 7)
  if (m) months[m] = (months[m] ?? 0) + 1
}
const firstMonth = Object.keys(months).sort()[0]

const items = all.map((r) => r.ranking?.itemCount).filter((n) => typeof n === 'number')
const buckets = [
  ['1 to 9', 1, 9],
  ['10 to 49', 10, 49],
  ['50 to 199', 50, 199],
  ['200 to 999', 200, 999],
  ['1,000 or more', 1000, Infinity],
].map(([label, lo, hi]) => ({ label, count: items.filter((n) => n >= lo && n <= hi).length }))

/* What registries say they are, from the words in their own one-line description. A registry can count in several. */
const TOPICS = {
  'Animation and motion': [/\banimat/, /\bmotion/],
  'AI, agents and chat': [/\bai\b/, /\bagent/, /\bllm/, /\bchat/, /\bprompt/, /\bassistant/],
  'Charts and data': [/\bchart/, /\bdata vi/],
  'Dashboards and admin': [/\bdashboard/, /\badmin/],
  'Landing pages and marketing': [/\blanding/, /\bmarketing/],
  Forms: [/\bform/],
}
const text = all.map((r) => (r.description ?? '').toLowerCase())
const topics = Object.entries(TOPICS)
  .map(([label, words]) => ({ label, count: text.filter((t) => words.some((w) => w.test(t))).length }))
  .sort((a, b) => b.count - a.count)
const says = (re) => text.filter((t) => re.test(t)).length

const added = Object.entries(months)
  .filter(([m]) => m !== firstMonth)
  .sort()
const fullMonths = added.slice(0, -1) // the current month is partial

const stats = {
  source: SOURCE,
  checked: new Date().toISOString().slice(0, 10),
  total,
  healthy: status.healthy ?? 0,
  degraded: status.degraded ?? 0,
  unavailable: status.unavailable ?? 0,
  hidden: all.filter((r) => r.health?.hidden).length,
  healthMedian: Math.round(median(all.map((r) => r.health?.score).filter((n) => typeof n === 'number')) * 10) / 10,
  firstMonth,
  months: Object.entries(months).sort().map(([month, count]) => ({ month, count })),
  addedSince: added.reduce((n, [, c]) => n + c, 0),
  addedPerMonth: Math.round(fullMonths.reduce((n, [, c]) => n + c, 0) / Math.max(1, fullMonths.length)),
  withItems: items.length,
  itemsMedian: median(items),
  itemsTotal: items.reduce((a, b) => a + b, 0),
  buckets,
  topics: topics.map((t) => ({ ...t, pct: pct(t.count, total) })),
  agentWord: says(/\bagent/),
  mcpWord: says(/\bmcp\b/),
  mitWord: says(/\bmit\b/),
  paidWord: says(/\bpro\b|\bpremium|\bpaid|\blifetime|one-time|\bpurchase/),
}

writeFileSync(new URL('../src/catalog/registry-stats.json', import.meta.url), JSON.stringify(stats, null, 2) + '\n')
console.log(stats)
