import type { Metadata } from 'next'
import { GUIDES } from '@/catalog/guides'
import { JsonLd, crumbs, page } from '@/site/seo'
import { SitePage } from '@/site/sheets'
import { Index } from './Index'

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
        </div>
      </div>
    </SitePage>
  )
}
