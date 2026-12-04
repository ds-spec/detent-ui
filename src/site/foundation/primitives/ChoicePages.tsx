'use client'

import { useState } from 'react'
import type { Ref } from 'react'
import { Chart, Layers, Table } from '@/lab/icons'
import { Segmented, Tabs } from '@/ui/Choice'
import type { Option } from '@/ui/Choice'
import { Rules, Section, StateGrid, Tokens, Uses } from './Doc'
import { Spec } from './Spec'

const RANGE: Option<string>[] = [
  { value: 'day', label: 'Day' },
  { value: 'week', label: 'Week' },
  { value: 'month', label: 'Month' },
  { value: 'year', label: 'Year' },
]

const VIEW: Option<string>[] = [
  { value: 'list', label: 'List', icon: <Table size={14} strokeWidth={2} /> },
  { value: 'board', label: 'Board', icon: <Layers size={14} strokeWidth={2} /> },
  { value: 'chart', label: 'Chart', icon: <Chart size={14} strokeWidth={2} /> },
]

/** A Segmented that keeps its own value, for specimens. */
function Live({ options, start, size, full, label }: { options: Option<string>[]; start: string; size?: 'sm' | 'md'; full?: boolean; label: string }) {
  const [v, setV] = useState(start)
  return <Segmented options={options} value={v} onChange={setV} size={size} full={full} label={label} />
}

export function SegmentedPage() {
  const [size, setSize] = useState<'sm' | 'md'>('md')
  const [count, setCount] = useState('3')
  const [v, setV] = useState('week')
  const opts = RANGE.slice(0, Number(count))
  return (
    <>
      <Spec
        picks={[
          { label: 'Items', options: ['2', '3', '4'], value: count, set: setCount },
          { label: 'Size', options: ['sm', 'md'], value: size, set: (s) => setSize(s as 'sm' | 'md') },
        ]}
      >
        {(ref) => <Segmented ref={ref as Ref<HTMLDivElement>} options={opts} value={opts.some((o) => o.value === v) ? v : opts[0].value} onChange={setV} size={size} label="Range" />}
      </Spec>

      <Section title="Kinds" note="The thumb slides to the choice on a snappy spring. It never fades or jumps, so the eye follows it.">
        <Uses
          items={[
            { el: <Live options={RANGE.slice(0, 3)} start="week" label="Range" />, name: 'Text', when: 'A range, a mode, a unit. Short words of similar length.' },
            { el: <Live options={VIEW} start="list" label="View" />, name: 'Icon and text', when: 'Views of the same data, where the icon is recognised at a glance.' },
            { el: <Live options={RANGE.slice(0, 3)} start="day" size="sm" label="Range, small" />, name: 'Small', when: 'Inside toolbars and panel headers, beside sm buttons.' },
            {
              el: (
                <div className="w-[200px]">
                  <Live options={RANGE.slice(0, 2)} start="day" full label="Billing" />
                </div>
              ),
              name: 'Full width',
              when: 'Narrow panels and sheets, where it spans the column.',
            },
          ]}
        />
      </Section>

      <Section title="States" note="Arrow keys move the choice and the focus together. Only the chosen item is in the tab order.">
        <StateGrid
          states={['First chosen', 'Middle chosen', 'Last chosen', 'One unavailable']}
          render={(s) => {
            const pick = s === 'First chosen' ? 'day' : s === 'Last chosen' ? 'month' : 'week'
            const options = s === 'One unavailable' ? RANGE.slice(0, 3).map((o) => (o.value === 'month' ? { ...o, disabled: true } : o)) : RANGE.slice(0, 3)
            return <Segmented options={options} value={pick} onChange={() => {}} size="sm" label={s} />
          }}
        />
      </Section>

      <Rules
        items={[
          ['Two to five choices.', 'More than five, or labels that don’t fit, is a Select.'],
          ['It changes this view, now.', 'No Apply button. If the choice is saved for later, it’s a setting, and settings use a Select or radio list.'],
          ['Not for navigation.', 'Moving between pages or sections of a page is Tabs.'],
          ['Similar words, similar widths.', 'Day · Week · Month reads as a set. A long label beside short ones breaks the rhythm.'],
          ['All text or all icons.', 'Mix them only as icon plus text on every item. Icon-only items need aria-labels.'],
          ['Always one chosen.', 'A segmented control is never empty. If “none” is a real answer, it’s an option.'],
        ]}
      />
      <Tokens
        items={[
          ['Height', '28 · 32 for the track, 24 · 28 for items'],
          ['Inset', '2px track padding'],
          ['Radius', '6 track, 4 thumb (concentric)'],
          ['Type', 'Inter 500, 12/16 · 13/18'],
          ['Colour', 'ink-3 rest, ink-2 hover, ink chosen'],
          ['Thumb', 'surface, 0.5px ring, 1px shadow'],
          ['Motion', 'spring.snappy (stiffness 560, damping 42)'],
        ]}
      />
    </>
  )
}

