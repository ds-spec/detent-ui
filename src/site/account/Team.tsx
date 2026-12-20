'use client'

import { useActionState, useEffect, useRef, useState } from 'react'
import { useFormStatus } from 'react-dom'
import { addSeat, removeSeat, type SeatState } from '@/app/account/actions'
import { Avatar } from '@/site/UserMenu'
import { SettingsCard, SMALL } from './Settings'

export type TeamView = { seats: number; members: { email: string; addedAt: number }[] }

const day = (at: number) => new Intl.DateTimeFormat('en', { day: 'numeric', month: 'short', timeZone: 'UTC' }).format(at)
const QUIET = 'ring-focus flex h-8 items-center rounded-[8px] px-2.5 text-footnote text-ink-3 transition-colors duration-150 hover:bg-[color-mix(in_oklch,var(--ink)_7%,transparent)] hover:text-ink'
const FIELD =
  'block h-8 w-full min-w-0 rounded-[6px] bg-surface px-3 text-[16px] text-ink outline-none transition-[box-shadow] duration-150 placeholder:text-ink-3 sm:text-[13px] shadow-[inset_0_1px_1px_rgb(0_0_0/0.03),0_0_0_0.5px_rgb(0_0_0/0.16)] hover:shadow-[inset_0_1px_1px_rgb(0_0_0/0.03),0_0_0_0.5px_rgb(0_0_0/0.26)] focus:shadow-[0_0_0_1px_var(--accent),0_0_0_4px_color-mix(in_oklch,var(--accent)_16%,transparent)] dark:shadow-[inset_0_1px_1px_rgb(0_0_0/0.25),0_0_0_0.5px_rgb(255_255_255/0.14)]'

/** The Team owner's seats: who holds one, how many are left, add by email, remove with a second press. */
export function TeamCard({ owner, team }: { owner: { email: string; image: string | null }; team: TeamView }) {
  const used = team.members.length + 1
  const left = team.seats - used
  return (
    <SettingsCard
      id="team"
      title="Team"
      line="Add someone by email and Pro goes on their account. They sign in with that address and make their own key. Remove them and their keys stop working at once."
      foot={
        <span className="tnum">
          {used} of {team.seats} seats used{left > 0 ? ` · ${left} left` : ''}
        </span>
      }
    >
      <ul className="overflow-hidden rounded-[8px] shadow-[0_0_0_1px_var(--line)]">
        <Seat email={owner.email} image={owner.image} detail="You · bought the team" />
        {team.members.map((m) => (
          <Seat key={m.email} email={m.email} detail={`Added ${day(m.addedAt)}`} end={<RemoveSeat email={m.email} />} />
        ))}
        {Array.from({ length: Math.max(0, left) }, (_, i) => (
          <li key={`open-${i}`} className="flex h-[52px] items-center gap-3 px-4 shadow-[inset_0_1px_0_var(--line)]">
            <span aria-hidden className="size-7 shrink-0 rounded-full shadow-[inset_0_0_0_1px_var(--line-strong)] [background:repeating-linear-gradient(135deg,transparent_0_3px,color-mix(in_oklch,var(--ink)_5%,transparent)_3px_4px)]" />
            <span className="text-[13px] text-ink-3">Open seat</span>
          </li>
        ))}
      </ul>
      {left > 0 ? <AddSeat /> : <p className="mt-3 text-[13px] text-ink-3">Every seat is taken. Remove someone to add someone else.</p>}
    </SettingsCard>
  )
}

function Seat({ email, image = null, detail, end }: { email: string; image?: string | null; detail: string; end?: React.ReactNode }) {
  return (
    <li className="flex h-[52px] items-center gap-3 px-4 [&+li]:shadow-[inset_0_1px_0_var(--line)]">
      <Avatar email={email} image={image} size={28} />
      <div className="min-w-0 flex-1">
        <p className="truncate text-[13px] font-medium text-ink">{email}</p>
        <p className="truncate text-[12px] text-ink-3">{detail}</p>
      </div>
      {end}
    </li>
  )
}

function AddSeat() {
  const [state, action] = useActionState<SeatState, FormData>(addSeat, {})
  const form = useRef<HTMLFormElement>(null)
  useEffect(() => {
    if (state.added) form.current?.reset()
  }, [state])
  return (
    <form ref={form} action={action} className="mt-3">
      <div className="flex gap-2">
        <label htmlFor="seat-email" className="sr-only">
          Teammate’s email
        </label>
        <input id="seat-email" name="email" type="email" required autoComplete="off" placeholder="teammate@company.com" defaultValue={state.error ? state.email : ''} aria-invalid={!!state.error} aria-describedby="seat-note" className={FIELD} />
        <AddNow />
      </div>
      <p id="seat-note" aria-live="polite" className={`mt-2 text-[12px] ${state.error ? 'text-danger' : 'text-ink-3'}`}>
        {state.error ?? (state.added ? `Added ${state.added}. We’ve emailed them how to sign in.` : 'We email them a note saying you added them.')}
      </p>
    </form>
  )
}

function AddNow() {
  const { pending } = useFormStatus()
  return (
    <button type="submit" disabled={pending} className={`${SMALL} shrink-0`}>
      {pending ? 'Adding…' : 'Add'}
    </button>
  )
}

function RemoveSeat({ email }: { email: string }) {
  const [asking, setAsking] = useState(false)
  if (!asking)
    return (
      <button type="button" onClick={() => setAsking(true)} aria-label={`Remove ${email}`} className={QUIET}>
        Remove
      </button>
    )
  return (
    <form action={removeSeat} className="flex items-center gap-1">
      <input type="hidden" name="email" value={email} />
      <button type="button" onClick={() => setAsking(false)} className={QUIET} autoFocus>
        Cancel
      </button>
      <RemoveNow />
    </form>
  )
}

function RemoveNow() {
  const { pending } = useFormStatus()
  return (
    <button type="submit" disabled={pending} className="ring-focus grid h-8 items-center rounded-[8px] bg-danger px-3 text-footnote font-medium text-white transition-opacity duration-150 hover:opacity-90 disabled:opacity-60">
      {pending ? 'Removing…' : 'Remove'}
    </button>
  )
}

/** A teammate's line: whose team gave them Pro. */
export function SeatNote({ owner }: { owner: string }) {
  return (
    <p className="rounded-[8px] px-4 py-3 text-[13px] text-ink-3 shadow-[0_0_0_1px_var(--line)]">
      Your Pro comes from <span className="font-medium text-ink">{owner}</span>’s team. If they remove you, Pro and your keys stop working.
    </p>
  )
}
