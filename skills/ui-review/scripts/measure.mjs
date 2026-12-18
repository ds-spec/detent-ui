#!/usr/bin/env node
// Measures a rendered page the way a design reviewer would, so findings cite numbers instead of impressions:
// type sizes and weights, accent colours, contrast, cards, KPI-card rows, eyebrows, gradients, charts,
// what sits on the first screen, tap targets and sideways scroll. No dependencies: Chrome, Edge or Brave
// over the DevTools protocol, Node 22+.
import { spawn } from 'node:child_process'
import { existsSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'

const args = process.argv.slice(2)
const flag = (name, fallback) => {
  const i = args.indexOf(`--${name}`)
  return i === -1 ? fallback : args[i + 1]
}
const [url] = args.filter((a, i) => !a.startsWith('--') && !args[i - 1]?.startsWith('--'))
if (!url) {
  console.log('Usage: node measure.mjs <url> [--width 1440] [--height 900] [--scheme light|dark] [--wait 2500] [--json out.json]')
  process.exit(1)
}
const width = Number(flag('width', 1440))
const height = Number(flag('height', 900))
const scheme = flag('scheme', 'light')
const wait = Number(flag('wait', 2500))
const jsonOut = flag('json', null)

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
  console.log('No Chrome, Chromium, Edge or Brave found. Set CHROME_PATH to one, or review from screenshots and mark every number as estimated.')
  process.exit(2)
}
if (typeof WebSocket === 'undefined') {
  console.log('Needs Node 22 or later.')
  process.exit(2)
}

