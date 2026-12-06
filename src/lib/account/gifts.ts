import 'server-only'
import { randomBytes } from 'node:crypto'
import { db } from './db'

export const GIFT = { piece: 'trace', name: 'Run waterfall' } as const
const LIMIT = 20

const newCode = () => randomBytes(8).toString('base64url')

export async function giftFor(email: string) {
  const client = await db()
  const { rows } = await client.execute({ sql: 'select code from gift where email = ?', args: [email] })
  if (rows.length) return String(rows[0].code)
  const code = newCode()
  await client.execute({ sql: 'insert into gift (code, email, piece, created_at) values (?, ?, ?, ?) on conflict (email) do nothing', args: [code, email, GIFT.piece, Date.now()] })
  const again = await client.execute({ sql: 'select code from gift where email = ?', args: [email] })
  return String(again.rows[0].code)
}

export async function openGift(code: string, counted: boolean) {
  if (!/^[A-Za-z0-9_-]{8,16}$/.test(code)) return null
  const client = await db()
  const { rows } = await client.execute({ sql: 'select piece, installs from gift where code = ?', args: [code] })
  if (!rows.length) return null
  const installs = Number(rows[0].installs)
  if (installs >= LIMIT) return 'used' as const
  if (counted) await client.execute({ sql: 'update gift set installs = installs + 1 where code = ?', args: [code] })
  return { piece: String(rows[0].piece) }
}
