import 'server-only'
import { COUNTS } from '@/catalog/counts'
import { isProBlock, isProComponent, PLANS } from '@/catalog/pro'
import { installCommand, SITE } from '@/catalog/site'
import { db } from './db'

/* "Send it to my laptop": a phone visitor leaves an email and gets one short plain mail to open on the machine they
   build on: the site, one free install line and one line on Pro. One mail, no list unless they ask. */

export async function recordLaptopSend(r: { email: string; page: string | null; item: string | null; optIn: boolean; firstSource: string | null; lastSource: string | null }) {
  await (await db()).execute({
    sql: 'insert into laptop_send (email, page, item, opt_in, first_source, last_source, created_at) values (?, ?, ?, ?, ?, ?, ?)',
    args: [r.email, r.page, r.item, r.optIn ? 1 : 0, r.firstSource, r.lastSource, Date.now()],
  })
}

const UTM = 'utm_source=email&utm_medium=send_to_desktop&utm_campaign=mobile_capture'

/** The free piece they were looking at, else the chart. */
const freePiece = (item: string | null) => (item && !isProComponent(item) && !isProBlock(item) ? item : 'chart')

export function laptopMail(item: string | null) {
  const text = [
    'Hey,',
    '',
    'Here’s Detent, for your laptop:',
    `${SITE}/?${UTM}`,
    '',
    'Try a free one in your app (MIT):',
    installCommand(freePiece(item), true),
    '',
    `Pro has ${COUNTS.proBlocks} full screens for $${PLANS[0].price}:`,
    `${SITE}/pro?${UTM}`,
    '',
    'Deep',
  ].join('\n')
  const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
  const link = (s: string) => esc(s).replace(/(https:\/\/[^\s<]+)/g, '<a href="$1">$1</a>')
  const html = `<div style="font:15px/1.6 -apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif;color:#18181b;max-width:560px">${text
    .split('\n\n')
    .map((p) => `<p style="margin:0 0 16px">${p.split('\n').map((l) => (l.startsWith('npx ') ? `<code style="font:13px ui-monospace,Menlo,monospace">${esc(l)}</code>` : link(l))).join('<br>')}</p>`)
    .join('')}</div>`
  return { subject: 'Detent, for your laptop', text, html, from: 'Deep at Detent <hello@detentui.com>' }
}
