'use client'

import { useState } from 'react'
import type { Ref } from 'react'
import { Checkbox, Switch, SwitchRow } from '@/ui/Toggle'
import type { ToggleForce } from '@/ui/Toggle'
import { Rules, Section, StateGrid, Tokens } from './Doc'
import { Spec } from './Spec'

const FORCE: Record<string, { force?: ToggleForce; disabled?: boolean }> = {
  Rest: {},
  Hover: { force: 'hover' },
  Pressed: { force: 'pressed' },
  Focus: { force: 'focus' },
  Disabled: { disabled: true },
}

export function SwitchPage() {
  const [size, setSize] = useState<'sm' | 'md'>('md')
  const [on, setOn] = useState(true)
  const [prefs, setPrefs] = useState({ alerts: true, digest: false, autoApprove: false })
  return (
    <>
      <Spec picks={[{ label: 'Size', options: ['sm', 'md'], value: size, set: (s) => setSize(s as 'sm' | 'md') }]}>
        {(ref) => <Switch ref={ref as Ref<HTMLButtonElement>} size={size} checked={on} onChange={setOn} label="Specimen" />}
      </Spec>

      <Section title="In a settings list" note="The switch sits on the right edge, the label says what turns on. Flip one: it saves the moment it moves.">
        <div className="flex flex-col gap-5 px-5 py-5">
          <SwitchRow label="Failure alerts" description="Email the owner when a run fails twice in a row." checked={prefs.alerts} onChange={(v) => setPrefs((p) => ({ ...p, alerts: v }))} />
          <SwitchRow label="Weekly digest" description="Spend, runs and eval changes, every Monday." checked={prefs.digest} onChange={(v) => setPrefs((p) => ({ ...p, digest: v }))} />
          <SwitchRow label="Auto-approve low-risk tools" description="Only an admin can change this." checked={prefs.autoApprove} onChange={() => {}} disabled />
        </div>
      </Section>

      <Section title="States" note="Pressing stretches the knob 4px toward where it will go, so the switch feels like it’s about to move.">
        <StateGrid
          cols={4}
          states={['Off', 'On', ...Object.keys(FORCE).filter((k) => k !== 'Rest' && k !== 'Hover').map((k) => `On, ${k.toLowerCase()}`), 'Off, disabled']}
          render={(s) => {
            const key = s.split(', ')[1]
            const f = key ? FORCE[key[0].toUpperCase() + key.slice(1)] ?? {} : {}
            return <Switch checked={s.startsWith('On')} {...f} label={s} />
          }}
        />
      </Section>

      <Rules
        items={[
          ['A switch acts now.', 'Flipping it applies the change with no Save. If the form has a Save button, use a checkbox.'],
          ['Label the thing, not the state.', '“Failure alerts”, not “Turn on alerts” or “Alerts: on”. The switch already says on or off.'],
          ['Right edge in lists, after the label.', 'The label carries the meaning; the switch lines up on one column you can scan.'],
          ['If it’s slow, show it.', 'When the change takes a moment, the switch moves at once and the row shows a spinner. On failure it flips back and says why.'],
          ['Disabled says who can.', '“Only an admin can change this.” in the description, not just a grey switch.'],
        ]}
      />
      <Tokens
        items={[
          ['Track', '32 × 20 md, 26 × 16 sm, pill'],
          ['Knob', '16 md, 12 sm, 2px inset, white'],
          ['Press', 'knob +4px wide toward travel'],
          ['Colour', 'ink when on, ink at 14% when off'],
          ['Motion', 'spring.snappy on x and width'],
          ['Focus', '2px var(--accent), 2px offset'],
        ]}
      />
    </>
  )
}

export function CheckboxPage() {
  const [on, setOn] = useState(true)
  const [tools, setTools] = useState({ search: true, browse: true, code: false })
  const all = Object.values(tools)
  const some = all.some(Boolean) && !all.every(Boolean)
  return (
    <>
      <Spec>{(ref) => <Checkbox ref={ref as Ref<HTMLButtonElement>} checked={on} onChange={setOn} />}</Spec>

      <Section title="A group" note="The parent shows mixed when some are checked. Pressing a mixed parent checks all of them.">
        <div className="flex flex-col gap-3 px-5 py-5">
          <Checkbox
            checked={all.every(Boolean)}
            indeterminate={some}
            onChange={(v) => setTools({ search: v, browse: v, code: v })}
            label="Tools this agent can use"
            description={`${all.filter(Boolean).length} of ${all.length} allowed`}
          />
          <div className="flex flex-col gap-3 pl-[26px]">
            <Checkbox checked={tools.search} onChange={(v) => setTools((t) => ({ ...t, search: v }))} label="Web search" />
            <Checkbox checked={tools.browse} onChange={(v) => setTools((t) => ({ ...t, browse: v }))} label="Browse pages" />
            <Checkbox checked={tools.code} onChange={(v) => setTools((t) => ({ ...t, code: v }))} label="Run code" description="Runs in a sandbox with no network." />
          </div>
        </div>
      </Section>

      <Section title="States">
        <StateGrid
          states={['Off', 'On', 'Mixed', 'Off, hover', 'On, focus', 'Invalid', 'Off, disabled', 'On, disabled']}
          render={(s) => (
            <Checkbox
              checked={s.startsWith('On')}
              indeterminate={s === 'Mixed'}
              invalid={s === 'Invalid'}
              force={s.endsWith('hover') ? 'hover' : s.endsWith('focus') ? 'focus' : undefined}
              disabled={s.endsWith('disabled')}
            />
          )}
        />
      </Section>

      <Rules
        items={[
          ['A checkbox waits.', 'It’s a choice saved with the form. If the change should happen the moment it’s pressed, use a switch.'],
          ['The label is clickable.', 'The whole label toggles the box, and under touch the box has a 36px target.'],
          ['Say it positively.', '“Send me the digest”, not “Don’t send me the digest”. Unchecking should mean no.'],
          ['Mixed is for parents.', 'Only a box that stands for a group shows mixed. Pressing it checks all.'],
          ['Required means an error, not a star.', 'If a box must be checked (terms), the error says so under it when someone tries to continue.'],
        ]}
      />
      <Tokens
        items={[
          ['Box', '16 × 16, radius 4'],
          ['Hit area', '36 × 36 under touch'],
          ['Off', 'surface, 0.5px ring at 28%'],
          ['On', 'ink fill, 1.75px check drawn in 200ms'],
          ['Label', 'Inter 13/18, 10px from the box'],
          ['Description', '12/16 ink-3'],
          ['Focus', '2px var(--accent), 2px offset'],
        ]}
      />
    </>
  )
}
