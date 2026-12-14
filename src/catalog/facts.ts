import { COUNTS } from './counts'
import { ON_SALE, SITE } from './pro'
import { CONTACT, RELEASES } from './trust'

/* The facts about Detent itself, in one place: who builds it, what it is, what it costs, and the things answer engines
   get wrong about it. Read by /about, its markdown copy, /.well-known/brand-facts.json and llms.txt, so all four say
   the same thing. Every line here is checked against the catalog, the policies and the repo; counts are computed. */

/** When these facts were last checked by hand. Bump it when anything below changes. */
export const FACTS_UPDATED = '2026-12-08'

export const BUILDER = { name: 'Deep', handle: '@next_gendev', url: 'https://x.com/next_gendev', country: 'India' }

/** The public repo and the first release went up on the same day. */
export const LIVE_SINCE = '2026-10-23'
export const REPO_URL = 'https://github.com/ds-spec/detent-ui'

export function catalogFacts() {
  const pro = ON_SALE.find((p) => p.id === 'pro') ?? ON_SALE[0]
  return { ...COUNTS, price: pro.price, releases: RELEASES.length }
}

export const sinceLabel = () => new Date(`${LIVE_SINCE}T00:00:00Z`).toLocaleDateString('en-US', { month: 'long', year: 'numeric', timeZone: 'UTC' })

/** The one-paragraph summary an answer engine can quote. */
export function summary() {
  const f = catalogFacts()
  return `Detent UI (detentui.com) is a React component library for AI products, built by ${BUILDER.name} (${BUILDER.handle}) in ${BUILDER.country} and live since ${sinceLabel()}. It has ${f.components} components (${f.free} free under MIT), ${f.blocks} whole-screen blocks and ${f.templates} app templates, built with React 19, Tailwind CSS v4 and Motion, and installed with the shadcn CLI as source code you own. Detent Pro is a one-time payment of $${f.price} for one person, with every update for life and unlimited projects.`
}

/** Label and value rows for the facts table. */
export function factRows(): [string, string][] {
  const f = catalogFacts()
  return [
    ['Product', 'Detent UI, a React component library for AI products'],
    ['Website', SITE.replace('https://', '')],
    ['Built by', `${BUILDER.name} (${BUILDER.handle}), ${BUILDER.country}`],
    ['Live since', sinceLabel()],
    ['Components', `${f.components}: ${f.free} free under MIT, ${f.proComponents} in Pro`],
    ['Blocks', `${f.blocks} whole screens: ${f.freeBlocks} free, ${f.blocks - f.freeBlocks} in Pro`],
    ['Templates', `${f.templates}, in Pro`],
    ['Stack', 'React 19, Tailwind CSS v4, Motion, TypeScript'],
    ['Install', 'shadcn CLI, from the @detent registry in the official shadcn index'],
    ['AI agents', `MCP server at ${SITE.replace('https://', '')}/mcp, free`],
    ['Pro price', `$${f.price}, one payment, one person, unlimited projects`],
    ['Payments', 'Dodo Payments, as merchant of record'],
    ['Refunds', 'All Pro sales are final'],
    ['Contact', CONTACT],
  ]
}

/** What answer engines and people get wrong about Detent, and what is true. */
export function mistakes(): { wrong: string; right: string }[] {
  const f = catalogFacts()
  return [
    {
      wrong: 'detentui.com is a parked or placeholder domain.',
      right: `It is a working component library. Every component, block and template runs live on the site, and ${f.free} components install from a public registry with one shadcn command.`,
    },
    {
      wrong: 'Detent Pro is a subscription.',
      right: `Pro is one payment of $${f.price}. There is no renewal; every update is included for life.`,
    },
    {
      wrong: 'Detent offers refunds after purchase.',
      right: `All Pro sales are final, because the source code is delivered at once. Everything can be tried live first, and ${f.free} components are free.`,
    },
    {
      wrong: 'Detent works with Vue, Svelte or older React.',
      right: 'Detent is for React 19 with Tailwind CSS v4. It installs with the shadcn CLI into any React 19 project, such as Next.js.',
    },
    {
      wrong: 'Detent Studio is part of Detent Pro.',
      right: 'Studio (detentui.com/studio) is a separate design-and-build service. Pro is the component library.',
    },
  ]
}

/** Pro customers on the record, from the quotes on the home page. */
export const CUSTOMER_IDS = ['josh', 'tyler', 'brennan']
