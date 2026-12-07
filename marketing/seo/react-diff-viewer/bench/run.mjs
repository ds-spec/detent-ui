import puppeteer from 'puppeteer-core'
import { mkdtempSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
const LIBS = ['original', 'continued', 'react-diff-view', 'git-diff-view', 'pierre', 'monaco', 'codemirror']
const SIZES = (process.env.SIZES ?? '500,5000').split(',')
const RUNS = +(process.env.RUNS ?? 5)
const browser = await puppeteer.launch({
  executablePath: '/Applications/Brave Browser.app/Contents/MacOS/Brave Browser',
  headless: true,
  userDataDir: mkdtempSync(tmpdir() + '/bench-'),
  args: ['--no-first-run', '--disable-extensions', '--window-size=1280,1000'],
  defaultViewport: { width: 1280, height: 1000 },
})
console.log('browser', await browser.version())
const rows = []
for (const n of SIZES) for (let run = 0; run < RUNS; run++) for (const lib of LIBS) {
  const page = await browser.newPage()
  await page.goto(`http://localhost:5399/?lib=${lib}&n=${n}&run=${run}`)
  await page.waitForFunction(() => document.title === 'done', { timeout: 90000 })
  const r = await page.evaluate(() => window.__result)
  r.errors = r.errors.map((e) => e.slice(0, 120))
  rows.push({ ...r, run })
  console.log(JSON.stringify({ lib, n, run, ready: r.readyMs, block: r.longestBlockMs, els: r.elements, shown: r.shown, err: r.errors.length }))
  await page.close()
}
await browser.close()
writeFileSync(`results-${SIZES.join('-')}.json`, JSON.stringify(rows, null, 1))
