import type { Metadata } from 'next'
import { ENTRIES } from '@/catalog/meta'
import { ON_SALE, PRO_COMPONENTS, SITE } from '@/catalog/pro'
import { BLOCKS } from '@/catalog/blocks'
import { TEMPLATE_COUNT } from '@/catalog/templates'

export const NAME = 'Detent'
/** What titles and share cards say: "Detent" alone collides with other products in search. */
export const BRAND = 'Detent UI'
export const TAGLINE = 'Make your product feel expensive.'
export const FREE_COUNT = ENTRIES.length - PRO_COMPONENTS.length

export const DESCRIPTION = `Well-made React components for your product. Installed with shadcn, styled by your theme, yours to change. ${FREE_COUNT} of ${ENTRIES.length} are free.`

export const url = (path = '/') => `${SITE}${path === '/' ? '' : path}`

export const short = (s: string, n = 158) => (s.length <= n ? s : `${s.slice(0, s.lastIndexOf(' ', n - 1)).replace(/[,;:]$/, '')}…`)

export function page({ title, description, path, absolute = false, noindex = false, image }: { title: string; description: string; path: string; absolute?: boolean; noindex?: boolean; image?: string }): Metadata {
  const full = absolute ? title : `${title} · ${BRAND}`
  const images = image ? { images: [{ url: image, width: 1200, height: 630, alt: full }] } : {}
  const mdUrl = path === '/' ? `${SITE}/index.md` : `${SITE}${path}.md`
  return {
    title: { absolute: full },
    description,
    alternates: {
      canonical: path,
      types: {
        'text/markdown': mdUrl,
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

const org = { '@type': 'Organization', '@id': `${url()}/#organization`, name: NAME, alternateName: BRAND, url: url(), logo: url('/icon.svg'), sameAs: ['https://x.com/next_gendev', 'https://github.com/ds-spec/detent-ui'] }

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
      description: `${PRO_COMPONENTS.length} advanced React components, ${BLOCKS.length} whole screens and ${TEMPLATE_COUNT}, installed as source you own.`,
      brand: { '@type': 'Brand', name: NAME },
      url: url('/pro'),
      image: url('/pro/opengraph-image'),
      offers: ON_SALE.map((p) => ({ '@type': 'Offer', name: p.name, price: p.price, priceCurrency: 'USD', availability: 'https://schema.org/InStock', url: url('/pro#pricing') })),
    },
    { '@type': 'FAQPage', mainEntity: faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) },
  ],
})

export const list = (name: string, items: { name: string; path: string }[]) => ({
  '@context': 'https://schema.org',
  '@type': 'ItemList',
  name,
  numberOfItems: items.length,
  itemListElement: items.map((it, i) => ({ '@type': 'ListItem', position: i + 1, name: it.name, url: url(it.path) })),
})

/** One installable piece as code: what search engines and answer engines read to know this page is a component you can install, its licence and language. */
export const sourceCode = ({ name, description, path, free, install }: { name: string; description: string; path: string; free: boolean; install: string }) => ({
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
  isPartOf: { '@type': 'SoftwareApplication', name: BRAND, url: url('/') },
  publisher: { '@type': 'Organization', name: BRAND, url: url('/') },
})

export const crumbs = (trail: [string, string][]) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [[NAME, '/'] as [string, string], ...trail].map(([name, path], i) => ({ '@type': 'ListItem', position: i + 1, name, item: url(path) })),
})
