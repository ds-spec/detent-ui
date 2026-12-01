'use client'

/*
 * The site bar: flat and quiet, so the page does the talking.
 *   left   the mark and name, then plain links. Hover a link, or stand on its page, and a short
 *          dithered bar prints under it: the same ordered dots as the headline's "expensive"
 *   then   Work with us, a plain link with a soft New tag
 *   right  GitHub, search and theme as quiet icons, then Sign in and one black Get Pro, all 8px apart
 * Clear over the page at the top; once it scrolls, the page colour and a hairline come in under it.
 * On a phone: the mark, search and a menu that holds everything else.
 */

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { siGithub } from 'simple-icons'
import { PLANS } from '@/catalog/pro'
import { AI_SDK, FIRST_BLOCK, FIRST_COMPONENT } from '@/catalog/site'
import { ArrowRight, Search } from '@/lab/icons'
import { Mark, ThemeButton } from './parts'
import { DitherWord } from './Dither'
import { useSite } from './Providers'
import { UserMenu } from './UserMenu'
import { MobileBuy, PromoStrip } from './Promo'
import { REPO, useStars } from './GitHubStars'

const NAV = [
  { href: FIRST_COMPONENT, section: '/components', label: 'Components' },
  { href: FIRST_BLOCK, section: '/blocks', label: 'Blocks' },
  { href: '/templates', section: '/templates', label: 'Templates' },
  { href: '/docs', section: '/docs', label: 'Docs' },
  ...(AI_SDK ? [{ href: '/ai-sdk', section: '/ai-sdk', label: 'AI SDK' }] : []),
  { href: '/pro', section: '/pro', label: 'Pricing' },
]
const STUDIO = { href: '/studio', section: '/studio', label: 'Work with us' }

const here = (section: string, path: string) => path.startsWith(section)
const ICON = 'ring-focus grid size-9 place-items-center rounded-full text-ink-2 transition-colors duration-150 hover:bg-[var(--line)] hover:text-ink active:scale-[0.97]'
const GO = `ring-focus group/go hidden h-9 items-center gap-1.5 rounded-full bg-ink pl-4 pr-3.5 text-[14px] font-medium text-surface transition-[opacity,transform] duration-150 hover:opacity-90 active:scale-[0.97] sm:flex`

/** The New tag on the studio link: the word printed in blue dots, like the headline's "expensive". */
function NewTag() {
  return (
    <span className="rounded-full bg-[color-mix(in_oklch,var(--accent)_12%,transparent)] px-1.5 text-[11px] font-semibold leading-[17px] tracking-[0.01em]">
      <DitherWord color="var(--accent)" cell={1}>
        New
      </DitherWord>
    </span>
  )
}

/**
 * A short bar of ordered dots under a link: hidden until hover, there to stay on the current page.
 * Two offset dot grids make a checker, so it reads as print rather than as a dashed line.
 */
function DitherBar({ on }: { on: boolean }) {
  return (
    <span
      aria-hidden
      className={`pointer-events-none absolute inset-x-3 -bottom-0.5 h-[3px] origin-left transition-[transform,opacity] duration-300 ease-[cubic-bezier(0.2,0.9,0.25,1)] ${on ? 'scale-x-100 opacity-100' : 'scale-x-0 opacity-0 group-hover/link:scale-x-100 group-hover/link:opacity-100'}`}
      style={{
        backgroundImage: 'radial-gradient(currentColor 0.65px, transparent 0.75px), radial-gradient(currentColor 0.65px, transparent 0.75px)',
        backgroundSize: '3px 3px',
        backgroundPosition: '0 0, 1.5px 1.5px',
      }}
    />
  )
}