// Runs inside the page. Everything it returns is plain data.
const probe = (fold) => {
  const px = (v) => parseFloat(v) || 0
  const vis = (el) => {
    const r = el.getBoundingClientRect()
    if (r.width < 1 || r.height < 1) return null
    const s = getComputedStyle(el)
    if (s.visibility === 'hidden' || s.display === 'none' || Number(s.opacity) === 0) return null
    return r
  }
  const rgba = (c) => {
    const m = c.match(/rgba?\(([^)]+)\)/)
    if (!m) return null
    const p = m[1].split(/[\s,/]+/).filter(Boolean).map(Number)
    return { r: p[0], g: p[1], b: p[2], a: p.length > 3 ? p[3] : 1 }
  }
  // Modern colour functions (oklch, lab, color-mix) come back as written; let the canvas resolve them to rgb.
  const ctx = document.createElement('canvas').getContext('2d')
  const toRgb = (c) => {
    if (!c || c === 'transparent') return null
    const direct = rgba(c)
    if (direct) return direct
    try {
      ctx.clearRect(0, 0, 1, 1)
      ctx.fillStyle = '#000'
      ctx.fillStyle = c
      ctx.fillRect(0, 0, 1, 1)
      const [r, g, b, a] = ctx.getImageData(0, 0, 1, 1).data
      return { r, g, b, a: a / 255 }
    } catch {
      return null
    }
  }
  const lum = ({ r, g, b }) => {
    const f = (v) => ((v /= 255) <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4)
    return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b)
  }
  const ratio = (a, b) => {
    const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p)
    return (x + 0.05) / (y + 0.05)
  }
  const sat = ({ r, g, b }) => {
    const mx = Math.max(r, g, b) / 255
    const mn = Math.min(r, g, b) / 255
    const l = (mx + mn) / 2
    return mx === mn ? 0 : (mx - mn) / (1 - Math.abs(2 * l - 1))
  }
  const hue = ({ r, g, b }) => {
    const [R, G, B] = [r / 255, g / 255, b / 255]
    const mx = Math.max(R, G, B)
    const d = mx - Math.min(R, G, B)
    if (!d) return 0
    const h = mx === R ? ((G - B) / d) % 6 : mx === G ? (B - R) / d + 2 : (R - G) / d + 4
    return Math.round((h * 60 + 360) % 360)
  }
  const hex = (c) => '#' + [c.r, c.g, c.b].map((v) => Math.round(v).toString(16).padStart(2, '0')).join('')
  const bgOf = (el) => {
    for (let n = el; n; n = n.parentElement) {
      const c = toRgb(getComputedStyle(n).backgroundColor)
      if (c && c.a > 0.5) return c
    }
    return toRgb(getComputedStyle(document.body).backgroundColor) ?? { r: 255, g: 255, b: 255, a: 1 }
  }
  const label = (el) => {
    const t = (el.innerText || el.getAttribute('aria-label') || '').trim().replace(/\s+/g, ' ')
    const tag = el.tagName.toLowerCase()
    return `${tag}${t ? ` "${t.slice(0, 48)}${t.length > 48 ? '…' : ''}"` : ''}`
  }

  // Text inside a scaled-down product shot (a demo in a marketing page) is drawn smaller than its CSS says;
  // keep it out of the type and contrast numbers and report how much was left out.
  const scaled = (el) => el.offsetWidth > 0 && el.getBoundingClientRect().width / el.offsetWidth < 0.92
  const all = [...document.body.querySelectorAll('*')]
  const textEls = all.filter((el) => [...el.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim()))

  const sizes = {}
  const weights = {}
  const small = []
  let smallTotal = 0
  const lowContrast = []
  let lowTotal = 0
  const eyebrows = []
  const fractional = new Set()
  const textColours = {}
  let inShots = 0
  for (const el of textEls) {
    if (el.closest('svg')) continue
    const r = vis(el)
    if (!r) continue
    if (scaled(el)) {
      inShots++
      continue
    }
    const s = getComputedStyle(el)
    const size = px(s.fontSize)
    const key = String(Math.round(size * 10) / 10)
    sizes[key] = (sizes[key] ?? 0) + 1
    if (size % 1) fractional.add(key)
    weights[s.fontWeight] = (weights[s.fontWeight] ?? 0) + 1
    if (size < 12) {
      smallTotal++
      if (small.length < 12) small.push(`${label(el)} at ${key}px`)
    }
    if (s.textTransform === 'uppercase' && px(s.letterSpacing) / size >= 0.05 && eyebrows.length < 12) eyebrows.push(label(el))
    const fg = toRgb(s.color)
    if (fg) {
      const h = hex(fg)
      textColours[h] = (textColours[h] ?? 0) + 1
      const need = size >= 24 || (size >= 18.66 && Number(s.fontWeight) >= 700) ? 3 : 4.5
      const cr = ratio(fg, bgOf(el))
      if (cr < need && fg.a > 0.5) {
        lowTotal++
        if (lowContrast.length < 15) lowContrast.push(`${label(el)}: ${cr.toFixed(2)}:1 (needs ${need})`)
      }
    }
  }
  // SVG text is drawn at its CSS size times the SVG's scale, so an 11px axis label in a chart squeezed onto a phone renders at 5px.
  for (const t of document.querySelectorAll('svg text')) {
    const svg = t.ownerSVGElement
    if (!svg || !vis(t) || (svg.parentElement && scaled(svg.parentElement))) continue
    const vb = svg.viewBox?.baseVal
    const k = vb && vb.width ? svg.getBoundingClientRect().width / vb.width : 1
    const shown = px(getComputedStyle(t).fontSize) * k
    if (shown < 12) {
      smallTotal++
      if (small.length < 12) small.push(`svg text "${(t.textContent || '').trim().slice(0, 30)}" renders at ${shown.toFixed(1)}px (its CSS says ${px(getComputedStyle(t).fontSize)}px; the SVG is scaled ${k.toFixed(2)}×)`)
    }
  }

  // Accent hues: saturated colours anywhere in text, fills, borders and SVG marks.
  const hues = {}
  const addHue = (c, where) => {
    if (!c || c.a < 0.35 || sat(c) < 0.35) return
    const l = lum(c)
    if (l < 0.02 || l > 0.92) return
    const bucket = Math.round(hue(c) / 20) * 20 % 360
    hues[bucket] ??= { sample: hex(c), count: 0, where: new Set() }
    hues[bucket].count++
    hues[bucket].where.add(where)
  }
  let gradients = 0
  let gradientText = 0
  const gradientSamples = []
  for (const el of all) {
    if (!vis(el)) continue
    const s = getComputedStyle(el)
    if (el instanceof SVGElement) {
      addHue(toRgb(s.fill), 'chart/svg')
      addHue(toRgb(s.stroke), 'chart/svg')
      continue
    }
    addHue(toRgb(s.color), 'text')
    addHue(toRgb(s.backgroundColor), 'fill')
    if (px(s.borderTopWidth)) addHue(toRgb(s.borderTopColor), 'border')
    if (/gradient\(/.test(s.backgroundImage)) {
      gradients++
      if (s.webkitBackgroundClip === 'text' || s.backgroundClip === 'text') gradientText++
      else if (gradientSamples.length < 6) gradientSamples.push(label(el))
    }
  }
  const accents = Object.entries(hues)
    .sort((a, b) => b[1].count - a[1].count)
    .map(([h, v]) => ({ hue: Number(h), sample: v.sample, count: v.count, where: [...v.where] }))

  // Cards: a filled box with a radius and an edge (shadow or border) that holds content.
  const cards = []
  for (const el of all) {
    if (el instanceof SVGElement) continue
    const r = vis(el)
    if (!r || r.width < 120 || r.height < 64 || scaled(el)) continue
    const s = getComputedStyle(el)
    const bg = toRgb(s.backgroundColor)
    const edge = s.boxShadow !== 'none' || px(s.borderTopWidth) > 0
    if (!bg || bg.a < 0.5 || !edge || px(s.borderTopLeftRadius) < 6) continue
    if (el.parentElement?.closest('*') && cards.some((c) => c.el.contains(el) && c.el !== el && c.r.width - r.width < 4 && c.r.height - r.height < 4)) continue
    cards.push({ el, r, style: `${Math.round(px(s.borderTopLeftRadius))}px radius, ${s.boxShadow !== 'none' ? 'shadow' : 'border'}` })
  }
  const nested = cards.filter((c) => cards.some((o) => o !== c && o.el.contains(c.el))).length
  const styleCounts = {}
  for (const c of cards) styleCounts[c.style] = (styleCounts[c.style] ?? 0) + 1

  // KPI-card rows: three or more sibling cards of near-equal size, each led by a big number.
  const bigNumber = (el) =>
    [...el.querySelectorAll('*')].some((n) => {
      const t = [...n.childNodes].filter((x) => x.nodeType === 3).map((x) => x.textContent).join('').trim()
      // A number with an optional unit: 74.6%, $12.4k, 2.2s, 140ms, 4.2x, 1m 12s, 4.6/5, +3 pts.
      return t && /^[\s$€£¥+\-−]*[\d.,]+\s*(?:[%kKmMbBx×]|ms|s|m|h|d|pts?)?(?:\s*\d+\s*s)?(?:\s*\/\s*\d+)?\s*$/.test(t) && px(getComputedStyle(n).fontSize) >= 22
    })
  const kpiRows = []
  const byParent = new Map()
  for (const c of cards) {
    const p = c.el.parentElement
    if (!p) continue
    byParent.set(p, [...(byParent.get(p) ?? []), c])
  }
  for (const [, row] of byParent) {
    const tops = row.map((c) => Math.round(c.r.top / 8))
    const same = row.filter((c, i) => tops.filter((t) => t === tops[i]).length >= 3)
    if (same.length < 3) continue
    const withNumber = same.filter((c) => bigNumber(c.el))
    if (withNumber.length >= 3) {
      const sparks = withNumber.filter((c) => c.el.querySelector('svg path, canvas')).length
      kpiRows.push({ cards: withNumber.length, withSparklines: sparks, top: Math.round(withNumber[0].r.top) })
    }
  }

  // Charts: sizeable SVG or canvas drawings.
  const charts = []
  for (const el of document.querySelectorAll('svg, canvas')) {
    if (el.parentElement?.closest('svg')) continue
    const r = vis(el)
    if (!r || r.width < 160 || r.height < 80) continue
    const colours = new Set()
    let gridlines = 0
    let labels = 0
    if (el.tagName.toLowerCase() === 'svg') {
      for (const n of el.querySelectorAll('*')) {
        const s = getComputedStyle(n)
        // Count hue families, not hex values: a line and its 10% fill are one colour.
        for (const c of [toRgb(s.fill), toRgb(s.stroke)]) if (c && c.a > 0.05 && sat(c) > 0.2) colours.add(Math.round(hue(c) / 20) % 18)
        if (n.tagName === 'line' && Math.abs(n.getBoundingClientRect().height) < 1.5 && n.getBoundingClientRect().width > r.width * 0.6) gridlines++
        if (n.tagName === 'text') labels++
      }
    }
    const legend = el.closest('div')?.parentElement?.querySelector('[class*="legend" i]') ? 'yes' : 'no'
    charts.push({
      kind: el.tagName.toLowerCase(),
      at: `${Math.round(r.left)},${Math.round(r.top)}`,
      size: `${Math.round(r.width)}×${Math.round(r.height)}`,
      aboveFold: r.top < fold,
      hues: colours.size,
      gridlines,
      axisLabels: labels,
      legend,
      label: el.getAttribute('aria-label') || el.closest('[aria-label]')?.getAttribute('aria-label') || null,
    })
  }

  // First screen: what someone sees before scrolling.
  const actions = [...document.querySelectorAll('button, a[href], [role="button"]')].filter((el) => {
    const r = vis(el)
    return r && r.top < fold && r.bottom > 0
  })
  const headings = [...document.querySelectorAll('h1, h2, h3')].filter((el) => {
    const r = vis(el)
    return r && r.top < fold
  })
  const unnamed = [...document.querySelectorAll('button, [role="button"], a[href]')]
    .filter((el) => vis(el) && !(el.innerText || '').trim() && !el.getAttribute('aria-label') && !el.getAttribute('title') && !el.querySelector('img[alt]:not([alt=""]), [aria-label]'))
    .slice(0, 10)
    .map((el) => el.outerHTML.slice(0, 90))
  const smallTargets =
    innerWidth < 600
      ? [...document.querySelectorAll('button, a[href], input, select, [role="button"]')]
          .filter((el) => {
            const r = vis(el)
            return r && !scaled(el) && (r.height < 32 || r.width < 32) && (el.innerText || '').trim().length < 30
          })
          .slice(0, 10)
          .map((el) => `${label(el)} ${Math.round(el.getBoundingClientRect().width)}×${Math.round(el.getBoundingClientRect().height)}`)
      : []
  const clipped = textEls
    .filter((el) => {
      const s = getComputedStyle(el)
      return vis(el) && (s.overflow === 'hidden' || s.overflowX === 'hidden') && el.scrollWidth > el.clientWidth + 1 && s.textOverflow !== 'ellipsis'
    })
    .slice(0, 8)
    .map(label)

  // Bars drawn in HTML (a div with a % width or height and a fill): grouped by the track they sit in.
  const tracks = new Map()
  for (const el of all) {
    if (el instanceof SVGElement) continue
    const st = el.getAttribute('style') || ''
    if (!/(width|height)\s*:\s*[\d.]+%/.test(st)) continue
    const r = vis(el)
    if (!r || scaled(el)) continue
    const cs = getComputedStyle(el)
    // A bar filled with a gradient has a transparent background-color: take the gradient's first colour.
    const c = toRgb(cs.backgroundColor)?.a >= 0.2 ? toRgb(cs.backgroundColor) : /gradient\(/.test(cs.backgroundImage) ? toRgb(cs.backgroundImage.match(/(rgba?\([^)]*\)|oklch\([^)]*\)|#[0-9a-f]{3,8})/i)?.[1]) : null
    if (!c || c.a < 0.1) continue
    const horizontal = /width\s*:\s*[\d.]+%/.test(st)
    if (horizontal ? r.height > 64 : r.width > 64) continue
    const p = el.parentElement?.getBoundingClientRect()
    if (!p) continue
    const key = horizontal ? `h${Math.round(p.left / 6)}:${Math.round(p.width / 6)}` : `v${Math.round(p.bottom / 6)}:${Math.round(p.height / 6)}`
    tracks.set(key, [...(tracks.get(key) ?? []), { r, c }])
  }
  const barLists = [...tracks.values()]
    .filter((bars) => bars.length >= 3)
    .map((bars) => ({
      bars: bars.length,
      at: `${Math.round(bars[0].r.left)},${Math.round(bars[0].r.top)}`,
      hues: new Set(bars.filter((b) => sat(b.c) > 0.25).map((b) => Math.round(hue(b.c) / 20))).size,
      aboveFold: bars[0].r.top < fold,
    }))
  const micro = [...document.querySelectorAll('svg')].filter((el) => {
    const r = vis(el)
    return r && !el.parentElement?.closest('svg') && r.width >= 40 && r.width < 160 && r.height >= 14 && r.height < 80 && el.querySelector('path, polyline')
  }).length

  // How tall the content really is, including a page that scrolls inside an h-screen container.
  let inner = 0
  for (const el of all) {
    const st = getComputedStyle(el)
    if (!/(auto|scroll)/.test(st.overflowY) || el.clientHeight < innerHeight * 0.5) continue
    inner = Math.max(inner, el.scrollHeight - el.clientHeight)
  }
  // The page's main surfaces, sampled at three points, to tell whether it follows dark mode.
  const surfaceLum =
    [[0.5, 0.3], [0.25, 0.65], [0.75, 0.65]]
      .map(([x, y]) => document.elementFromPoint(innerWidth * x, innerHeight * y))
      .filter(Boolean)
      .map((el) => lum(bgOf(el)))
      .reduce((a, b, _, arr) => a + b / arr.length, 0)

  const fontFamilies = {}
  for (const el of textEls) {
    const f = getComputedStyle(el).fontFamily.split(',')[0].replace(/["']/g, '').trim()
    fontFamilies[f] = (fontFamilies[f] ?? 0) + 1
  }

  return {
    page: { title: document.title, width: innerWidth, height: innerHeight, scrollHeight: document.documentElement.scrollHeight + inner, innerScroll: inner > 0, sidewaysScroll: document.documentElement.scrollWidth > innerWidth + 1, surfaceLum },
    type: {
      families: fontFamilies,
      sizes: Object.fromEntries(Object.entries(sizes).sort((a, b) => Number(a[0]) - Number(b[0]))),
      fractional: [...fractional],
      weights,
      under12px: small,
      under12pxTotal: smallTotal,
      eyebrows,
      inShots,
    },
    colour: { textColours: Object.keys(textColours).length, accents, lowContrast, lowContrastTotal: lowTotal, gradients, gradientText, gradientSamples },
    cards: { count: cards.length, nested, styles: styleCounts },
    kpiRows,
    charts,
    barLists,
    micro,
    firstScreen: { actions: actions.length, headings: headings.map(label), charts: charts.filter((c) => c.aboveFold).length },
    a11y: { unnamedControls: unnamed },
    phone: { smallTargets },
    clipped,
  }
}

const sleep = (ms) => new Promise((r) => setTimeout(r, ms))
const profile = mkdtempSync(join(tmpdir(), 'detent-measure-'))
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
const consoleErrors = []
socket.onmessage = (e) => {
  const m = JSON.parse(e.data)
  if (m.id && pending.has(m.id)) {
    pending.get(m.id)(m)
    pending.delete(m.id)
  }
  // Errors the page logs while loading: a hydration mismatch or a failed fetch is a finding too.
  if (m.method === 'Runtime.exceptionThrown') consoleErrors.push(m.params.exceptionDetails?.exception?.description?.split('\n')[0] ?? m.params.exceptionDetails?.text ?? 'Uncaught exception')
  if (m.method === 'Runtime.consoleAPICalled' && m.params.type === 'error') consoleErrors.push(m.params.args.map((a) => a.value ?? a.description ?? '').join(' ').split('\n')[0])
  if (m.method === 'Log.entryAdded' && m.params.entry.level === 'error') consoleErrors.push(`${m.params.entry.text}${m.params.entry.url ? ` (${m.params.entry.url})` : ''}`)
}
const send = (method, params = {}) =>
  new Promise((r) => {
    const n = ++id
    pending.set(n, r)
    socket.send(JSON.stringify({ id: n, method, params }))
  })

await send('Page.enable')
await send('Runtime.enable')
await send('Log.enable')
await send('Emulation.setDeviceMetricsOverride', { width, height, deviceScaleFactor: 1, mobile: width < 600 })
await send('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-color-scheme', value: scheme }] })
await send('Page.navigate', { url })
await sleep(wait)
await send('Runtime.evaluate', {
  expression: `(() => { const s = document.createElement('style'); s.textContent = 'nextjs-portal, [data-nextjs-toast], [data-nextjs-dev-tools-button], vite-error-overlay, astro-dev-toolbar { display: none !important; }'; document.documentElement.appendChild(s) })()`,
})
const res = await send('Runtime.evaluate', { expression: `(${probe.toString()})(${height})`, returnByValue: true })
const m = res.result?.result?.value
if (!m) {
  console.log(`Could not measure the page: ${res.result?.exceptionDetails?.exception?.description ?? 'no result'}`)
  done(2)
}
m.consoleErrors = [...new Set(consoleErrors)]
if (jsonOut) writeFileSync(jsonOut, JSON.stringify(m, null, 2))

// Every check prints a line, clean or not, using the words the review rubric cites.
const out = []
const line = (s = '') => out.push(s)
const list = (xs) => xs.map((x) => `    - ${x}`).join('\n')
const more = (shown, total) => (total > shown ? `\n    … and ${total - shown} more (${total} in all)` : '')
const plural = (n, word) => `${n} ${word}${n === 1 ? '' : 's'}`
const phone = width < 600

line(`${url} at ${width}×${height}, ${scheme}`)
line(`Page is ${m.page.scrollHeight}px tall (${(m.page.scrollHeight / height).toFixed(1)} screens)${m.page.innerScroll ? ', scrolling inside a container rather than the window' : ''}.`)
line(m.page.sidewaysScroll ? '✗ scrolls sideways at this width' : '✓ no sideways scroll')
if (scheme === 'dark') line(m.page.surfaceLum > 0.4 ? `✗ dark mode not handled: the main surfaces stay light (luminance ${m.page.surfaceLum.toFixed(2)}) with the system set to dark` : `✓ follows dark mode (surface luminance ${m.page.surfaceLum.toFixed(2)})`)
line(m.consoleErrors.length ? `✗ console errors: ${m.consoleErrors.length}\n${list(m.consoleErrors.slice(0, 6).map((e) => e.slice(0, 160)))}` : '✓ console errors: none')
line()
line('Type')
if (m.type.inShots) line(`  (${m.type.inShots} text elements inside scaled-down product shots are left out of these numbers)`)
line(`  families: ${Object.entries(m.type.families).sort((a, b) => b[1] - a[1]).map(([f, n]) => `${f} (${n})`).join(', ')}`)
line(`  sizes in use (px: count): ${Object.entries(m.type.sizes).map(([s, n]) => `${s}: ${n}`).join(' · ')}  → ${Object.keys(m.type.sizes).length} distinct`)
line(m.type.fractional.length ? `  ✗ off-grid sizes: ${m.type.fractional.join(', ')}px` : '  ✓ off-grid sizes: none')
line(`  weights (weight: count): ${Object.entries(m.type.weights).map(([w, n]) => `${w}: ${n}`).join(' · ')}`)
line(m.type.under12pxTotal ? `  ✗ under 12px: ${m.type.under12pxTotal}\n${list(m.type.under12px)}${more(m.type.under12px.length, m.type.under12pxTotal)}` : '  ✓ under 12px: none')
line(m.type.eyebrows.length ? `  ✗ uppercase tracked eyebrows:\n${list(m.type.eyebrows)}` : '  ✓ uppercase tracked eyebrows: none')
line()
line('Colour')
line(`  ${plural(m.colour.textColours, 'distinct text colour')}`)
line(`  accent hues (saturated colour families, counting state colours): ${m.colour.accents.length}`)
for (const a of m.colour.accents.slice(0, 8)) line(`    - ${a.sample} (hue ${a.hue}°) ×${a.count} in ${a.where.join(', ')}`)
line(m.colour.gradients ? `  ✗ ${plural(m.colour.gradients, 'gradient background')}${m.colour.gradientText ? `, ${m.colour.gradientText} gradient text` : ''} (fades to transparent count too; check each)${m.colour.gradientSamples.length ? `:\n${list(m.colour.gradientSamples)}` : ''}` : '  ✓ gradients: none')
line(m.colour.lowContrastTotal ? `  ✗ low contrast: ${m.colour.lowContrastTotal} (approximate, against the nearest solid background)\n${list(m.colour.lowContrast)}${more(m.colour.lowContrast.length, m.colour.lowContrastTotal)}` : '  ✓ low contrast: none')
line()
line('Surfaces')
line(`  ${plural(m.cards.count, 'card')}${m.cards.nested ? `, ✗ ${m.cards.nested} nested inside another card` : ''}`)
for (const [s, n] of Object.entries(m.cards.styles).sort((a, b) => b[1] - a[1]).slice(0, 5)) line(`    - ${n}× ${s}`)
if (!m.kpiRows.length) line('  ✓ KPI-card row: none')
for (const k of m.kpiRows) line(`  ✗ KPI-card row at y=${k.top}: ${k.cards} cards led by a big number${k.withSparklines ? `, ${k.withSparklines} with a sparkline` : ''}`)
line()
line('Charts (SVG and canvas)')
if (!m.charts.length) line('  none')
for (const c of m.charts) line(`  - ${c.kind} ${c.size} at ${c.at}${c.aboveFold ? ' (first screen)' : ''}: ${plural(c.hues, 'colour')}, ${plural(c.gridlines, 'gridline')}, ${plural(c.axisLabels, 'text label')}, legend ${c.legend}${c.label ? `, labelled "${c.label}"` : ', ✗ no accessible label'}`)
line(`  micro-charts (sparklines under 160px wide): ${m.micro}`)
line('Bar lists drawn in HTML')
if (!m.barLists.length) line('  none')
for (const b of m.barLists) line(`  - ${b.bars} bars at ${b.at}${b.aboveFold ? ' (first screen)' : ''}: ${plural(b.hues, 'hue')}`)
line()
line('First screen')
line(`  ${plural(m.firstScreen.actions, 'button and link').replace('button and links', 'buttons and links')}, ${plural(m.firstScreen.charts, 'chart')}`)
if (m.firstScreen.headings.length) line(`  headings:\n${list(m.firstScreen.headings)}`)
line()
line(m.a11y.unnamedControls.length ? `✗ controls with no accessible name: ${m.a11y.unnamedControls.length}\n${list(m.a11y.unnamedControls)}` : '✓ controls with no accessible name: none')
if (phone) line(m.phone.smallTargets.length ? `✗ tap targets under 32px:\n${list(m.phone.smallTargets)}` : '✓ tap targets: none under 32px')
line(m.clipped.length ? `✗ cut off without an ellipsis:\n${list(m.clipped)}` : '✓ cut off: none')
console.log(out.join('\n'))
done(0)
