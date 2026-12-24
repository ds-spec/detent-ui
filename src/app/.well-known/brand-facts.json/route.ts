import { SITE } from '@/catalog/pro'
import { BUILDER, COUNTS_AS_OF, LIVE_SINCE, REPO_URL, catalogFacts, factsModified, mistakes, summary } from '@/catalog/facts'
import { CONTACT } from '@/catalog/trust'

/* The About page as JSON, for tools and answer engines that read structured facts. Same source as /about. */
export function GET() {
  const f = catalogFacts()
  const body = {
    name: 'Detent UI',
    alternateName: 'Detent',
    description: summary(),
    category: 'React UI component library',
    website: SITE,
    founder: { name: BUILDER.name, x: BUILDER.url },
    country: BUILDER.country,
    liveSince: LIVE_SINCE,
    countsAsOf: COUNTS_AS_OF,
    products: {
      components: { count: f.components, free: f.free, pro: f.proComponents, url: `${SITE}/components` },
      blocks: { count: f.blocks, free: f.freeBlocks, pro: f.blocks - f.freeBlocks, url: `${SITE}/blocks` },
      templates: { count: f.templates, plan: 'Pro', url: `${SITE}/templates` },
    },
    techStack: ['React 19', 'Tailwind CSS v4', 'Motion', 'TypeScript'],
    install: 'shadcn CLI, @detent registry',
    mcp: `${SITE}/mcp`,
    pricing: {
      currency: 'USD',
      free: { price: 0, includes: `${f.free} components and ${f.freeBlocks} blocks under MIT` },
      pro: { price: f.price, priceSince: '2026-12-07', billing: 'One-time payment, no subscription', seats: 1, includes: 'Every Pro component, block and template, every update for life, unlimited projects' },
      url: `${SITE}/pro`,
    },
    payments: 'Dodo Payments (merchant of record)',
    refunds: 'All Pro sales are final',
    support: { email: CONTACT },
    social: { x: BUILDER.url, github: REPO_URL },
    policies: { licence: `${SITE}/licence`, terms: `${SITE}/terms`, privacy: `${SITE}/privacy`, refunds: `${SITE}/refunds` },
    commonMistakes: mistakes().map((m) => `Wrong: ${m.wrong} Right: ${m.right}`),
    lastUpdated: factsModified(),
    sourceOfTruth: `${SITE}/about`,
  }
  return new Response(JSON.stringify(body, null, 2), {
    headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'public, max-age=3600' },
  })
}
