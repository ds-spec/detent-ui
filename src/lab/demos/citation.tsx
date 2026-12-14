'use client'

import { siNotion } from 'simple-icons'
import { Citation } from '../components/citation/Citation'
import { AppMark } from '../components/tool-call/AppMark'
import { useBench } from '@/lab/demos/bench'

const NOTION = <AppMark path={siNotion.path} size={20} />

export function CitationDemo() {
  const b = useBench()
  return (
    <div className="flex size-full min-h-[400px] items-end justify-center p-4 pb-12">
      <div className="w-[420px] max-w-full rounded-[8px] bg-surface p-4 shadow-[0_0_0_0.5px_light-dark(rgb(0_0_0/0.07),rgb(255_255_255/0.09)),0_1px_2px_light-dark(rgb(0_0_0/0.05),transparent)]">
        <div className="mb-2 text-[12px]">
          <span className="font-medium text-ink">Lumen</span> <span className="text-ink-3">drafted a reply</span>
        </div>
        <p className="text-[13px] leading-[21px] tracking-[-0.006em] text-ink">
          <Citation
            n={1}
            source={{
              title: 'Shipping and delivery',
              where: 'Help center · Updated Nov 2',
              app: 'Notion',
              href: 'https://www.notion.so',
              icon: NOTION,
              lines: ['We pack orders within one business day.', 'Express orders usually arrive within 2 business days of shipping.', 'Standard orders take 3 to 5.'],
              hit: 1,
              line: 14,
              of: 41,
            }}
          >
            Express orders usually arrive within 2 business days of shipping.
          </Citation>{' '}
          <Citation
            n={2}
            source={{
              title: 'Refunds',
              where: 'Help center · Updated Oct 18',
              app: 'Notion',
              href: 'https://www.notion.so',
              icon: NOTION,
              lines: ['Refunds go back to the card you paid with.', 'Most banks show them within 5 to 10 business days.', 'We email you when it’s sent.'],
              hit: 1,
              line: 31,
              of: 38,
            }}
          >
            Refunds show up within 5 to 10 business days.
          </Citation>{' '}
          <Citation
            n={3}
            source={null}
            searched="41 help center articles"
            reason="Nothing says late orders get free express shipping."
            checkLabel="Ask Lumen to check"
            onCheck={b.on('onCheck')}
            onRemove={b.on('onRemove')}
          >
            Late orders always get free express shipping next time.
          </Citation>
        </p>
      </div>
    </div>
  )
}
