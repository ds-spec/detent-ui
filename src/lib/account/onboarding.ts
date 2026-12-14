import 'server-only'
import { db } from './db'
import { isBuilding, isSource, type Building, type Onboarding, type Source } from '@/site/account/welcome-options'

export async function onboardingFor(email: string): Promise<Onboarding | null> {
  const { rows } = await (await db()).execute({ sql: 'select building, source, started_at, done_at from onboarding where email = ?', args: [email] })
  const r = rows[0]
  if (!r) return null
  const notes = await (await db()).execute({ sql: 'select step, text from onboarding_note where email = ?', args: [email] })
  const note = (step: string) => {
    const n = notes.rows.find((row) => row.step === step)
    return n ? String(n.text) : null
  }
  return {
    buildingNote: note('building'),
    sourceNote: note('source'),
    building: isBuilding(r.building) ? r.building : null,
    source: isSource(r.source) ? r.source : null,
    startedAt: Number(r.started_at),
    doneAt: r.done_at === null ? null : Number(r.done_at),
  }
}

export async function startOnboarding(email: string) {
  await (await db()).execute({ sql: 'insert or ignore into onboarding (email, started_at) values (?, ?)', args: [email, Date.now()] })
}

export async function saveBuilding(email: string, building: Building) {
  await startOnboarding(email)
  await (await db()).execute({ sql: 'update onboarding set building = ? where email = ?', args: [building, email] })
}

export async function saveSource(email: string, source: Source | 'skipped') {
  await startOnboarding(email)
  await (await db()).execute({ sql: 'update onboarding set source = ? where email = ?', args: [source, email] })
}

export async function endOnboarding(email: string, skipped: boolean) {
  await startOnboarding(email)
  await (await db()).execute({ sql: 'update onboarding set done_at = coalesce(done_at, ?), skipped = ? where email = ?', args: [Date.now(), skipped ? 1 : 0, email] })
}

export async function firstInstallSince(email: string, since: number) {
  const client = await db()
  const [installs, keys] = await Promise.all([
    client.execute({ sql: 'select item, at from install where email = ? and at >= ? order by at asc limit 1', args: [email, since] }),
    client.execute({ sql: 'select max(used_at) as used from key where email = ? and used_at >= ?', args: [email, since] }),
  ])
  const first = installs.rows[0]
  return { used: keys.rows[0]?.used != null || !!first, item: first ? String(first.item) : null, at: first ? Number(first.at) : null }
}

export async function saveNote(email: string, step: 'building' | 'source', text: string | null) {
  const client = await db()
  if (!text) await client.execute({ sql: 'delete from onboarding_note where email = ? and step = ?', args: [email, step] })
  else await client.execute({ sql: 'insert into onboarding_note (email, step, text) values (?, ?, ?) on conflict (email, step) do update set text = excluded.text', args: [email, step, text] })
}

export async function finishIfInstalled(email: string, saved: Onboarding | null) {
  if (!saved || saved.doneAt) return false
  const first = await firstInstallSince(email, saved.startedAt)
  if (!first.item) return false
  await endOnboarding(email, false)
  return true
}
