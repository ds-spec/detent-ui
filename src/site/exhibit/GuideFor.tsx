import Link from 'next/link'
import { GUIDES } from '@/catalog/guides'

/* The guide that answers the question someone asks before picking this piece, when there is one: one quiet line,
   the question in grey and the guide as the link. */
export function GuideFor({ id }: { id: string }) {
  const g = GUIDES.find((x) => x.pieces?.includes(id))
  if (!g) return null
  return (
    <p className="mt-12 text-callout text-ink-3 sm:mt-16">
      {g.ask}{' '}
      <Link href={g.path} className="ring-focus rounded-[4px] text-ink-2 underline decoration-[var(--line-strong)] underline-offset-[4px] transition-colors duration-150 hover:text-ink hover:decoration-ink">
        {g.title}
      </Link>
    </p>
  )
}
