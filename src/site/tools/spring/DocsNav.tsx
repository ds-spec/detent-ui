'use client'

import { useEffect, useState } from 'react'
import { motion, useReducedMotion } from 'motion/react'
import { spring } from '@/lab/lib/motion'

/* "On this page" for the guide under the generator. The section being read is marked, and the marker moves on
   Detent's snappy spring, so the page's own navigation uses the thing it explains. */
export function DocsNav({ items }: { items: { id: string; title: string }[] }) {
  const [active, setActive] = useState(items[0]?.id)
  const reduce = useReducedMotion()

  useEffect(() => {
    // The last section whose top has passed just under the header is the one being read.
    const pick = () => {
      let current = items[0]?.id
      for (const i of items) {
        const el = document.getElementById(i.id)
        if (el && el.getBoundingClientRect().top <= 160) current = i.id
      }
      // At the very bottom, the last section wins even if it's short.
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) current = items[items.length - 1]?.id
      setActive(current)
    }
    // Five measurements per scroll event is cheap, and it stays right even where frames are throttled.
    pick()
    window.addEventListener('scroll', pick, { passive: true })
    window.addEventListener('resize', pick)
    return () => {
      window.removeEventListener('scroll', pick)
      window.removeEventListener('resize', pick)
    }
  }, [items])

  return (
    <nav aria-label="On this page" className="sticky top-28">
      <p className="f-type-12 text-ink-3">On this page</p>
      <ol className="mt-3 border-l border-line">
        {items.map((i, n) => {
          const on = i.id === active
          return (
            <li key={i.id} className="relative">
              {on && <motion.span layoutId="docs-marker" className="absolute -left-px top-1 bottom-1 w-px bg-ink" transition={reduce ? { duration: 0 } : spring.snappy} />}
              <a
                href={`#${i.id}`}
                aria-current={on ? 'location' : undefined}
                className={`ring-focus flex h-8 items-center gap-2.5 rounded-[6px] pl-4 f-type-13 transition-colors duration-150 ${on ? 'text-ink' : 'text-ink-3 hover:text-ink-2'}`}
              >
                <span className="tnum w-4 f-type-12 text-ink-3">{String(n + 1).padStart(2, '0')}</span>
                {i.title}
              </a>
            </li>
          )
        })}
      </ol>
      <a href="#generator" className="ring-focus mt-6 inline-flex h-8 items-center rounded-[6px] f-type-12 text-ink-3 transition-colors duration-150 hover:text-ink-2">
        Back to the generator ↑
      </a>
    </nav>
  )
}