export function Header() {
  const [stuck, setStuck] = useState(false)
  const [menu, setMenu] = useState(false)
  const path = usePathname()
  const { openSearch } = useSite()
  useEffect(() => {
    const on = () => setStuck(window.scrollY > 8)
    on()
    window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])
  const [seen, setSeen] = useState(path)
  if (seen !== path) {
    setSeen(path)
    setMenu(false)
  }
  useEffect(() => {
    if (!menu) return
    const key = (e: KeyboardEvent) => e.key === 'Escape' && setMenu(false)
    window.addEventListener('keydown', key)
    return () => window.removeEventListener('keydown', key)
  }, [menu])

  const link = (on: boolean) => `group/link ring-focus relative flex h-9 items-center rounded-[8px] px-3 text-[14px] tracking-[-0.005em] transition-colors duration-150 ${on ? 'text-ink' : 'text-ink-3 hover:text-ink'}`
  const studioOn = here(STUDIO.section, path)

  return (
    <>
      <PromoStrip />
      <MobileBuy />
      <header className={`sticky top-[var(--strip,0px)] z-50 transition-[background-color,box-shadow] duration-200 ${stuck || menu ? 'bg-[color-mix(in_oklch,var(--bg)_86%,transparent)] shadow-[0_1px_0_var(--line)] backdrop-blur-xl backdrop-saturate-150' : ''}`}>
        <div className="relative flex h-16 items-center px-5 sm:px-6 lg:px-8">
          <Link href="/" className="ring-focus -mx-1.5 flex shrink-0 items-center gap-2.5 rounded-[8px] px-1.5 py-1">
            <Mark />
            <span className="text-[15.5px] font-semibold tracking-[-0.02em] text-ink">Detent</span>
          </Link>

          <nav aria-label="Main" className="ml-7 hidden items-center lg:flex">
            {NAV.map((n) => {
              const on = here(n.section, path)
              return (
                <Link key={n.href} href={n.href} data-cta={n.href === '/pro' ? 'nav' : undefined} aria-current={on ? 'page' : undefined} className={link(on)}>
                  {n.label}
                  <DitherBar on={on} />
                </Link>
              )
            })}
            {/* Work with us is off the bar for now; /studio stays live. Put this back to show it again.
            <Link href={ STUDIO.href} data-cta="nav-studio" aria-current={studioOn ? 'page' : undefined} className={`${link(studioOn)} gap-2`}>
              { STUDIO.label}
              <NewTag />
              <DitherBar on={studioOn} />
            </Link>
            */}
          </nav>

          <div className="ml-auto flex items-center gap-2">
            {/* GitHub as a mark only: the repo is one click away; the star count waits until it helps (about 1k). */}
            <a href={`https://github.com/${REPO}`} target="_blank" rel="noopener noreferrer" aria-label="Detent on GitHub" title="GitHub" className={`${ICON} hidden sm:grid`}>
              <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden>
                <path d={siGithub.path} />
              </svg>
            </a>
            <button type="button" onClick={openSearch} data-search aria-label="Search components (⌘K)" title="Search  ⌘K" className={ICON}>
              <Search size={15} />
            </button>
            {/* Light and dark, sized to sit with the other icons. */}
            <span className="hidden size-9 place-items-center sm:grid [&>button]:size-9 [&>button]:rounded-full">
              <ThemeButton />
            </span>
            {/* Signed out: the way in and the way to start. Signed in: who it is, and their menu. Which shows is
                decided before first paint (<html data-in>), so the bar never flashes the other. */}
            <div className="when-out contents">
              <Link href="/account" aria-current={here('/account', path) ? 'page' : undefined} className={`ring-focus hidden h-9 items-center rounded-full px-3 text-[14px] transition-colors duration-150 hover:text-ink sm:flex ${here('/account', path) ? 'text-ink' : 'text-ink-2'}`}>
                Sign in
              </Link>
              {here('/pro', path) ? (
                <a href={PLANS[0].href} data-cta="header-pro" className={GO}>
                  Get Pro
                  <ArrowRight size={13} className="transition-transform duration-150 group-hover/go:translate-x-0.5" />
                </a>
              ) : (
                <Link href="/pro" data-cta="header" className={GO}>
                  Get Pro
                  <ArrowRight size={13} className="transition-transform duration-150 group-hover/go:translate-x-0.5" />
                </Link>
              )}
            </div>
            <div className="when-in">
              <UserMenu />
            </div>
            <button type="button" aria-label={menu ? 'Close menu' : 'Menu'} aria-expanded={menu} onClick={() => setMenu((m) => !m)} className={`${ICON} lg:hidden`}>
              <span aria-hidden className="relative block h-3 w-4">
                <motion.span className="absolute left-0 top-0 h-[1.5px] w-4 rounded-full bg-current" initial={false} animate={menu ? { y: 5.25, rotate: 45 } : { y: 0, rotate: 0 }} transition={{ type: 'spring', stiffness: 520, damping: 34 }} />
                <motion.span className="absolute bottom-0 left-0 h-[1.5px] w-4 rounded-full bg-current" initial={false} animate={menu ? { y: -5.25, rotate: -45 } : { y: 0, rotate: 0 }} transition={{ type: 'spring', stiffness: 520, damping: 34 }} />
              </span>
            </button>
          </div>
          <AnimatePresence>{menu && <Menu path={path} onClose={() => setMenu(false)} />}</AnimatePresence>
        </div>
      </header>
    </>
  )
}

