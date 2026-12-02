import type { Metadata } from 'next'
import { page } from '@/site/seo'
import { SitePage } from '@/site/sheets'
import { STUDIO_BLACK, Studio } from '@/site/studio/Studio'

export const metadata: Metadata = page({
  title: 'Detent Studio: we design and build AI products that look funded',
  absolute: true,
  description: 'The team behind Detent designs and builds AI products for you, in your brand and with your data. A fixed price agreed first, 50% to start, the rest as screens ship.',
  path: '/studio',
})

/** Work with us: Detent Studio, the people behind the library, for hire. */
export default function StudioPage() {
  return (
    <div className="studio-page">
      <style>{STUDIO_BLACK}</style>
      <SitePage>
        <Studio />
      </SitePage>
    </div>
  )
}
