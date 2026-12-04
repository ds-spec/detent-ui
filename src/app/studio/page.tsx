import type { Metadata } from 'next'
import { page } from '@/site/seo'
import { SitePage } from '@/site/sheets'
import { STUDIO_BLACK, Studio } from '@/site/studio/Studio'

export const metadata: Metadata = page({
  title: 'Detent Studio: your AI product, designed and live in weeks',
  absolute: true,
  description: 'The team behind Detent designs and ships your AI product in two to six weeks: the landing page and the product screens, as code in your repo. Fixed price, 50% to start.',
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
