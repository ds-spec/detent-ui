import { deliver } from '@/lib/account/mail'
import { laptopMail, recordLaptopSend } from '@/lib/account/laptop'
import { allowed, cleanEmail, subscribe } from '@/lib/account/subscribers'
import { FIRST, LAST, cookieOf, readSource } from '@/site/source'

type Body = { email?: unknown; page?: unknown; item?: unknown; optIn?: unknown; company?: unknown }
const answer = (body: { ok: true } | { ok: false; error: 'invalid' | 'limited' | 'failed' }, status = 200) => Response.json(body, { status, headers: { 'cache-control': 'no-store' } })
const clip = (v: unknown, n: number, re: RegExp) => (typeof v === 'string' && re.test(v) ? v.slice(0, n) : null)

/** POST { email, page, item, optIn } → { ok: true } or { ok: false, error }. Mails the visitor the links for their laptop. */
export async function POST(req: Request) {
  const body = (await req.json().catch(() => null)) as Body | null
  if (!body) return answer({ ok: false, error: 'invalid' }, 400)
  /* The honeypot: a filled hidden field is a bot. Answer as if it worked. */
  if (typeof body.company === 'string' && body.company) return answer({ ok: true })
  const email = cleanEmail(body.email)
  if (!email) return answer({ ok: false, error: 'invalid' }, 400)
  const page = clip(body.page, 120, /^\/[\w\-/]*$/)
  const item = clip(body.item, 48, /^[a-z0-9-]+$/)
  const optIn = body.optIn === true
  const ip = req.headers.get('cf-connecting-ip') ?? req.headers.get('x-forwarded-for')?.split(',')[0].trim() ?? 'unknown'
  const cookies = req.headers.get('cookie')
  const first = readSource(cookieOf(cookies, FIRST))
  const last = readSource(cookieOf(cookies, LAST))

  try {
    /* Three an hour from one address, and three an hour to one inbox */
    if (!(await allowed(`laptop:${ip}`, 3)) || !(await allowed(`laptop-to:${email}`, 3))) return answer({ ok: false, error: 'limited' }, 429)
    await deliver({ to: email, ...laptopMail(item) })
    await recordLaptopSend({ email, page, item, optIn, firstSource: first?.source ?? null, lastSource: last?.source ?? null })
    if (optIn) await subscribe(email, 'laptop', req.headers.get('cf-ipcountry')?.slice(0, 2) || null)
  } catch (error) {
    console.error('[send-to-desktop]', error)
    return answer({ ok: false, error: 'failed' }, 500)
  }

  return answer({ ok: true })
}

