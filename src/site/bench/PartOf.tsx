'use client'

import Link from 'next/link'
import { ArrowRight } from '@/lab/icons'
import { useSideNew } from '../shell/side'

export type PartOfTopic = { path: string; title: string; line: string }

/* The topic pages a piece belongs to, under its example: the way from one component to the job it's part of.
   Answer engines follow links, not sitemaps, so these are how a topic page gets found from the pieces on it. */
export function PartOf({ topics }: { topics: PartOfTopic[] }) {
  const side = useSideNew()
  if (!topics.length) return null
  return (
    <section aria-labelledby="part-of" className={side ? 'mt-12' : 'mt-6'}>
      <h2 id="part-of" className="text-[18px] font-medium tracking-[-0.015em] text-ink">
        Part of
      </h2>
      <p className="mt-1 text-[14px] text-ink-3">Pages that use this piece, by what you’re building.</p>
      <ul className="mt-4 overflow-hidden rounded-[12px] shadow-[0_0_0_1px_var(--line)]">
        {topics.map((t) => (
          <li key={t.path} className="shadow-[inset_0_-1px_0_var(--line)] last:shadow-none">
            <Link href={t.path} className="ring-focus group flex items-center gap-4 px-4 py-3 transition-colors duration-150 hover:bg-[var(--shell-hover)]">
              <span className="min-w-0 flex-1">
                <span className="block text-[14px] font-medium tracking-[-0.009em] text-ink">{t.title}</span>
                <span className="mt-0.5 block truncate text-[13px] text-ink-3">{t.line}</span>
              </span>
              <ArrowRight size={13} className="shrink-0 text-ink-3 transition-transform duration-200 group-hover:translate-x-0.5" />
            </Link>
          </li>
        ))}
      </ul>
    </section>
  )
}