function Menu({ path, onClose }: { path: string; onClose: () => void }) {
  const reduce = useReducedMotion()
  const router = useRouter()
  const stars = useStars()
  useEffect(() => [...NAV, STUDIO].forEach((n) => router.prefetch(n.href)), [router])
  const row = (on: boolean) => `ring-focus flex h-12 items-center justify-between rounded-[14px] px-3.5 text-[17px] tracking-[-0.01em] hover:bg-[var(--line)] active:bg-[var(--line)] ${on ? 'text-ink' : 'text-ink-2'}`
  return (
    <motion.nav
      aria-label="Main"
      className="absolute inset-x-3 top-[calc(100%+8px)] origin-top rounded-[22px] p-2 lg:hidden"
      style={{ background: 'var(--leaf)', boxShadow: 'var(--leaf-edge), 0 24px 48px -20px rgb(0 0 0 / 0.3)' }}
      initial={reduce ? { opacity: 0 } : { opacity: 0, y: -6, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={reduce ? { opacity: 0 } : { opacity: 0, y: -4, scale: 0.99, transition: { duration: 0.12 } }}
      transition={{ type: 'spring', stiffness: 520, damping: 38 }}
    >
      {NAV.map((n) => (
        <Link key={n.href} href={n.href} data-cta={n.href === '/pro' ? 'menu' : undefined} onClick={onClose} aria-current={here(n.section, path) ? 'page' : undefined} className={row(here(n.section, path))}>
          {n.label}
        </Link>
      ))}
      {/* Work with us is off the menu for now.
      <Link href={STUDIO.href} data-cta="menu-studio" onClick={onClose} aria-current={here(STUDIO.section, path) ? 'page' : undefined} className={row(here(STUDIO.section, path))}>
        {STUDIO.label}
        <NewTag />
      </Link>
      */}
      <a href={`https://github.com/${REPO}`} target="_blank" rel="noopener noreferrer" className={row(false)}>
        <span className="flex items-center gap-3">
          <svg viewBox="0 0 24 24" width="17" height="17" fill="currentColor" aria-hidden>
            <path d={siGithub.path} />
          </svg>
          GitHub
        </span>
        <span className="tnum text-[15px] text-ink-3">{stars}</span>
      </a>
      <div className="flex h-12 items-center justify-between px-3.5 text-[17px] tracking-[-0.01em] text-ink-2">
        Theme
        <ThemeButton />
      </div>
      <div className="when-out">
        <Link href="/account" onClick={onClose} aria-current={here('/account', path) ? 'page' : undefined} className={`${row(here('/account', path))} sm:hidden`}>
          Sign in
        </Link>
        <Link href={FIRST_COMPONENT} onClick={onClose} className={`ring-focus mt-1 flex h-11 items-center justify-center gap-1.5 rounded-full bg-ink text-[14px] font-medium text-surface transition-transform duration-150 active:scale-[0.97] sm:hidden`}>
          Get started
          <ArrowRight size={13} />
        </Link>
      </div>
    </motion.nav>
  )
}
