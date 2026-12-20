import { SITE } from '@/catalog/site'

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

/** Sent to someone the Team owner adds. No sign-in link inside: they sign in at /account with this address. */
export function seatMail({ owner }: { owner: string }) {
  const account = `${SITE}/account`
  const subject = `${owner} added you to their Detent Pro team`
  const text = [
    'Hey,',
    '',
    `${owner} added you to their Detent Pro team, so Pro is on this email now.`,
    '',
    `Sign in at ${account} with this address to make your key. Every setup step is written out there.`,
    '',
    'Then install anything:',
    '',
    '  npx shadcn add @detent-pro/askchart',
    '',
    `If you didn't expect this, ignore it, or ask ${owner}.`,
    '',
    'Deep',
    'Detent',
  ].join('\n')
  const font = "-apple-system,BlinkMacSystemFont,'Segoe UI',Inter,Helvetica,Arial,sans-serif"
  const p = 'margin:0 0 18px;font-size:15px;line-height:25px;color:#1d1d1f'
  const html = `<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(subject)}</title></head>
<body style="margin:0;padding:0;background:#ffffff"><table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr><td align="center" style="padding:48px 20px 40px">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:480px"><tr><td style="font-family:${font}">
<p style="${p}">Hey,</p>
<p style="${p}"><strong>${esc(owner)}</strong> added you to their Detent Pro team, so Pro is on this email now.</p>
<p style="${p}"><a href="${account}" style="display:inline-block;padding:10px 16px;border-radius:8px;background:#1d1d1f;color:#ffffff;text-decoration:none;font-size:14px;font-weight:500">Sign in to make your key</a></p>
<p style="${p}">Sign in with this address. Every setup step is written out on your account page.</p>
<p style="margin:0 0 18px;font-size:13px;line-height:21px;color:#6e6e73">If you didn't expect this, ignore it, or ask ${esc(owner)}.</p>
<p style="margin:0;font-size:15px;line-height:25px;color:#1d1d1f">Deep<br><span style="color:#6e6e73">Detent</span></p>
</td></tr></table></td></tr></table></body></html>`
  return { subject, text, html }
}
