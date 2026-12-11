import type { Metadata } from 'next'
import { BLOCKS } from '@/catalog/blocks'
import { ENTRIES } from '@/catalog/meta'
import { PLANS } from '@/catalog/pro'
import { Agencies } from '@/site/agencies/Agencies'
import { page } from '@/site/seo'
import { SitePage } from '@/site/sheets'

export const metadata: Metadata = page({
  title: 'Detent for agencies: start every client’s AI product from finished screens · Detent UI',
  absolute: true,
  description: `An AI workspace template, ${BLOCKS.length} screens and ${ENTRIES.length} React components for shadcn, restyled by each client's theme. Unlimited projects, $${PLANS[0].price} once.`,
  path: '/agencies',
})

export default function AgenciesPage() {
  return (
    <SitePage>
      <Agencies />
    </SitePage>
  )
}
