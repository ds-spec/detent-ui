'use client'

import { useState } from 'react'
import type { Ref } from 'react'
import { Bin, ChevronDown, Copy, More, Pencil, Play } from '@/lab/icons'
import { Button } from '@/ui/Button'
import { Confirm, Dialog, DialogPanel, Menu, MenuPanel } from '@/ui/Surface'
import type { MenuEntry } from '@/ui/Surface'
import { Field, Input } from '@/ui/Input'
import { Rules, Section, Tokens, Uses } from './Doc'
import { Spec } from './Spec'

const RUN: MenuEntry[] = [
  { label: 'Rerun', icon: <Play size={16} />, shortcut: 'R' },
  { label: 'Edit prompt', icon: <Pencil size={16} />, shortcut: 'E' },
  { label: 'Copy run ID', icon: <Copy size={16} />, shortcut: '⌘C' },
  { kind: 'sep' },
  { label: 'Delete run', icon: <Bin size={16} />, shortcut: '⌘⌫', danger: true },
]

export function MenuPage() {
  const [kind, setKind] = useState('actions')
  const [last, setLast] = useState('')
  const [cols, setCols] = useState({ Status: true, Model: true, Cost: false, Duration: true })
  const actions = RUN.map((e) => ('label' in e && e.kind !== 'label' ? { ...e, onSelect: () => setLast(e.label) } : e))
  const columns: MenuEntry[] = [
    { kind: 'label', label: 'Columns' },
    ...Object.entries(cols).map(([k, v]) => ({ label: k, checked: v, onSelect: () => setCols((c) => ({ ...c, [k]: !v })) })),
  ]
  return (
    <>
      <Spec height={380} picks={[{ label: 'Kind', options: ['actions', 'checks'], value: kind, set: setKind }]}>
        {(ref) => (kind === 'actions' ? <MenuPanel ref={ref as Ref<HTMLDivElement>} entries={RUN} active={1} /> : <MenuPanel ref={ref as Ref<HTMLDivElement>} entries={columns} active={2} checks />)}
      </Spec>

      <Section title="Try it" note="Open with a click, then use the keys: arrows move, a letter jumps to it, Enter picks, Escape closes and puts focus back on the button.">
        <div className="flex flex-wrap items-center gap-3 px-5 py-6">
          <Menu entries={actions} align="start" trigger={(p) => <Button {...p} variant="secondary" icon={<More size={16} />} aria-label="Run actions" />} />
          <Menu entries={columns} checks trigger={(p) => <Button {...p} trail={<ChevronDown size={14} strokeWidth={2.2} />}>Columns</Button>} />
          <span className="f-ui text-[13px] text-ink-3">{last ? `Picked: ${last}` : 'Nothing picked yet'}</span>
        </div>
      </Section>

      <Section title="Rows">
        <Uses
          items={[
            { el: <MenuPanel entries={[{ label: 'Edit prompt', icon: <Pencil size={16} />, shortcut: 'E' }]} active={-1} />, name: 'Action', when: 'Icon, verb, shortcut. Icons only if most rows have one.' },
            { el: <MenuPanel entries={[{ label: 'Delete run', icon: <Bin size={16} />, danger: true }]} active={0} />, name: 'Danger', when: 'Last, after a separator. Red text, a red wash on hover.' },
            { el: <MenuPanel entries={[{ label: 'Cost', checked: true }]} active={-1} checks />, name: 'Check', when: 'Toggles that keep the menu open state readable: the tick column is always reserved.' },
            { el: <MenuPanel entries={[{ kind: 'label', label: 'Columns' }]} active={-1} />, name: 'Group label', when: 'Names a group when there are two or more. 12px ink-3.' },
          ]}
        />
      </Section>

      <Rules
        items={[
          ['Verbs, sorted by use.', 'The most common action first. Rarely used and destructive actions go last.'],
          ['Danger after a line.', 'A separator, then the destructive action in red. It still confirms if it can’t be undone.'],
          ['Shortcuts teach.', 'Show the key on the right in ink-3, so the menu makes itself unnecessary.'],
          ['Keyboard is complete.', 'Arrows, Home, End, typeahead, Enter, Escape. Focus returns to the trigger on close.'],
          ['Seven or so.', 'Past about seven actions, group them with labels or split the menu.'],
          ['Hover highlights, it doesn’t select.', 'A row is chosen on release, so a passing cursor never fires anything.'],
        ]}
      />
      <Tokens
        items={[
          ['Panel', 'min 200 wide, 4px inset, radius 8'],
          ['Row', '28 high, 8px padding, radius 6'],
          ['Type', 'Inter 400, 13/18; shortcut 12px ink-3'],
          ['Highlight', 'surface-2 light, white at 6% dark'],
          ['Shadow', '0.5px ring, 0 8 40 at 6%, 0 12 32 −16 at 18%'],
          ['Motion', '140ms in from 97% scale, 80ms out'],
        ]}
      />
    </>
  )
}

