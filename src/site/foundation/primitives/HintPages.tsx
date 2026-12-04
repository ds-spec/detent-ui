'use client'

import { useState } from 'react'
import type { Ref } from 'react'
import { Copy, More, Pencil, Bin, Search } from '@/lab/icons'
import { Button } from '@/ui/Button'
import { Bubble, Delayed, Kbd, Spinner, Tooltip } from '@/ui/Hint'
import { Mono, Rules, Section, StateGrid, Tokens, Uses } from './Doc'
import { Spec } from './Spec'

export function KbdPage() {
  const [combo, setCombo] = useState('⌘ K')
  return (
    <>
      <Spec picks={[{ label: 'Keys', options: ['⌘ K', '⇧ ⌘ P', '↵', 'Esc'], value: combo, set: setCombo }]}>
        {(ref) => <Kbd ref={ref as Ref<HTMLSpanElement>} keys={combo.split(' ')} />}
      </Spec>

      <Section title="Where it sits" note="One key per chip, 3px apart. Shortcuts hide under a coarse pointer, where there is no keyboard to teach.">
        <Uses
          items={[
            {
              el: (
                <span className="f-ui inline-flex items-center gap-2 text-[13px] text-ink-3">
                  Search <Kbd keys={['⌘', 'K']} />
                </span>
              ),
              name: 'In text',
              when: 'Teaching a shortcut in a sentence, an empty state or a hint row.',
            },
            { el: <Bubble shortcut={['⌘', 'C']}>Copy link</Bubble>, name: 'In a tooltip', when: 'On ink, the chip turns translucent so it stays quiet.' },
            {
              el: (
                <span className="f-ui inline-flex w-[200px] items-center justify-between rounded-[6px] bg-surface-2 px-2 py-1.5 text-[13px] text-ink">
                  Duplicate <span className="text-[12px] text-ink-3">⌘D</span>
                </span>
              ),
              name: 'In a menu',
              when: 'Menus use plain ink-3 text, not chips: the row is already a surface.',
            },
          ]}
        />
      </Section>

      <Rules
        items={[
          ['Mac glyphs on Mac.', '⌘ ⌥ ⇧ ⌃ on macOS, Ctrl and Alt elsewhere. Read the platform, don’t print both.'],
          ['Modifiers first, in order.', '⌃ ⌥ ⇧ ⌘, then the key. The order macOS uses in its menus.'],
          ['One chip per key.', 'Not “⌘K” in one box. Separate chips read as keys you press together.'],
          ['Teach, don’t decorate.', 'Show a shortcut where people already do the thing by hand, not in a list nobody reads.'],
          ['Hide on touch.', 'No keyboard, no shortcuts. The chips disappear under a coarse pointer.'],
        ]}
      />
      <Tokens
        items={[
          ['Chip', '20 high, min 20 wide, 4px padding'],
          ['Radius', '4'],
          ['Type', 'Inter 500, 11px'],
          ['Colour', 'surface-2, ink-2, 0.5px ring and a 1px bottom shade'],
          ['On ink', 'white at 14%, text at 75%'],
          ['Gap', '3 between chips'],
        ]}
      />
    </>
  )
}

