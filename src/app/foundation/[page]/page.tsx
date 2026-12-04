import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { PAGES } from '@/site/foundation/data'
import { Body } from '@/site/foundation/Body'
import { PageHead } from '@/site/foundation/Specimens'

export const instant = false

export function generateStaticParams() {
  return PAGES.map((p) => ({ page: p.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ page: string }> }): Promise<Metadata> {
  const { page } = await params
  return { title: PAGES.find((p) => p.slug === page)?.title }
}

export default async function FoundationPage({ params }: { params: Promise<{ page: string }> }) {
  const { page } = await params
  const i = PAGES.findIndex((p) => p.slug === page)
  if (i < 0) notFound()
  const p = PAGES[i]
  const prev = PAGES[i - 1]
  const next = PAGES[i + 1]
  return (
    <>
      <PageHead title={p.title} line={p.line} />
      <Body slug={p.slug} />
      <nav className="mt-16 flex justify-between gap-4 text-[13px]">
        {prev ? (
          <Link href={`/foundation/${prev.slug}`} className="text-ink-3 transition-colors duration-150 hover:text-ink">
            Previous <span className="block text-[14px] text-ink">{prev.title}</span>
          </Link>
        ) : (
          <span />
        )}
        {next && (
          <Link href={`/foundation/${next.slug}`} className="text-right text-ink-3 transition-colors duration-150 hover:text-ink">
            Next <span className="block text-[14px] text-ink">{next.title}</span>
          </Link>
        )}
      </nav>
    </>
  )
}
