// Markdown for the pages whose words live in JSX (the guides, /agencies, /studio, the spring tool), so llms-full.txt and
// their .md URLs carry them too. Reads each page's rendered HTML and keeps the article: headings, paragraphs, lists,
// tables of terms, code and links. Run it after a guide or one of these pages changes, against the dev server or the live site.
// usage: node scripts/build-page-md.mjs [base URL, default https://detentui.com]
import { writeFileSync } from 'node:fs'
import path from 'node:path'

const BASE = (process.argv[2] ?? 'https://detentui.com').replace(/\/$/, '')
const SITE = 'https://detentui.com'
const OUT = path.join(process.cwd(), 'src/catalog/page-md.json')

const PAGES = [
  '/guides/react-diff-viewer',
  '/guides/shadcn-registry-statistics',
  '/guides/shadcnblocks-alternatives',
  '/guides/ai-agent-ui-kits',
  '/guides/copilotkit-alternatives',
  '/guides/ai-elements-alternatives',
  '/guides/ai-elements-deprecated',
  '/guides/human-in-the-loop-approvals',
  '/guides/ai-agent-ui',
  '/guides/ai-agent-approval-ui',
  '/guides/ai-tool-call-ui',
  '/guides/ai-sdk-7-migration',
  '/agencies',
  '/studio',
  '/tools/spring-animation-generator',
]

const decode = (s) =>
  s
    .replace(/&nbsp;/g, ' ')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#x27;|&#39;/g, "'")
    .replace(/&#x([0-9a-f]+);/gi, (_, h) => String.fromCodePoint(parseInt(h, 16)))
    .replace(/&#(\d+);/g, (_, d) => String.fromCodePoint(Number(d)))
    .replace(/&amp;/g, '&')

/** The part of the page that is the page: a guide's <article>, else <main>. */
function body(html, page) {
  for (const tag of page.startsWith('/guides/') ? ['article', 'main'] : ['main']) {
    const start = html.indexOf(`<${tag}`)
    if (start < 0) continue
    const end = html.lastIndexOf(`</${tag}>`)
    if (end > start) return html.slice(start, end)
  }
  throw new Error('no <article> or <main>')
}

function toMarkdown(html) {
  let s = html
    // Things a reader of text can't use: drawings, buttons, scripts, hidden copies.
    .replace(/<(svg|button|script|style|template|noscript)\b[\s\S]*?<\/\1>/g, '')
    .replace(/<[^>]+aria-hidden="true"[^>]*>[\s\S]*?<\/(span|div)>/g, '')
    .replace(/<!--[\s\S]*?-->/g, '')
  // Code blocks first, so nothing below touches what's inside them.
  const blocks = []
  s = s.replace(/<pre\b[^>]*>([\s\S]*?)<\/pre>/g, (_, inner) => {
    const code = decode(inner.replace(/<\/span>\s*<span class="line">/g, '\n').replace(/<br\s*\/?>/g, '\n').replace(/<[^>]+>/g, ''))
    blocks.push('\n\n```tsx\n' + code.replace(/\n+$/, '') + '\n```\n\n')
    return `\u0000${blocks.length - 1}\u0000`
  })
  s = s
    .replace(/<sup\b[^>]*>[\s\S]*?<\/sup>/g, '')
    .replace(/<a\b[^>]*href="([^"]+)"[^>]*>([\s\S]*?)<\/a>/g, (_, href, text) => {
      const t = text.replace(/<[^>]+>/g, '').trim()
      if (!t) return ''
      if (href.startsWith('#')) return t
      return `[${t}](${href.startsWith('/') ? SITE + href : decode(href)})`
    })
    .replace(/<code\b[^>]*>([\s\S]*?)<\/code>/g, (_, c) => '`' + c.replace(/<[^>]+>/g, '') + '`')
    .replace(/<(strong|b)\b[^>]*>([\s\S]*?)<\/\1>/g, '**$2**')
    .replace(/<(em|i)\b[^>]*>([\s\S]*?)<\/\1>/g, '*$2*')
    .replace(/<kbd\b[^>]*>([\s\S]*?)<\/kbd>/g, '$1')
    .replace(/<h1\b[^>]*>([\s\S]*?)<\/h1>/g, '\n\n# $1\n\n')
    .replace(/<h2\b[^>]*>([\s\S]*?)<\/h2>/g, '\n\n## $1\n\n')
    .replace(/<h3\b[^>]*>([\s\S]*?)<\/h3>/g, '\n\n### $1\n\n')
    .replace(/<h[4-6]\b[^>]*>([\s\S]*?)<\/h[4-6]>/g, '\n\n**$1**\n\n')
    .replace(/<dt\b[^>]*>([\s\S]*?)<\/dt>\s*<dd\b[^>]*>([\s\S]*?)<\/dd>/g, '\n- **$1**: $2')
    .replace(/<li\b[^>]*>/g, '\n- ')
    .replace(/<\/li>/g, '')
    .replace(/<(p|figcaption|ul|ol|dl|section|header|footer|figure|tr)\b[^>]*>/g, '\n\n')
    .replace(/<\/(p|figcaption|ul|ol|dl|section|header|footer|figure|tr|div)>/g, '\n\n')
    .replace(/<t[dh]\b[^>]*>([\s\S]*?)<\/t[dh]>/g, '$1 · ')
    .replace(/<[^>]+>/g, '')
  s = decode(s)
    .split('\n')
    .map((l) => l.replace(/[ \t]+/g, ' ').trim())
    .join('\n')
    .replace(/\n-\n+/g, '\n- ')
    .replace(/\n{3,}/g, '\n\n')
    // Lines that are only a label the eye uses (a lone · or a number) carry nothing as text.
    .replace(/^(·|\d+)$/gm, '')
    .replace(/\n{3,}/g, '\n\n')
    .trim()
  return s.replace(/\u0000(\d+)\u0000/g, (_, i) => blocks[Number(i)]).replace(/\n{3,}/g, '\n\n').trim()
}

const out = {}
for (const p of PAGES) {
  const res = await fetch(BASE + p)
  if (!res.ok) throw new Error(`${p}: ${res.status}`)
  const html = await res.text()
  const md = toMarkdown(body(html, p))
  // The page's own H1 is the envelope's title, so it isn't repeated in the body.
  const h1 = md.match(/^# (.+)$/m)
  out[p] = { title: h1 ? h1[1].trim() : p, body: h1 ? md.replace(h1[0], '').trim() : md }
  console.log(`${p}: ${out[p].body.split(/\s+/).length} words`)
}
writeFileSync(OUT, JSON.stringify(out, null, 2) + '\n')
console.log(`Wrote ${path.relative(process.cwd(), OUT)}`)