export function TooltipPage() {
  const [kind, setKind] = useState('label')
  return (
    <>
      <Spec picks={[{ label: 'Kind', options: ['label', 'shortcut'], value: kind, set: setKind }]}>
        {(ref) => (
          <Bubble ref={ref as Ref<HTMLSpanElement>} shortcut={kind === 'shortcut' ? ['⌘', 'E'] : undefined}>
            Edit prompt
          </Bubble>
        )}
      </Spec>

      <Section title="Try it" note="Hover one: it waits half a second. Move along the row: the next opens at once, because you’re already reading tooltips.">
        <div className="flex items-center gap-1 px-5 py-6">
          <Tooltip content="Search runs" shortcut={['/']}>
            <Button variant="ghost" icon={<Search size={16} />} aria-label="Search runs" />
          </Tooltip>
          <Tooltip content="Edit prompt" shortcut={['E']}>
            <Button variant="ghost" icon={<Pencil size={16} />} aria-label="Edit prompt" />
          </Tooltip>
          <Tooltip content="Copy run ID" shortcut={['⌘', 'C']}>
            <Button variant="ghost" icon={<Copy size={16} />} aria-label="Copy run ID" />
          </Tooltip>
          <Tooltip content="Delete run">
            <Button variant="ghost" icon={<Bin size={16} />} aria-label="Delete run" />
          </Tooltip>
          <Tooltip content="More" side="right">
            <Button variant="ghost" icon={<More size={16} />} aria-label="More" />
          </Tooltip>
        </div>
      </Section>

      <Section title="Kinds">
        <Uses
          items={[
            { el: <Bubble>Delete run</Bubble>, name: 'Label', when: 'Names an icon-only button. The most common tooltip.' },
            { el: <Bubble shortcut={['⌘', 'C']}>Copy run ID</Bubble>, name: 'With shortcut', when: 'Names the action and teaches its key at the same moment.' },
            { el: <Bubble>Only admins can deploy</Bubble>, name: 'Reason', when: 'Why a control is unavailable. One short sentence, no full stop.' },
          ]}
        />
      </Section>

      <Rules
        items={[
          ['Never the browser’s title.', 'The native title is slow, unstyled and missing on touch and keyboard. Use Tooltip.'],
          ['Half a second, then instant.', 'The first waits 500ms so it doesn’t fire on a passing cursor. Within 400ms of closing, the next opens at once.'],
          ['Keyboard too.', 'It opens on keyboard focus, not on a click, and Escape closes it.'],
          ['Only extra words.', 'A tooltip names or explains. Anything someone needs to finish the task goes on the page.'],
          ['Short, no full stop.', 'Two to five words. A sentence that needs a full stop wants a popover or the page.'],
          ['Not on touch.', 'There is no hover. On touch the icon-only button relies on its aria-label and a clear icon.'],
        ]}
      />
      <Tokens
        items={[
          ['Height', '24'],
          ['Padding', '8'],
          ['Radius', '6'],
          ['Type', 'Inter 500, 12/16, white'],
          ['Fill', '#18181b light, #2a2a2e dark with a 0.5px inner ring'],
          ['Offset', '6 from the trigger'],
          ['Timing', '500ms delay, 400ms warm window, 120ms in, 80ms out'],
        ]}
      />
    </>
  )
}

export function SpinnerPage() {
  const [size, setSize] = useState('16')
  const [fast, setFast] = useState(false)
  const [slow, setSlow] = useState(false)
  const run = (set: (v: boolean) => void, ms: number) => {
    set(true)
    setTimeout(() => set(false), ms)
  }
  return (
    <>
      <Spec picks={[{ label: 'Size', options: ['12', '14', '16', '20'], value: size, set: setSize }]}>
        {(ref) => (
          <span className="text-ink">
            <Spinner ref={ref as Ref<HTMLSpanElement>} size={Number(size) as 12 | 14 | 16 | 20} />
          </span>
        )}
      </Spec>

      <Section title="Wait before showing" note="Work that finishes in under 300ms never shows a spinner. Press both: the fast one stays calm.">
        <div className="grid gap-px bg-[var(--line)] sm:grid-cols-2">
          {[
            { name: 'Fast, 200ms', on: fast, go: () => run(setFast, 200) },
            { name: 'Slow, 2s', on: slow, go: () => run(setSlow, 2000) },
          ].map((d) => (
            <div key={d.name} className="flex items-center justify-between gap-4 bg-surface px-5 py-5">
              <span className="f-ui flex items-center gap-2 text-[13px] text-ink-2">
                <span className="inline-flex size-4 items-center justify-center text-ink-3">
                  <Delayed active={d.on}>
                    <Spinner size={14} />
                  </Delayed>
                </span>
                {d.name}
              </span>
              <Button size="sm" onClick={d.go} disabled={d.on}>
                Run
              </Button>
            </div>
          ))}
        </div>
      </Section>

      <Section title="Sizes">
        <StateGrid
          states={['12, inline text', '14, sm buttons and rows', '16, md buttons', '20, empty panels']}
          render={(s) => (
            <span className="text-ink-2">
              <Spinner size={Number(s.split(',')[0]) as 12 | 14 | 16 | 20} />
            </span>
          )}
        />
      </Section>

      <Rules
        items={[
          ['Wait 300ms.', 'Fast work should feel instant. A spinner that flashes for 100ms reads as a glitch.'],
          ['Spin where the wait is.', 'Inside the button that was pressed or the row that is loading, never a page-wide overlay for one thing.'],
          ['Say what, past five seconds.', 'Longer than five seconds, add words: “Indexing 1,204 files”. Past fifteen, show progress.'],
          ['It takes the text colour.', 'currentColor, so it sits in any button or row without a new token.'],
          ['Labelled for screen readers.', 'role="status" with a label that says what is loading.'],
        ]}
      />
      <Tokens
        items={[
          ['Sizes', '12 · 14 · 16 · 20'],
          ['Stroke', '1.5 up to 14, 1.75 above'],
          ['Track', 'currentColor at 20%'],
          ['Speed', '0.7s a turn, linear'],
          ['Delay', '300ms before showing'],
        ]}
      />
      <p className="mt-4">
        <Mono>Reduced motion: the arc stops turning and stays as a static mark.</Mono>
      </p>
    </>
  )
}
