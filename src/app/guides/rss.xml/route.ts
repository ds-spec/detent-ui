import { GUIDES } from '@/catalog/guides'
import { SITE } from '@/catalog/pro'

/* The guides as RSS 2.0, read from the same catalog as /guides, so a new guide reaches feed readers (daily.dev,
   Feedly, newsletters) the moment it is listed. Dates come from the catalog, never the clock, so the feed only
   changes when a guide does. */

const FEED = `${SITE}/guides/rss.xml`

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&apos;')

/** A catalog day ('2026-12-04') as the RFC 822 date RSS expects, at noon UTC so no reader shifts it to another day. */
const rfc822 = (iso: string) => new Date(`${iso}T12:00:00Z`).toUTCString()

export function GET() {
  const guides = [...GUIDES].sort((a, b) => b.iso.localeCompare(a.iso))
  const items = guides.map((g) => {
    const link = `${SITE}${g.path}`
    return [
      '    <item>',
      `      <title>${esc(g.title)}</title>`,
      `      <link>${link}</link>`,
      `      <guid isPermaLink="true">${link}</guid>`,
      `      <pubDate>${rfc822(g.iso)}</pubDate>`,
      `      <category>${esc(g.topic)}</category>`,
      `      <description>${esc(g.description)}</description>`,
      '    </item>',
    ].join('\n')
  })

  const xml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">',
    '  <channel>',
    '    <title>Detent UI Guides</title>',
    `    <link>${SITE}/guides</link>`,
    `    <atom:link href="${FEED}" rel="self" type="application/rss+xml" />`,
    '    <description>Guides to AI product UI in React: approvals, chat, agents and the AI SDK, with live demos.</description>',
    '    <language>en-us</language>',
    `    <lastBuildDate>${rfc822(guides[0].iso)}</lastBuildDate>`,
    ...items,
    '  </channel>',
    '</rss>',
    '',
  ].join('\n')

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/rss+xml; charset=utf-8',
      'Cache-Control': 'public, s-maxage=3600, stale-while-revalidate=86400',
      'Access-Control-Allow-Origin': '*',
    },
  })
}
