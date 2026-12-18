#!/usr/bin/env node
import { spawn } from 'node:child_process'
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { dirname, join, resolve } from 'node:path'

const args = process.argv.slice(2)
const BOOLEAN = new Set(['--full'])
const flag = (name, fallback) => {
  const i = args.indexOf(`--${name}`)
  return i === -1 ? fallback : args[i + 1]
}
const [url, out = 'screenshot.png'] = args.filter((a, i) => !a.startsWith('--') && !(args[i - 1]?.startsWith('--') && !BOOLEAN.has(args[i - 1])))
if (!url) {
  console.log(
    'Usage: node shot.mjs <url> [out.png] [--width 1440] [--height 900] [--scheme light|dark] [--full] [--wait 2500] [--eval "<js run in the page first>"] [--settle 800]\n' +
      '  --eval runs before the shot, to force a state: --eval "document.querySelectorAll(\'[data-approve]\').forEach(b => b.click())"',
  )
  process.exit(1)
}
if (/\s--/.test(out)) {
  console.log(`The output path "${out}" contains " --": a flag got quoted into the file name. Pass the path and the flags as separate arguments.`)
  process.exit(1)
}
const width = Number(flag('width', 1440))
const height = Number(flag('height', 900))
const scheme = flag('scheme', 'light')
const wait = Number(flag('wait', 2500))
const full = args.includes('--full')
const script = flag('eval', null)

const candidates = [
  process.env.CHROME_PATH,
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/Applications/Chromium.app/Contents/MacOS/Chromium',
  '/Applications/Brave Browser.app/Contents/MacOS/Brave Browser',
  '/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge',
  '/Applications/Arc.app/Contents/MacOS/Arc',
  '/usr/bin/google-chrome',
  '/usr/bin/google-chrome-stable',
  '/usr/bin/chromium',
  '/usr/bin/chromium-browser',
  '/usr/bin/microsoft-edge',
  '/snap/bin/chromium',
  'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
  'C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe',
  'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
].filter(Boolean)
const browser = candidates.find((p) => existsSync(p))
if (!browser) {
  console.log(`No Chrome, Chromium, Edge or Brave found. Set CHROME_PATH, or use: npx playwright screenshot --viewport-size=${width},${height}${full ? ' --full-page' : ''} ${url} ${out}`)
  process.exit(2)
}
if (typeof WebSocket === 'undefined') {
  console.log(`Needs Node 22 or later. Or use: npx playwright screenshot --viewport-size=${width},${height}${full ? ' --full-page' : ''} ${url} ${out}`)
  process.exit(2)
}

const sleep = (ms) => new Promise((r) => setTimeout(r, ms))
const profile = mkdtempSync(join(tmpdir(), 'detent-shot-'))
const chrome = spawn(browser, ['--headless=new', '--remote-debugging-port=0', '--hide-scrollbars', '--no-first-run', '--no-default-browser-check', '--mute-audio', `--user-data-dir=${profile}`, 'about:blank'], { stdio: 'ignore' })
const done = (code) => {
  chrome.kill()
  try {
    rmSync(profile, { recursive: true, force: true })
  } catch {}
  process.exit(code)
}

let socket
for (let i = 0; i < 100 && !socket; i++) {
  try {
    const port = readFileSync(join(profile, 'DevToolsActivePort'), 'utf8').split('\n')[0]
    const page = (await (await fetch(`http://127.0.0.1:${port}/json/list`)).json()).find((t) => t.type === 'page')
    if (page) socket = new WebSocket(page.webSocketDebuggerUrl)
  } catch {}
  if (!socket) await sleep(100)
}
if (!socket) {
  console.log('The browser did not start.')
  done(2)
}
await new Promise((r) => (socket.onopen = r))
let id = 0
const pending = new Map()
socket.onmessage = (e) => {
  const m = JSON.parse(e.data)
  if (m.id && pending.has(m.id)) {
    pending.get(m.id)(m)
    pending.delete(m.id)
  }
}
const send = (method, params = {}) => new Promise((r) => {
  const n = ++id
  pending.set(n, r)
  socket.send(JSON.stringify({ id: n, method, params }))
})

const evaluate = async (expression) => (await send('Runtime.evaluate', { expression, returnByValue: true, awaitPromise: true })).result?.result?.value
// Dev-server overlays (Next.js, Vite, Astro) sit over the page; keep them out of the picture.
const HIDE_OVERLAYS = `(() => { const s = document.createElement('style'); s.textContent = 'nextjs-portal, [data-nextjs-toast], [data-nextjs-dev-tools-button], vite-error-overlay, astro-dev-toolbar { display: none !important; }'; document.documentElement.appendChild(s) })()`
// App shells often scroll inside an h-screen overflow container, so the document is one screen tall.
// Find that container and return how much taller its content is than its box.
const INNER_EXTRA = `(() => { let best = 0; for (const el of document.querySelectorAll('body *')) { const s = getComputedStyle(el); if (!/(auto|scroll)/.test(s.overflowY)) continue; const extra = el.scrollHeight - el.clientHeight; if (extra > best && el.clientHeight > innerHeight * 0.5) best = extra } return best })()`

await send('Page.enable')
await send('Emulation.setDeviceMetricsOverride', { width, height, deviceScaleFactor: 2, mobile: width < 600 })
await send('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-color-scheme', value: scheme }] })
await send('Page.navigate', { url })
await sleep(wait)
await evaluate(HIDE_OVERLAYS)
if (script) {
  // --eval runs in the page before the shot: click a button, empty a list, force a state.
  await evaluate(`(async () => { ${script} })()`)
  await sleep(Number(flag('settle', 800)))
}
let clip = null
let note = ''
if (full) {
  const extra = await evaluate(INNER_EXTRA)
  if (extra > 0) {
    // Grow the window until the inner scroller holds all its content, then shoot the whole window.
    await send('Emulation.setDeviceMetricsOverride', { width, height: height + extra, deviceScaleFactor: 2, mobile: width < 600 })
    await sleep(600)
    note = `, scrolls inside a container: grew the window by ${extra}px to show all of it`
  }
  const { w, h } = JSON.parse(await evaluate('JSON.stringify({ w: document.documentElement.scrollWidth, h: document.documentElement.scrollHeight })'))
  clip = { x: 0, y: 0, width: Math.max(w, width), height: h, scale: 1 }
  if (h <= height + 1 && !extra) note = ', the page is only one screen tall'
}
const shot = await send('Page.captureScreenshot', { format: 'png', ...(clip ? { clip, captureBeyondViewport: true } : {}) })
if (!shot.result?.data) {
  console.log('Could not capture the page.')
  done(2)
}
mkdirSync(dirname(resolve(out)), { recursive: true })
writeFileSync(out, Buffer.from(shot.result.data, 'base64'))
const overflow = await evaluate('document.documentElement.scrollWidth > window.innerWidth')
console.log(`Saved ${out} (${width}×${clip ? clip.height : height}${full ? ', full page' : ''}, ${scheme}${note})${overflow ? '. The page scrolls sideways at this width.' : ''}`)
done(0)
