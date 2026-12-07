import { readFileSync } from 'node:fs'
const rows = JSON.parse(readFileSync(process.argv[2], 'utf8'))
const med = (a) => { const s = [...a].sort((x, y) => x - y); return s[Math.floor(s.length / 2)] }
const out = {}
for (const r of rows) ((out[r.lib] ??= {})[r.n] ??= []).push(r)
const table = {}
for (const [lib, bySize] of Object.entries(out)) for (const [n, rs] of Object.entries(bySize)) {
  table[`${lib} @${n}`] = { runs: rs.length, readyMed: med(rs.map((r) => r.readyMs)), readyMin: Math.min(...rs.map((r) => r.readyMs)), readyMax: Math.max(...rs.map((r) => r.readyMs)), blockMed: med(rs.map((r) => r.longestBlockMs)), els: med(rs.map((r) => r.elements)), allShown: rs.every((r) => r.shown), errors: rs.reduce((s, r) => s + r.errors.length, 0) }
}
console.table(table)
