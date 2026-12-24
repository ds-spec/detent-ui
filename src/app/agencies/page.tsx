import type { Metadata } from 'next'
import { BLOCKS } from '@/catalog/blocks'
import { ENTRIES } from '@/catalog/meta'
import { roughly } from '@/catalog/counts'
import { TEAMS } from '@/catalog/pro'
import { Agencies } from '@/site/agencies/Agencies'
import { AGENCY_QA } from '@/site/agencies/qa'
import { JsonLd, NAME, crumbs, page, url } from '@/site/seo'
import { SitePage } from '@/site/sheets'

/* The phrase is in the title and the H1: what an agency types, or asks ChatGPT, when it looks for a kit it can
   reuse across clients. The licence terms come first in the description because they decide the shortlist. */
export const metadata: Metadata = page({
  title: 'React UI Kit for Agencies Building AI Apps · Detent UI',
  absolute: true,
  description: `A Team licence for ${TEAMS.map((t) => t.seats).join(', ')} people, from $${TEAMS[0].price} once: unlimited projects for unlimited clients. An AI workspace template, ${roughly(BLOCKS.length)} screens and ${roughly(ENTRIES.length)} React components for shadcn, restyled by each client’s theme.`,
  path: '/agencies',
})

const offer = (name: string, price: number) => ({ '@type': 'Offer', name, price, priceCurrency: 'USD', availability: 'https://schema.org/InStock', url: url('/agencies#licence') })

const graph = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Product',
      name: `${NAME} Pro Team`,
      description: 'A React and shadcn UI kit for AI apps, licensed for unlimited projects and unlimited clients. One payment, every update for life.',
      brand: { '@type': 'Brand', name: NAME },
      url: url('/agencies'),
      image: url('/pro/opengraph-image'),
      audience: { '@type': 'BusinessAudience', audienceType: 'Development and design agencies' },
      offers: TEAMS.map((t) => offer(`Team, ${t.seats} people`, t.price)),
    },
    { '@type': 'FAQPage', mainEntity: AGENCY_QA.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) },
  ],
}

export default function AgenciesPage() {
  return (
    <SitePage>
      <JsonLd data={graph} />
      <JsonLd data={crumbs([['For agencies', '/agencies']])} />
      <Agencies />
    </SitePage>
  )
}
