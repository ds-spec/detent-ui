'use client'

import { useState } from 'react'
import type { ReactNode, Ref } from 'react'
import { Search } from '@/lab/icons'
import { Button } from '@/ui/Button'
import type { Size } from '@/ui/Button'
import { Field, Input, Textarea } from '@/ui/Input'
import type { FieldForce } from '@/ui/Input'
import { Rules, Section, StateGrid, Tokens, Uses } from './Doc'
import { Spec } from './Spec'

const SIZES: Size[] = ['sm', 'md', 'lg']
const KINDS = ['plain', 'icon', 'prefix'] as const
type Kind = (typeof KINDS)[number]

const glyph = <Search size={14} strokeWidth={2.2} />

function lead(kind: Kind): ReactNode {
  if (kind === 'icon') return glyph
  if (kind === 'prefix') return <span>https://</span>
  return undefined
}

const STATES: Record<string, { force?: FieldForce; value?: string; invalid?: boolean; readOnly?: boolean; disabled?: boolean }> = {
  Rest: {},
  Hover: { force: 'hover' },
  Focus: { force: 'focus' },
  Filled: { value: 'Q3 report' },
  Invalid: { value: 'q3@', invalid: true },
  'Read-only': { value: 'run_8f2a', readOnly: true },
  Disabled: { disabled: true },
}

const RULES: [string, string][] = [
  ['A label, always.', 'Above the field, 12px. A placeholder is an example, never the label: it disappears the moment someone types.'],
  ['One line under it.', 'Help or the error, never both. The error replaces the help in the same place, so nothing below jumps.'],
  ['Say what to do, not what went wrong.', '“Use a work email, like ana@acme.com”, not “Invalid input”.'],
  ['Check on blur, clear on fix.', 'Don’t flag a field while someone is still typing into it. Remove the error the moment it’s right.'],
  ['Same height as its button.', 'Fields share 28 / 32 / 36 with Button, so a field and its action always sit on one line.'],
  ['Mark the rare case.', 'Most fields are required, so mark the optional ones instead of starring the rest.'],
  ['Read-only is not disabled.', 'Read-only can be selected and copied. Disabled means the field doesn’t apply right now, and says why nearby.'],
  ['Let text areas grow.', 'Start at three lines and grow with the text, up to a cap where it scrolls.'],
]

const TOKENS: [string, string][] = [
  ['Height', '28 · 32 · 36, the Button heights'],
  ['Padding', '10 · 12 · 14'],
  ['Radius', '6'],
  ['Type', 'Inter 400, 12/16 · 13/18 · 14/20'],
  ['Tracking', '0 · −0.006em · −0.009em'],
  ['Rest', 'surface, 0.5px ring at 16%, 1px inner shade'],
  ['Focus', '1px var(--accent) + 4px halo at 16%, on any focus'],
  ['Invalid', '1px var(--danger) + 4px halo at 14%'],
  ['Label', '12/16 Inter 500, 6px above'],
  ['Note', '12/16, ink-3 for help, danger for errors'],
]

export function InputPage() {
  const [size, setSize] = useState<Size>('md')
  const [kind, setKind] = useState<Kind>('icon')
  const [email, setEmail] = useState('ana@')
  const [touched, setTouched] = useState(true)
  const [note, setNote] = useState('Ship the eval dashboard before the board meeting.')
  const emailBad = touched && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)

  return (
    <>
      <Spec
        picks={[
          { label: 'Kind', options: [...KINDS], value: kind, set: (v) => setKind(v as Kind) },
          { label: 'Size', options: SIZES, value: size, set: (v) => setSize(v as Size) },
        ]}
      >
        {(ref) => <Input ref={ref as Ref<HTMLDivElement>} size={size} lead={lead(kind)} placeholder={kind === 'prefix' ? 'acme.com' : 'Search runs'} className="w-[240px]" aria-label="Specimen" />}
      </Spec>

      <Section title="Kinds" note="The box stays the same. What changes is what sits beside the text.">
        <Uses
          items={[
            { el: <Input placeholder="Run name" className="w-[200px]" aria-label="Run name" />, name: 'Plain', when: 'Most fields. Names, titles, short answers.' },
            { el: <Input lead={glyph} placeholder="Search runs" className="w-[200px]" aria-label="Search runs" />, name: 'Lead icon', when: 'Search and filters, where the icon says what the box does.' },
            { el: <Input lead={<span>https://</span>} placeholder="acme.com" className="w-[200px]" aria-label="Domain" />, name: 'Prefix', when: 'A fixed part of the value people shouldn’t type.' },
            { el: <Input trail={<span>tokens</span>} defaultValue="8,000" className="w-[200px]" aria-label="Budget" inputMode="numeric" />, name: 'Unit', when: 'Numbers with a unit. The unit stays quiet.' },
          ]}
        />
      </Section>

      <Section title="States" note="Focus shows on every focus, not just the keyboard: a field is where the cursor lives.">
        <StateGrid
          states={Object.keys(STATES)}
          render={(s) => {
            const p = STATES[s]
            return <Input force={p.force} defaultValue={p.value} invalid={p.invalid} readOnly={p.readOnly} disabled={p.disabled} placeholder="Name" aria-label={s} tabIndex={-1} className="w-full" />
          }}
        />
      </Section>

      <Section title="Field" note="Label, control, and one line of help that the error replaces. Try the email: it checks when you leave it.">
        <div className="grid gap-8 px-5 py-6 sm:grid-cols-2">
          <Field label="Work email" help="We’ll send the invite here." error={emailBad ? 'Use a full address, like ana@acme.com' : undefined}>
            {(p) => (
              <Input
                {...p}
                type="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value)
                  if (emailBad) setTouched(true)
                }}
                onFocus={() => setTouched(false)}
                onBlur={() => setTouched(true)}
                placeholder="ana@acme.com"
              />
            )}
          </Field>
          <Field label="Team name" optional help="Shown on invoices.">
            {(p) => <Input {...p} placeholder="Acme" />}
          </Field>
          <div className="sm:col-span-2">
            <Field label="Brief" count={[note.length, 120]} error={note.length > 120 ? 'Keep it under 120 characters.' : undefined}>
              {(p) => <Textarea {...p} value={note} onChange={(e) => setNote(e.target.value)} placeholder="What should the agent do?" />}
            </Field>
          </div>
        </div>
      </Section>

      <Section title="With a button" note="Same heights, so the pair sits on one line at every size.">
        <div className="flex flex-col gap-4 px-5 py-6">
          {SIZES.map((s) => (
            <div key={s} className="flex items-center gap-2">
              <Input size={s} placeholder="ana@acme.com" className="w-[220px]" aria-label={`Email ${s}`} />
              <Button size={s} variant="primary">
                Invite
              </Button>
            </div>
          ))}
        </div>
      </Section>

      <Rules items={RULES} />
      <Tokens items={TOKENS} />
    </>
  )
}
