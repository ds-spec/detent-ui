'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import type { ReactNode } from 'react'
import { ThemeSwitch } from '@/site/FooterParts'
import { GROUPS } from './data'

const ROOT = '/foundation'

function Item({ href, children }: { href: string; children: ReactNode }) {
  const path = usePathname()
  const on = path === href || path === `${href}/`
  return (
    <Link
      href={href}
      aria-current={on ? 'page' : undefined}
      className={`flex h-8 shrink-0 items-center rounded-[8px] px-2.5 text-[13px] transition-colors duration-150 ${on ? 'bg-surface-2 text-ink' : 'text-ink-2 hover:text-ink'}`}
    >
      {children}
    </Link>
  )
}

export function Shell({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-dvh bg-bg text-ink lg:grid lg:grid-cols-[248px_minmax(0,1fr)]">
      <aside className="sticky top-0 z-10 border-b border-line bg-bg lg:h-dvh lg:border-r lg:border-b-0">
        <div className="flex h-full flex-col">
          <div className="flex h-14 items-center justify-between px-4">
            <Link href={ROOT} className="text-[14px] font-medium text-ink">
              Detent <span className="text-ink-3">Foundation</span>
            </Link>
            <span className="lg:hidden">
              <ThemeSwitch />
            </span>
          </div>
          <nav aria-label="Foundation" className="flex gap-1 overflow-x-auto px-3 pb-3 lg:flex-1 lg:flex-col lg:gap-0 lg:overflow-y-auto lg:pb-0">
            <Item href={ROOT}>Introduction</Item>
            {GROUPS.map((g) => (
              <div key={g.name} className="contents lg:mt-5 lg:block">
                <p className="hidden px-2.5 pb-1 text-[12px] text-ink-3 lg:block">{g.name}</p>
                {g.pages.map((p) => (
                  <Item key={p.slug} href={`${ROOT}/${p.slug}`}>
                    {p.title}
                  </Item>
                ))}
              </div>
            ))}
          </nav>
          <div className="hidden p-4 lg:block">
            <ThemeSwitch />
          </div>
        </div>
      </aside>
      <main className="min-w-0 px-4 pt-10 pb-24 sm:px-10 lg:pt-16">
        <div className="mx-auto max-w-[880px]">{children}</div>
      </main>
    </div>
  )
}
