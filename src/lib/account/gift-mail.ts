import 'server-only'
import { SITE } from '@/catalog/site'
import { GIFT } from './gifts'
import { unsubscribeLink } from './subscribers'

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

export function giftMail(email: string, code: string) {
  const out = unsubscribeLink(email)
  const command = `npx shadcn@latest add ${SITE}/r/gift/${code}/${GIFT.piece}`
  const page = `${SITE}/components/${GIFT.piece}`
  const pro = `${SITE}/pro`
  const subject = `Your free Pro piece: ${GIFT.name}`
  const lines = {
    opener: `Thanks for telling us what to build next. As promised, here’s a Pro piece on us: ${GIFT.name}, a step-by-step view of what your agent did and how long each step took.`,
    install: 'Install it with one command in your project:',
    agent: 'Or paste that line to Claude Code or Cursor and let it do the rest.',
    next: 'When your wish ships, you’ll hear about it here first. And if you want the whole set (agent dashboard, approvals, runs and full templates), that’s Pro.',
    ask: 'One question: what are you building? Just reply with a line. I read every one.',
  }
  const text = [
    'Hey,',
    '',
    lines.opener,
    '',
    lines.install,
    command,
    '',
    lines.agent,
    `See it live: ${page}`,
    '',
    lines.next,
    `See Pro: ${pro}`,
    '',
    lines.ask,
    '',
    'Deep from Detent',
    '',
    '---',
    `You signed up at detentui.com. Unsubscribe in one click: ${out}`,
  ].join('\n')

  const font = "-apple-system,BlinkMacSystemFont,'Segoe UI',Inter,Helvetica,Arial,sans-serif"
  const mono = "ui-monospace,SFMono-Regular,Menlo,Consolas,monospace"
  const p = 'margin:0 0 16px;font-size:15px;line-height:24px;color:#1c1b19'
  const html = `<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="color-scheme" content="light"><meta name="supported-color-schemes" content="light"></head>
<body style="margin:0;padding:0;background:#ffffff;-webkit-font-smoothing:antialiased">
<div style="display:none;max-height:0;overflow:hidden">${esc(GIFT.name)} is yours. One command to install.</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#ffffff"><tr><td align="center" style="padding:44px 20px 36px">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:480px"><tr><td style="font-family:${font}">
<p style="${p}">Hey,</p>
<p style="${p}">${esc(lines.opener)}</p>
<p style="${p}">${esc(lines.install)}</p>
<div style="margin:0 0 16px;padding:12px 14px;border-radius:8px;background:#f4f4f5;font-family:${mono};font-size:13px;line-height:20px;color:#18181b;word-break:break-all">${esc(command)}</div>
<p style="${p}">${esc(lines.agent)}</p>
<table role="presentation" cellpadding="0" cellspacing="0" style="margin:2px 0 20px"><tr><td style="border-radius:8px;background:#18181b"><a href="${page}" style="display:inline-block;padding:11px 18px;font-family:${font};font-size:14px;font-weight:500;color:#ffffff;text-decoration:none">See ${esc(GIFT.name)} live</a></td></tr></table>
<p style="${p}">${esc(lines.next)} <a href="${pro}" style="color:#1c1b19;text-decoration:underline">See Pro</a>.</p>
<p style="${p}">${esc(lines.ask)}</p>
<p style="margin:0;font-size:15px;line-height:24px;color:#1c1b19">Deep from Detent</p>
<div style="height:1px;background:#eeede9;margin:36px 0 14px"></div>
<p style="margin:0;font-size:12px;line-height:18px;color:#9a9893">You signed up at <a href="${SITE}" style="color:#9a9893;text-decoration:none">detentui.com</a>. <a href="${esc(out)}" style="color:#9a9893;text-decoration:underline">Unsubscribe</a></p>
</td></tr></table>
</td></tr></table>
</body></html>`
  return { subject, text, html }
}
