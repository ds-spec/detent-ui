import { readFileSync, writeFileSync } from 'node:fs'
import { structuredPatch } from 'diff'
const all = readFileSync(process.env.LIB_DOM ?? 'node_modules/typescript/lib/lib.dom.d.ts', 'utf8').split('\n')
for (const [n, every] of [[500, 40], [5000, 40], ['5000h', 4]]) {
  const old = all.slice(1000, 1000 + parseInt(n))
  const nu = []
  old.forEach((l, i) => {
    if (i % 200 === 100) return                                  // delete a line
    if (i % every === every / 2) { const c = l.replace(/readonly /, '').replace(/;$/, ' | null;'); nu.push(c === l ? l + ' // changed' : c) } // change a line
    else nu.push(l)
    if (i % 120 === 60) nu.push('    /** Added in the benchmark. */') // add a line
  })
  const a = old.join('\n') + '\n', b = nu.join('\n') + '\n'
  const p = structuredPatch('lib.dom.d.ts', 'lib.dom.d.ts', a, b, '', '', { context: 3 })
  const hunks = p.hunks.map((h) => `@@ -${h.oldStart},${h.oldLines} +${h.newStart},${h.newLines} @@\n` + h.lines.join('\n'))
  const patch = 'diff --git a/lib.dom.d.ts b/lib.dom.d.ts\n--- a/lib.dom.d.ts\n+++ b/lib.dom.d.ts\n' + hunks.join('\n') + '\n'
  const adds = p.hunks.flatMap(h=>h.lines).filter(l=>l[0]==='+').length, dels = p.hunks.flatMap(h=>h.lines).filter(l=>l[0]==='-').length
  writeFileSync(`public/f${n}.json`, JSON.stringify({ old: a, new: b, patch, hunks }))
  console.log(n, 'hunks', p.hunks.length, '+', adds, '-', dels, 'newLines', nu.length)
}
