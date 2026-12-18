#!/usr/bin/env node
import { existsSync, mkdirSync, readFileSync, readdirSync, statSync, writeFileSync } from 'node:fs'
import { dirname, join, relative } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = process.cwd()
const here = dirname(fileURLToPath(import.meta.url))
const dry = process.argv.includes('--dry')
const tokens = JSON.parse(readFileSync(join(here, 'detent-tokens.json'), 'utf8'))
const esc = (s) => s.replace(/[-/\\^$*+?.()|[\]{}]/g, '\\$&')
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
    const st = statSync(full)
    if (st.isDirectory()) walk(full, test, found)
    else if (test(full)) found.push(full)
  }
  return found
}

const detentCss = ['src/components/detent/detent.css', 'components/detent/detent.css'].find((p) => existsSync(join(root, p)))
if (!detentCss) {
  console.log('No Detent theme found (components/detent/detent.css). Install the theme first, then run this.')
  process.exit(1)
}
const detentDir = dirname(detentCss)
const recordFile = join(root, '.detent/namespace.json')
const record = existsSync(recordFile) ? JSON.parse(readFileSync(recordFile, 'utf8')) : {}
const recorded = record.names ?? []

const own = walk(root, (f) => f.endsWith('.css') && !relative(root, f).startsWith(detentDir)).map((f) => readFileSync(f, 'utf8')).join('\n')
const defined = (name) => new RegExp(`(^|[^a-z0-9-])${esc(name)}\\s*:`, 'm').test(own)
const flag = process.argv.find((a) => a.startsWith('--names='))
const asked = flag ? flag.slice(8).split(',').map((s) => s.trim()).filter(Boolean) : null
const clash = asked ?? [...tokens.plain.filter(defined), ...tokens.theme.filter(defined)]
const names = [...new Set([...recorded, ...clash])]
const SHADCN = ['--background', '--foreground', '--card', '--muted-foreground']
const shadcnThemed = SHADCN.every(defined)
const themeText = readFileSync(join(root, detentCss), 'utf8')
const declaredHere = new Set([...themeText.matchAll(/(--[a-z0-9-]+)\s*:/g)].map((m) => m[1]))
const borrowed = [...new Set([...themeText.matchAll(/var\((--[a-z0-9-]+)\s*,/g)].map((m) => m[1]))].filter((v) => !declaredHere.has(v))
const standalone = shadcnThemed ? [] : [...new Set([...(record.standalone ?? []), ...borrowed.filter(defined)])]
if (!names.length && !standalone.length && !(mediaDark && !readFileSync(join(root, detentCss), 'utf8').includes(MARK))) {
  console.log("Nothing to do: the project's CSS defines none of Detent's token names" + (shadcnThemed ? ', and its shadcn colours are the ones Detent is meant to follow.' : '.'))
  process.exit(0)
}
const mediaDark = /prefers-color-scheme:\s*dark/.test(own)
const MARK = ':root:not([data-theme="light"]):not(.light)'
const darkBlocks = (text) => {
  const out = []
  const head = /(^|\n):is\(\.dark, \[data-theme="dark"\]\)\s*\{/g
  let m
  while ((m = head.exec(text))) {
    let depth = 1
    let i = m.index + m[0].length
    const start = i
    for (; i < text.length && depth; i++) {
      if (text[i] === '{') depth++
      else if (text[i] === '}') depth--
    }
    out.push(text.slice(start, i - 1).trim())
  }
  return out
}
const unwrap = (text, v) => {
  const open = new RegExp(`var\\(\\s*${esc(v)}\\s*,`, 'g')
  let out = ''
  let last = 0
  let m
  while ((m = open.exec(text))) {
    let depth = 1
    let i = m.index + m[0].length
    for (; i < text.length && depth; i++) {
      if (text[i] === '(') depth++
      else if (text[i] === ')') depth--
    }
    out += text.slice(last, m.index) + text.slice(m.index + m[0].length, i - 1).trim()
    last = i
    open.lastIndex = i
  }
  return out + text.slice(last)
}

const COLOR = ['bg', 'text', 'border', 'border-t', 'border-r', 'border-b', 'border-l', 'border-x', 'border-y', 'border-s', 'border-e', 'ring', 'ring-offset', 'outline', 'fill', 'stroke', 'divide', 'from', 'via', 'to', 'placeholder', 'decoration', 'caret', 'accent', 'shadow', 'inset-shadow', 'drop-shadow']
const UTIL = {
  color: COLOR,
  shadow: ['shadow'],
  radius: ['rounded', 'rounded-t', 'rounded-r', 'rounded-b', 'rounded-l', 'rounded-tl', 'rounded-tr', 'rounded-bl', 'rounded-br', 'rounded-s', 'rounded-e'],
  text: ['text'],
  font: ['font'],
  ease: ['ease'],
}
const themeOf = (v) => v.match(/^--(color|shadow|radius|text|font|ease)-(.+)$/)
const detentTheme = new Set(tokens.theme)
const themeRenames = new Map()
const plainRenames = new Set()
for (const n of names) {
  const t = themeOf(n)
  if (t) themeRenames.set(n, t)
  else {
    plainRenames.add(n)
    const mirror = `--color-${n.slice(2)}`
    if (detentTheme.has(mirror)) themeRenames.set(mirror, themeOf(mirror))
  }
}

const B = '(?<![a-z0-9-])'
const E = '(?![a-z0-9-])'
const edits = []
for (const f of walk(join(root, detentDir), (p) => /\.(css|tsx?|jsx?|mdx?)$/.test(p))) {
  const before = readFileSync(f, 'utf8')
  let text = before
  for (const [v, [, ns, key]] of themeRenames) {
    text = text.replace(new RegExp(`${B}${esc(v)}${E}`, 'g'), `--${ns}-dt-${key}`)
    for (const u of UTIL[ns] ?? []) text = text.replace(new RegExp(`(?<![a-z0-9_\\[-])${esc(u)}-${esc(key)}(?=$|[^a-z0-9_-])`, 'gm'), `${u}-dt-${key}`)
  }
  for (const v of plainRenames) text = text.replace(new RegExp(`${B}${esc(v)}${E}`, 'g'), `--dt-${v.slice(2)}`)
  if (f.endsWith('.css')) for (const v of standalone) text = unwrap(text, v)
  if (mediaDark && f.endsWith('detent.css') && !text.includes(MARK)) {
    const blocks = darkBlocks(text)
    if (blocks.length) text = `${text.trimEnd()}\n\n@media (prefers-color-scheme: dark) {\n  ${MARK} {\n    ${blocks.join('\n').split('\n').map((l) => l.trim()).filter(Boolean).join('\n    ')}\n  }\n}\n`
  }
  if (text !== before) {
    edits.push(relative(root, f))
    if (!dry) writeFileSync(f, text)
  }
}

if (!dry) {
  mkdirSync(dirname(recordFile), { recursive: true })
  writeFileSync(recordFile, JSON.stringify({ names, standalone, note: 'Detent token names renamed with a dt- prefix inside components/detent so they cannot recolour the app. Run namespace.mjs again after installing any Detent piece.' }, null, 2) + '\n')
}
const shown = [...plainRenames, ...themeRenames.keys()]
if (shown.length) console.log(`${dry ? 'Would rename' : 'Renamed'} ${shown.length} Detent token name${shown.length === 1 ? '' : 's'} to dt- versions in ${edits.length} file${edits.length === 1 ? '' : 's'} under ${detentDir}:\n  ${shown.join(' ')}`)
if (mediaDark) console.log('The project goes dark with the system (prefers-color-scheme), so Detent now follows the same media query as well as .dark and data-theme.')
if (standalone.length) console.log(`The project isn't shadcn-themed but defines ${standalone.join(' ')} for its own use, so Detent ${dry ? 'would use' : 'now uses'} its own values for those instead of borrowing them.`)
if (!dry) console.log(`Recorded in .detent/namespace.json. Run this again after every new Detent piece. Detent's utilities for these now read bg-dt-surface, text-dt-ink and so on; use those names in code you write around the pieces.`)