const TABS: Option<string>[] = [
  { value: 'overview', label: 'Overview' },
  { value: 'runs', label: 'Runs', count: 128 },
  { value: 'evals', label: 'Evals', count: 6 },
  { value: 'settings', label: 'Settings' },
]

const PANELS: Record<string, string> = {
  overview: 'Spend is flat this week. Two evals regressed after Tuesday’s prompt change.',
  runs: '128 runs in the last 7 days. 4 failed, all on the retrieval step.',
  evals: '6 eval suites. Faithfulness dropped from 0.91 to 0.86.',
  settings: 'Model, budget and who gets alerted.',
}

export function TabsPage() {
  const [counts, setCounts] = useState('with counts')
  const [v, setV] = useState('runs')
  const [demo, setDemo] = useState('overview')
  const opts = counts === 'with counts' ? TABS : TABS.map(({ count: _, ...o }) => o)
  return (
    <>
      <Spec picks={[{ label: 'Counts', options: ['with counts', 'plain'], value: counts, set: setCounts }]}>
        {(ref) => <Tabs ref={ref as Ref<HTMLDivElement>} options={opts} value={v} onChange={setV} label="Agent" />}
      </Spec>

      <Section title="In a page" note="The bar slides under the chosen tab. The panel below swaps without a transition: the content is the change.">
        <div className="px-5 pt-3">
          <Tabs options={TABS} value={demo} onChange={setDemo} label="Agent sections" />
        </div>
        <p role="tabpanel" className="f-ui px-5 py-6 text-[13px] leading-[20px] text-ink-2">
          {PANELS[demo]}
        </p>
      </Section>

      <Section title="States">
        <StateGrid
          cols={3}
          states={['Chosen', 'Rest', 'With a count']}
          render={(s) => (
            <Tabs
              options={s === 'With a count' ? [{ value: 'runs', label: 'Runs', count: 128 }] : [{ value: 'a', label: s === 'Chosen' ? 'Overview' : 'Settings' }]}
              value={s === 'Rest' ? 'none' : s === 'Chosen' ? 'a' : 'runs'}
              onChange={() => {}}
              label={s}
            />
          )}
        />
      </Section>

      <Rules
        items={[
          ['Tabs move between views.', 'Sections of one thing: an agent’s Overview, Runs and Settings. Changing how the same data looks is Segmented.'],
          ['The URL knows the tab.', 'Each tab is linkable and survives a reload. Back goes to the previous tab.'],
          ['Six at most.', 'More than six means the page is doing too much, or it needs a sidebar.'],
          ['Counts are quiet.', 'A count sits after the label in ink-3. Never a coloured badge unless it needs someone.'],
          ['Labels, not actions.', 'Tabs are nouns. “Create” and “Export” are buttons.'],
          ['One line, left-aligned.', 'Tabs sit on the page’s text edge with a hairline under the whole row.'],
        ]}
      />
      <Tokens
        items={[
          ['Height', '36'],
          ['Gap', '20 between tabs'],
          ['Type', 'Inter 500, 13/18, −0.009em'],
          ['Colour', 'ink-3 rest, ink-2 hover, ink chosen, count ink-3 at 400'],
          ['Bar', '2px ink, radius 2 on top, slides on spring.snappy'],
          ['Rule', '1px var(--line) under the row'],
        ]}
      />
    </>
  )
}
