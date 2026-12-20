import 'server-only'
import { db } from './db'

/* Team: one payment buys N seats. The buyer (the purchase's email) holds one seat and hands out the rest by
   email. A seat gives Pro for as long as the team's purchase stands: remove someone, or refund the team, and
   their keys stop working at once (planFor asks here on every check), though the keys themselves are kept. */

export type Member = { email: string; addedAt: number }
export type Team = { seats: number; members: Member[] }

/** Seats an owner bought, across every Team purchase still standing. 0 when they bought none. */
async function seatsOf(owner: string) {
  const { rows } = await (await db()).execute({
    sql: 'select coalesce(sum(t.seats), 0) as n from team t join purchase p on p.order_id = t.order_id where p.email = ? and p.refunded = 0',
    args: [owner],
  })
  return Number(rows[0]?.n ?? 0)
}

export async function recordTeam(orderId: string, seats: number) {
  await (await db()).execute({ sql: 'insert or ignore into team (order_id, seats, created_at) values (?, ?, ?)', args: [orderId, seats, Date.now()] })
}

/** The team this email owns, or null when they didn't buy one. */
export async function teamOf(owner: string): Promise<Team | null> {
  const seats = await seatsOf(owner)
  if (!seats) return null
  const { rows } = await (await db()).execute({ sql: 'select email, added_at from seat where owner = ? order by added_at', args: [owner] })
  return { seats, members: rows.map((r) => ({ email: String(r.email), addedAt: Number(r.added_at) })) }
}

/** The team that gave this email a seat: its owner and when they were added. Null when they hold none. */
export async function seatOf(email: string): Promise<{ owner: string; since: number } | null> {
  const { rows } = await (await db()).execute({
    sql: `select s.owner, s.added_at from seat s where s.email = ? and exists (
            select 1 from team t join purchase p on p.order_id = t.order_id where p.email = s.owner and p.refunded = 0)
          order by s.added_at limit 1`,
    args: [email],
  })
  return rows.length ? { owner: String(rows[0].owner), since: Number(rows[0].added_at) } : null
}

export type AddResult = { ok: true } | { ok: false; error: string }

export async function addMember(owner: string, email: string): Promise<AddResult> {
  if (email === owner) return { ok: false, error: 'You already hold a seat as the buyer.' }
  const team = await teamOf(owner)
  if (!team) return { ok: false, error: 'This account has no Team plan.' }
  if (team.members.some((m) => m.email === email)) return { ok: false, error: `${email} is already on your team.` }
  /* The owner holds one seat, so members can fill the rest */
  if (team.members.length >= team.seats - 1) return { ok: false, error: `All ${team.seats} seats are taken. Remove someone first.` }
  await (await db()).execute({ sql: 'insert or ignore into seat (owner, email, added_at) values (?, ?, ?)', args: [owner, email, Date.now()] })
  return { ok: true }
}

export async function removeMember(owner: string, email: string) {
  await (await db()).execute({ sql: 'delete from seat where owner = ? and email = ?', args: [owner, email] })
}