export function DialogPage() {
  const [kind, setKind] = useState('confirm')
  const [confirm, setConfirm] = useState(false)
  const [form, setForm] = useState(false)
  const [name, setName] = useState('Support triage')
  const [deleted, setDeleted] = useState(false)

  const confirmActions = (
    <>
      <Button>Cancel</Button>
      <Button variant="danger">Delete agent</Button>
    </>
  )
  const formActions = (
    <>
      <Button>Cancel</Button>
      <Button variant="primary">Save</Button>
    </>
  )

  return (
    <>
      <Spec height={380} picks={[{ label: 'Kind', options: ['confirm', 'form'], value: kind, set: setKind }]}>
        {(ref) =>
          kind === 'confirm' ? (
            <DialogPanel ref={ref as Ref<HTMLDivElement>} title="Delete Support triage?" actions={confirmActions}>
              Its 128 runs and their traces are deleted with it. This can’t be undone.
            </DialogPanel>
          ) : (
            <DialogPanel ref={ref as Ref<HTMLDivElement>} title="Rename agent" actions={formActions}>
              <div className="mt-3">
                <Input defaultValue="Support triage" aria-label="Agent name" />
              </div>
            </DialogPanel>
          )
        }
      </Spec>

      <Section title="Try it" note="Escape or the backdrop closes it. Tab stays inside. Focus starts on the safe choice and goes back to the button that opened it.">
        <div className="flex flex-wrap items-center gap-3 px-5 py-6">
          <Button variant="danger" onClick={() => setConfirm(true)} disabled={deleted}>
            Delete agent
          </Button>
          <Button onClick={() => setForm(true)}>Rename</Button>
          <span className="f-ui text-[13px] text-ink-3">{deleted ? `${name} deleted.` : name}</span>
          {deleted && (
            <Button size="sm" variant="ghost" onClick={() => setDeleted(false)}>
              Restore
            </Button>
          )}
        </div>
      </Section>

      <Confirm
        open={confirm}
        onClose={() => setConfirm(false)}
        onConfirm={() => setDeleted(true)}
        title={`Delete ${name}?`}
        body="Its 128 runs and their traces are deleted with it. This can’t be undone."
        action="Delete agent"
      />
      <RenameDialog open={form} onClose={() => setForm(false)} name={name} onSave={setName} />

      <Section title="Kinds">
        <Uses
          items={[
            { el: <span className="f-ui text-[13px] text-ink">Confirm</span>, name: 'Confirm', when: 'Only for what can’t be undone. Title asks the question with the object’s name; Cancel has focus.' },
            { el: <span className="f-ui text-[13px] text-ink">Short form</span>, name: 'Form', when: 'One to three fields that belong to one action: rename, invite, create. More than that is a page or a sheet.' },
          ]}
        />
      </Section>

      <Rules
        items={[
          ['Ask about the thing, by name.', '“Delete Support triage?”, not “Are you sure?”. The body says what else goes with it.'],
          ['The button repeats the verb.', '“Delete agent”, not “OK” or “Yes”. Someone reading only the button knows what happens.'],
          ['Confirm only what can’t be undone.', 'If it can be undone, do it and show Undo. Every needless confirm trains people to click through.'],
          ['Focus starts safe.', 'On Cancel for a destructive confirm, on the first field for a form.'],
          ['Primary on the right.', 'Cancel, then the action. The order is the same in every dialog.'],
          ['One task, then gone.', 'No dialogs on dialogs, no scrolling bodies. A longer task deserves its own page.'],
        ]}
      />
      <Tokens
        items={[
          ['Width', 'max 400, 16px from the screen edge'],
          ['Padding', '20'],
          ['Radius', '12, the outer-frame step'],
          ['Title', 'Inter 500, 16/24, −0.012em'],
          ['Body', '13/20 ink-2, 6px under the title'],
          ['Actions', 'right-aligned, 8 apart, 20 under the body'],
          ['Backdrop', 'black at 25% light, 60% dark'],
          ['Motion', '200ms in from 97% and 6px down, 100ms out'],
        ]}
      />
    </>
  )
}

function RenameDialog({ open, onClose, name, onSave }: { open: boolean; onClose: () => void; name: string; onSave: (v: string) => void }) {
  const [value, setValue] = useState(name)
  const empty = !value.trim()
  return (
    <Dialog
      open={open}
      onClose={onClose}
      title="Rename agent"
      actions={
        <>
          <Button onClick={onClose}>Cancel</Button>
          <Button
            variant="primary"
            disabled={empty}
            onClick={() => {
              onSave(value.trim())
              onClose()
            }}
          >
            Save
          </Button>
        </>
      }
    >
      <div className="mt-3">
        <Field label="Name" error={empty ? 'An agent needs a name.' : undefined}>
          {(p) => <Input {...p} data-autofocus value={value} onChange={(e) => setValue(e.target.value)} />}
        </Field>
      </div>
    </Dialog>
  )
}
