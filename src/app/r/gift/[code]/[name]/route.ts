import { proItemByName } from '@/catalog/pro-items'
import { SITE } from '@/catalog/pro'
import { openGift } from '@/lib/account/gifts'

const SHARED = ['theme']
const answer = (status: number, error: string, message: string) => Response.json({ error, message }, { status, headers: { 'cache-control': 'private, no-store' } })

export async function GET(req: Request, { params }: { params: Promise<{ code: string; name: string }> }) {
  const { code, name: raw } = await params
  const name = raw.replace(/\.json$/, '')
  let gift
  try {
    gift = await openGift(code, !SHARED.includes(name))
  } catch {
    return answer(503, 'Gift check unavailable', 'Couldn’t check this gift link just now. Wait a minute and run the same install again.')
  }
  if (!gift) return answer(404, 'Gift link not found', `This gift link isn’t valid. Check the command in your email, or write to hello@detentui.com.`)
  if (gift === 'used') return answer(403, 'Gift link used up', `This gift link has reached its install limit. Write to hello@detentui.com if you need it again.`)
  if (name !== gift.piece && !SHARED.includes(name)) return answer(403, 'Not part of this gift', `This link installs ${gift.piece} only. Everything else is in Detent Pro: ${SITE}/pro`)
  const item = proItemByName(name)
  if (!item) return answer(404, 'Not available', 'This piece isn’t available on this build.')
  const registryDependencies = item.registryDependencies?.map((d) => {
    const pro = d.match(/^@detent-pro\/(.+)$/)
    return pro && SHARED.includes(pro[1]) ? `${new URL(req.url).origin}/r/gift/${code}/${pro[1]}` : d
  })
  return Response.json({ ...item, ...(registryDependencies ? { registryDependencies } : {}) }, { headers: { 'cache-control': 'private, no-store' } })
}
