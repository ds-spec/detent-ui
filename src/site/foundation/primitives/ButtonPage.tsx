'use client'

import { useState } from 'react'
import type { ReactNode, Ref } from 'react'
import { ArrowUpRight, Check, More, Plus } from '@/lab/icons'
import { Button, SPEC } from '@/ui/Button'
import type { Force, Size, Variant } from '@/ui/Button'
import { Mono, Rules, Section, States, Tokens, Uses } from './Doc'
import { Spec } from './Spec'

const VARIANTS: { v: Variant; name: string; when: string }[] = [
  { v: 'primary', name: 'Primary', when: 'The one action the view exists for. One per view.' },
  { v: 'secondary', name: 'Secondary', when: 'Every other action. When unsure, this one.' },
  { v: 'ghost', name: 'Ghost', when: 'Inside toolbars, rows and menus, where a frame would be noise.' },
  { v: 'danger', name: 'Danger', when: 'Deletes or breaks something. Never focused by default.' },
]

const SIZES: Size[] = ['sm', 'md', 'lg']

const STATES: Record<string, { force?: Force; loading?: boolean; done?: ReactNode; disabled?: boolean }> = {
  Rest: {},
  Hover: { force: 'hover' },
  Pressed: { force: 'pressed' },
  Focus: { force: 'focus' },
  Loading: { loading: true },
  // The check replaces the label inside the same width; a longer word would spill.
  Done: { done: <Check size={16} strokeWidth={2.4} aria-label="Saved" /> },
  Disabled: { disabled: true },
}

const RULES: [string, string][] = [
  ['One primary per view.', 'If two actions both feel primary, one of them is not.'],
  ['A verb and its object.', '“Save changes”, “Invite people”. Never “OK” or “Submit”.'],
  ['One action, one label.', 'The same action reads the same everywhere. “Try for free” and “Get started” are two names for one door.'],
  ['Danger asks only when it can’t be undone.', 'If it can be undone, do it and offer Undo. Danger is never the default focus.'],
  ['Loading keeps its width.', 'The label fades and the spinner takes its place, so nothing next to it moves.'],
  ['Don’t disable without a reason.', 'A disabled button says why in a tooltip, or it stays enabled and explains on press.'],
  ['Icon-only needs a name.', 'An aria-label always, and a tooltip on hover.'],
  ['Touch grows it.', 'Under a coarse pointer, sm and md become 36px tall. The look stays, the target grows.'],
]

const TOKENS: [string, string][] = [
  ['Height', '28 · 32 · 36, and 36 · 36 · 40 under touch'],
  ['Padding', '10 · 12 · 14, minus 2 on an icon side'],
  ['Gap', '6 · 6 · 8'],
  ['Radius', '6'],
  ['Type', 'Inter 500, 12/16 · 13/18 · 14/20, cv11 ss03'],
  ['Tracking', '−0.002em · −0.009em · −0.012em'],
  ['Focus', '2px var(--accent), 2px offset, keyboard only'],
  ['Press', 'scale 0.97, inset shadow'],
  ['Transition', '150ms ease-out on colour and shadow'],
  ['Disabled', '40% opacity, no pointer events'],
]

export function ButtonPage() {
  const [variant, setVariant] = useState<Variant>('primary')
  const [size, setSize] = useState<Size>('md')
  return (
    <>
      <Spec
        picks={[
          { label: 'Variant', options: VARIANTS.map((v) => v.v), value: variant, set: (v) => setVariant(v as Variant) },
          { label: 'Size', options: SIZES, value: size, set: (v) => setSize(v as Size) },
        ]}
      >
        {(ref) => (
          <Button ref={ref as Ref<HTMLButtonElement>} variant={variant} size={size} tabIndex={-1}>
            {variant === 'danger' ? 'Delete run' : 'Save changes'}
          </Button>
        )}
      </Spec>

      <Section title="Variants" note="Four weights of the same action. The weight says how much the view wants you to press it.">
        <Uses items={VARIANTS.map(({ v, name, when }) => ({ el: <Button variant={v}>{v === 'danger' ? 'Delete run' : 'Save changes'}</Button>, name, when }))} />
      </Section>

      <Section title="Sizes" note="md is the default. sm sits in toolbars and dense rows, lg in forms and empty states. Inputs share these heights, so a field and its button always line up.">
        <div className="grid sm:grid-cols-3">
          {SIZES.map((s) => (
            <div key={s} className="flex flex-col items-start gap-3 px-5 py-5 [&+&]:shadow-[inset_0_1px_0_var(--line)] sm:[&+&]:shadow-[inset_1px_0_0_var(--line)]">
              <Button size={s} variant="secondary">
                Save changes
              </Button>
              <span>
                <span className="block text-[13px] text-ink">{s}</span>
                <Mono>
                  {SPEC[s].h} · {SPEC[s].type}px · pad {SPEC[s].px}
                </Mono>
              </span>
            </div>
          ))}
        </div>
      </Section>

      <Section title="States" note="Every state, pinned. Loading and Done keep the button’s width, so nothing beside it moves.">
        <States
          rows={VARIANTS.map((v) => v.v)}
          states={Object.keys(STATES)}
          render={(v, s) => (
            <Button variant={v} tabIndex={-1} {...STATES[s]}>
              Save
            </Button>
          )}
        />
      </Section>

      <Section title="Content" note="An icon side gives back 2px of padding, so the label still reads as centred. Shortcuts sit at the end in the quiet tone.">
        <Uses
          items={[
            { el: <Button lead={<Plus size={14} strokeWidth={2.2} />}>New run</Button>, name: 'Lead icon', when: 'The icon names the action faster than the word.', spec: 'pad 10 / 12' },
            { el: <Button variant="ghost" trail={<ArrowUpRight size={14} strokeWidth={2.2} />}>Open trace</Button>, name: 'Trail icon', when: 'Where the action goes: out, down, onward.', spec: 'pad 12 / 10' },
            { el: <Button variant="primary" hint="⌘S">Save</Button>, name: 'Shortcut', when: 'Teach the key on the button people already press.', spec: 'hint at 55%' },
            { el: <Button variant="ghost" icon={<More size={16} />} aria-label="More actions" />, name: 'Icon only', when: 'Toolbars and rows, with an aria-label and a tooltip.', spec: '32 × 32' },
          ]}
        />
      </Section>

      <Rules items={RULES} />
      <Tokens items={TOKENS} />
    </>
  )
}
