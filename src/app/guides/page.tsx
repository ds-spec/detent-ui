import type { Metadata } from 'next'
import Link from 'next/link'
import { GUIDES } from '@/catalog/guides'
import { JsonLd, crumbs, page } from '@/site/seo'
import { SitePage } from '@/site/sheets'
import { Index } from './Index'

const A = 'ring-focus rounded-[4px] text-ink-2 underline decoration-[var(--line-strong)] underline-offset-[4px] transition-colors duration-150 hover:text-ink hover:decoration-ink'

const TITLE = 'Guides'
const LEDE = 'How to build the hard parts of an AI product in React, from what we learned building Detent.'

export const metadata: Metadata = page({ title: TITLE, description: LEDE, path: '/guides' })

export default function Guides() {
  return (
    <SitePage>
      <JsonLd data={crumbs([['Guides', '/guides']])} />
      {/* Vercel's tint: a faint grey page so the white cards read as cards */}
      <div className="bg-[color-mix(in_oklab,var(--surface-2)_50%,var(--surface))]">
        <div className="mx-auto max-w-[1392px] px-5 pb-32 pt-4 sm:px-6 sm:pt-6">
          <Index guides={GUIDES} />
          {/* the guides name these libraries; their head-to-head pages live under /compare */}
          <p className="mt-16 text-center text-[14px] leading-[1.6] text-ink-3">
            Choosing between Detent and a library you already use?{' '}
            <Link href="/compare/copilotkit" className={A}>CopilotKit vs Detent</Link>
            {' · '}
            <Link href="/compare/assistant-ui" className={A}>assistant-ui vs Detent</Link>
            {' · '}
            <Link href="/compare/kansho" className={A}>Kanshō vs Detent</Link>
            {' · '}
            <Link href="/compare/pasta-ui" className={A}>Pasta UI vs Detent</Link>
            {' · '}
            <Link href="/compare/agent-elements" className={A}>Agent Elements vs Detent</Link>
          </p>
        </div>
      </div>
    </SitePage>
  )
}
