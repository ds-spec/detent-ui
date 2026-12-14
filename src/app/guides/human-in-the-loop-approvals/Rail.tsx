'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'

/* The left rail, after Rauno's essays: a back link, then the sections as quiet grey links. The one being read turns ink. */
export function Rail({ items }: { items: { id: string; name: string }[] }) {
  const [at, setAt] = useState<string | undefined>(undefined)
  useEffect(() => {
    const els = items.map((i) => document.getElementById(i.id)).filter((e): e is HTMLElement => e !== null)
    const pick = () => {
      let current: string | undefined
      for (const el of els) if (el.getBoundingClientRect().top < 180) current = el.id
      setAt(current)
    }
    pick()
    window.addEventListener('scroll', pick, { passive: true })
    return () => window.removeEventListener('scroll', pick)
  }, [items])
  return (
    <nav aria-label="On this page" className="sticky top-28">
      <Link href="/guides" className="ring-focus -ml-1 inline-flex items-center gap-1.5 rounded-[6px] px-1 py-0.5 text-[14px] text-ink-3 transition-colors duration-150 hover:text-ink">
        <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden>
          <path d="M4.5 2 1.5 5l3 3M1.5 5h6a3 3 0 0 1 3 3v2" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        Guides
      </Link>
      <ul className="mt-16 space-y-[6px]">
        {items.map((i) => (
          <li key={i.id}>
            <a href={`#${i.id}`} aria-current={at === i.id ? 'location' : undefined} className={`ring-focus -ml-1 block rounded-[6px] px-1 py-0.5 text-[14px] transition-colors duration-150 ${at === i.id ? 'text-ink' : 'text-ink-3 hover:text-ink-2'}`}>
              {i.name}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  )
}
