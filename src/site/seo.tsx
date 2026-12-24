import type { Metadata } from 'next'
import { COUNTS, roughly } from '@/catalog/counts'
import { ON_SALE, PRO_COMPONENTS, SITE } from '@/catalog/pro'
import { TEMPLATE_COUNT } from '@/catalog/templates'

export const NAME = 'Detent'
/** What titles and share cards say: "Detent" alone collides with other products in search. */
export const BRAND = 'Detent UI'
export const TAGLINE = 'Make your product feel expensive.'
export const FREE_COUNT = COUNTS.free

/** Says what Detent is in the first clause, for search snippets and answer engines that quote one sentence. Kept under 160 characters. */
export const DESCRIPTION = `React components and whole screens for AI products: agent runs, approvals, prompts and charts. Installed with shadcn as source you own.`

export const url = (path = '/') => `${SITE}${path === '/' ? '' : path}`

export const short = (s: string, n = 158) => (s.length <= n ? s : `${s.slice(0, s.lastIndexOf(' ', n - 1)).replace(/[,;:]$/, '')}…`)

/* The pages with a markdown copy (src/lib/md/registry.ts STATIC_ROUTES, plus every piece and template). Kept here rather than
   imported, since the registry imports this file. A page outside it doesn't advertise a .md link that would 404. */
const MD_PATHS = new Set(['/', '/pro', '/premium-shadcn-components', '/components', '/blocks', '/templates', '/docs', '/system', '/changelog', '/about', '/licence', '/terms', '/refunds', '/privacy', '/ai-agent-ui', '/react-chart-components', '/ai-chat-ui-components', '/llm-observability-ui', '/ai-coding-agent-ui', '/ai-customer-support-ui', '/shadcn-landing-page-blocks', '/shadcn-dashboard-blocks', '/guides', '/guides/react-diff-viewer', '/guides/shadcn-registry-statistics', '/guides/ai-agent-ui-kits', '/guides/shadcnblocks-alternatives', '/guides/copilotkit-alternatives', '/guides/ai-elements-alternatives', '/guides/ai-elements-deprecated', '/guides/human-in-the-loop-approvals', '/guides/ai-agent-ui', '/guides/ai-agent-approval-ui', '/guides/ai-tool-call-ui', '/guides/ai-sdk-7-migration', '/agencies', '/studio', '/tools/spring-animation-generator'])
export const hasMarkdown = (path: string) => MD_PATHS.has(path) || /^\/(components|blocks|templates)\/[^/]+$/.test(path)

export function page({ title, description, path, absolute = false, noindex = false, image }: { title: string; description: string; path: string; absolute?: boolean; noindex?: boolean; image?: string }): Metadata {
  const full = absolute ? title : `${title} · ${BRAND}`
  const images = image ? { images: [{ url: image, width: 1200, height: 630, alt: full }] } : {}
  const mdUrl = path === '/' ? `${SITE}/index.md` : `${SITE}${path}.md`
  const md: Record<string, string> = hasMarkdown(path) ? { 'text/markdown': mdUrl } : {}
  return {
    title: { absolute: full },
    description,
    alternates: {
      canonical: path,
      types: {
        ...md,
        'application/rss+xml': `${SITE}/guides/rss.xml`,
      },
    },
    other: {
      'ai-summary': description,
    },
    openGraph: { title: full, description, url: path, siteName: BRAND, type: 'website', locale: 'en_US', ...images },
    twitter: { card: 'summary_large_image', site: '@next_gendev', creator: '@next_gendev', title: full, description, ...images },
    ...(noindex ? { robots: { index: false, follow: true } } : {}),
  }
}

export function JsonLd({ data }: { data: object }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }} />
}

const org = { '@type': 'Organization', '@id': `${url()}/#organization`, name: NAME, alternateName: BRAND, url: url(), logo: url('/icon.svg'), foundingDate: '2026-10', founder: { '@type': 'Person', name: 'Deep', url: 'https://x.com/next_gendev' }, sameAs: ['https://x.com/next_gendev', 'https://github.com/ds-spec/detent-ui'] }

export const siteGraph = () => ({
  '@context': 'https://schema.org',
  '@graph': [
    org,
    { '@type': 'WebSite', '@id': `${url()}/#website`, name: NAME, alternateName: BRAND, url: url(), description: DESCRIPTION, publisher: { '@id': `${url()}/#organization` }, inLanguage: 'en' },
    {
      '@type': 'SoftwareApplication',
      name: NAME,
      url: url(),
      description: DESCRIPTION,
      applicationCategory: 'DeveloperApplication',
      applicationSubCategory: 'React component library',
      operatingSystem: 'Web',
      publisher: { '@id': `${url()}/#organization` },
      offers: [{ '@type': 'Offer', name: 'Free components', price: 0, priceCurrency: 'USD' }, ...ON_SALE.map((p) => ({ '@type': 'Offer', name: p.name, price: p.price, priceCurrency: 'USD', url: url('/pro#pricing') }))],
    },
  ],
})

export const proGraph = (faq: [string, string][]) => ({
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Product',
      name: `${NAME} Pro`,
      description: `${roughly(PRO_COMPONENTS.length)} advanced React components, ${roughly(COUNTS.proBlocks)} whole screens and ${TEMPLATE_COUNT}, installed as source you own.`,
      brand: { '@type': 'Brand', name: NAME },
      url: url('/pro'),
      image: url('/pro/opengraph-image'),
      offers: ON_SALE.map((p) => ({ '@type': 'Offer', name: p.name, price: p.price, priceCurrency: 'USD', availability: 'https://schema.org/InStock', url: url('/pro#pricing') })),
    },
    { '@type': 'FAQPage', mainEntity: faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) },
  ],
})

/** A page's questions and answers, as Google and answer engines read them. Answers are plain text. */
export const faqGraph = (faq: { q: string; a: string }[]) => ({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faq.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
})

export const list = (name: string, items: { name: string; path: string }[]) => ({
  '@context': 'https://schema.org',
  '@type': 'ItemList',
  name,
  numberOfItems: items.length,
  itemListElement: items.map((it, i) => ({ '@type': 'ListItem', position: i + 1, name: it.name, url: url(it.path) })),
})

/** One installable piece as code: what search engines and answer engines read to know this page is a component you can install, its licence and language. */
export const sourceCode = ({ name, description, path, free, install, topics = [] }: { name: string; description: string; path: string; free: boolean; install: string; topics?: { path: string; title: string }[] }) => ({
  '@context': 'https://schema.org',
  '@type': 'SoftwareSourceCode',
  name,
  description,
  url: url(path),
  programmingLanguage: ['TypeScript', 'React'],
  runtimePlatform: 'React 19, Tailwind CSS v4, shadcn/ui',
  isAccessibleForFree: free,
  ...(free ? { license: 'https://opensource.org/licenses/MIT', codeRepository: 'https://github.com/ds-spec/detent-ui' } : {}),
  text: install,
  // The library, and every topic page the piece is listed on.
  isPartOf: [{ '@type': 'SoftwareApplication', name: BRAND, url: url('/') }, ...topics.map((t) => ({ '@type': 'CollectionPage', name: t.title, url: url(t.path) }))],
  publisher: org,
})

export const crumbs = (trail: [string, string][]) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [[NAME, '/'] as [string, string], ...trail].map(([name, path], i) => ({ '@type': 'ListItem', position: i + 1, name, item: url(path) })),
})
