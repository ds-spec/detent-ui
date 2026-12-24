'use client'

import { useEffect, useRef, useState } from 'react'
import type { ReactNode } from 'react'
import Link from 'next/link'
import { COUNTS } from '@/catalog/counts'
import { BLOCKS } from '@/catalog/blocks'
import { ENTRIES } from '@/catalog/meta'
import { PLANS, TEAMS, isProBlock, isProComponent } from '@/catalog/pro'
import { TEMPLATES } from '@/catalog/templates'
import { CONTACT } from '@/catalog/trust'
import { ArrowRight, Building, Code, Cube, Folder, Layers, Mail, Plug, Prompt, Refresh, Shield, Sliders, Sun } from '@/lab/icons'
import { useTheme } from '@/lab/lib/hooks'
import { Segmented } from '@/ui/Choice'
import { BAYER, DitherIcon, DitherWord } from '../Dither'
import { NewTag } from '../NewTag'
import { newFirst } from '@/catalog/fresh'
import { useOwned } from '../Owned'
import { PriceNow, priceWith, usePromo } from '../Promo'
import { VOICES } from '../quotes'
import type { Voice } from '../quotes'

/* Pricing as three offers on one page: Free to try, Pro for one person, Team priced by size. The Pro card leads
   with what the money buys, counted, and the list under the plans names every piece, so the price reads as a
   quantity of work, not a licence fee. */

type Row = { icon: ReactNode; text: ReactNode }

const ICON = 15
const strong = (n: number | string) => <span className="tnum text-ink">{n}</span>

const FREE_ROWS: Row[] = [
  { icon: <Cube size={ICON} />, text: <>{strong(COUNTS.free)} components, MIT licence</> },
  { icon: <Layers size={ICON} />, text: <>{strong(COUNTS.freeBlocks)} website blocks</> },
  { icon: <Code size={ICON} />, text: 'Installs with the shadcn CLI' },
  { icon: <Sun size={ICON} />, text: 'Takes your theme, light and dark' },
  { icon: <Plug size={ICON} />, text: 'MCP server for your coding agent' },
]

const PRO_ROWS: Row[] = [
  { icon: <Sliders size={ICON} />, text: 'Every state: streaming, failures, approvals, empty' },
  { icon: <Prompt size={ICON} />, text: 'Set up by Claude Code, Cursor or Codex' },
  { icon: <Folder size={ICON} />, text: 'Unlimited projects, client work too' },
  { icon: <Refresh size={ICON} />, text: 'Every update and new piece, for life' },
  { icon: <Code size={ICON} />, text: 'Source in your project, yours to change' },
]

const TEAM_ROWS: Row[] = [
  { icon: <Cube size={ICON} />, text: 'Everything in Pro, for every person' },
  { icon: <Shield size={ICON} />, text: 'Change who holds a seat any time' },
  { icon: <Folder size={ICON} />, text: 'Unlimited projects, client work too' },
  { icon: <Refresh size={ICON} />, text: 'Every update and new piece, for life' },
  { icon: <Mail size={ICON} />, text: 'Priority support, answered within a day' },
]

/* The quantity, counted from the catalog. */
const AMOUNTS = [
  { n: COUNTS.proBlocks, what: 'screens' },
  { n: COUNTS.proComponents, what: 'components' },
  { n: COUNTS.templates, what: COUNTS.templates === 1 ? 'template' : 'templates' },
]


const PRO_SCREENS = BLOCKS.filter((b) => isProBlock(b.id)).map((b) => ({ id: b.id, name: b.name, href: `/blocks/${b.id}` }))
const PRO_PIECES = ENTRIES.filter((e) => isProComponent(e.id)).map((e) => ({ id: e.id, name: e.name, href: `/components/${e.id}` }))
const PRO_TEMPLATES = TEMPLATES.map((t) => ({ id: t.id, name: t.name, href: `/templates/${t.id}` }))

const CARD = 'relative flex min-w-0 flex-col rounded-[12px] p-7 sm:p-8'
const TINT = 'bg-[color-mix(in_srgb,var(--ink)_4%,transparent)] dark:bg-[color-mix(in_srgb,var(--ink)_5%,transparent)]'
const PRICE = 'text-[clamp(40px,3.6vw,52px)] leading-[0.9] tracking-[-0.045em]'
const PITCH = 'text-[clamp(22px,2.1vw,27px)] leading-[1.18] tracking-[-0.022em]'
/* The features sit in their own quiet zone under a hairline, as a second read after the pitch and the price. */
const ZONE = 'mt-8 border-t border-[var(--line)] pt-5'
/* Free and Pro share four rows (name, pitch, offer, features) through a subgrid, so each part starts at the same
   height in both cards whatever its length. */
const PAIR = 'md:row-span-4 md:grid md:grid-rows-subgrid'

type Said = Voice & { line: string }

/* One real voice beside each price: exact words, cut to the sentence that speaks to that plan. */
const voice = (id: string, line: string): Said | null => {
  const v = VOICES.find((x) => x.id === id)
  return v ? { ...v, line } : null
}
const FREE_VOICE = voice('gregorio', 'love that it’s installed with shadcn and styled by the theme.')
const PRO_VOICE = voice('brennan', 'The screens are shaped like real products, which is rare.')
const TEAM_VOICE = voice('josh', 'Detent is helping Nuanced ship rich UI experiences faster for users.')

/* teamOnly: /agencies sells Team alone (owner, Dec 23), so the Free and Pro cards stay off that page. */
export function Pricing({ cta = 'pricing', teamOnly = false }: { cta?: string; teamOnly?: boolean }) {
  return (
    <div className="mx-auto w-full max-w-[1120px] text-left">
      {/* Free and Pro side by side, Pro inverted so the plan to buy reads first; Team as a band below */}
      {!teamOnly && (
        <div className="grid gap-2 md:grid-cols-2 md:gap-y-0">
          <Free cta={cta} />
          <Pro cta={cta} />
        </div>
      )}
      <TeamCard cta={cta} />
      {teamOnly && (
        <p className="mt-4 text-center text-[14px] text-ink-3">
          Working alone? Pro covers one person for <PriceNow value={PLANS[0].price} /> once.{' '}
          <Link href="/pro" data-cta={`${cta}-solo`} className="ring-focus rounded-[4px] text-ink underline decoration-[var(--line-strong)] underline-offset-[3px] transition-colors duration-150 hover:decoration-ink">
            See Pro
          </Link>
        </p>
      )}
      <Inventory />
      <p className="mt-10 text-center text-[14px] text-ink-3">
        Questions about a plan?{' '}
        <a href={`mailto:${CONTACT}`} data-cta={`${cta}-question`} className="ring-focus rounded-[4px] text-ink underline decoration-[var(--line-strong)] underline-offset-[3px] transition-colors duration-150 hover:decoration-ink">
          Email us
        </a>
      </p>
    </div>
  )
}

function Free({ cta }: { cta: string }) {
  return (
    <section aria-label="Free" className={`${CARD} ${PAIR} ${TINT} max-md:order-last`}>
      <Head name="Free" chip="MIT licence" />
      <Pitch lead="Start with the free pieces." rest="Keep them forever." />
      <Offer
        price={<Amount price="$0" after="forever" />}
        action={
          <Action href="/components" cta={`${cta}-free`}>
            Browse free components
          </Action>
        }
        voice={FREE_VOICE}
      />
      <ul className={`${ZONE} grid content-start`}>
        {FREE_ROWS.map((r, i) => (
          <RowItem key={i} icon={r.icon}>
            {r.text}
          </RowItem>
        ))}
      </ul>
    </section>
  )
}

function Pro({ cta }: { cta: string }) {
  const plan = PLANS[0]
  const promo = usePromo()
  const owned = useOwned()
  const price = priceWith(promo, plan.price)
  /* The card takes the page's opposite theme, so every token inside it flips with it: ink on light pages, a
     light card on dark ones. */
  const theme = useTheme()
  return (
    <section aria-label="Pro" data-theme={theme === 'dark' ? 'light' : 'dark'} className={`${CARD} ${PAIR} bg-surface text-ink shadow-[var(--card-edge)]`}>
      <Head name="Pro" chip={promo?.name ?? 'For one person'} />
      <Pitch lead="Every AI screen, designed." rest="Every state handled." />
      <Offer
        price={<Amount price={`$${price}`} ink="var(--accent)" struck={promo && price < plan.price ? `$${plan.price}` : undefined} after="once, lifetime access" />}
        action={
          owned ? (
            <Action href="/account" cta={`${cta}-owned`}>
              Your current plan
            </Action>
          ) : (
            <Action href={plan.href} cta={cta} solid>
              Get Pro
            </Action>
          )
        }
        voice={PRO_VOICE}
      />
      <div className={`${ZONE} flex flex-col`}>
        <ul className="grid">
          {PRO_ROWS.map((r, i) => (
            <RowItem key={i} icon={r.icon}>
              {r.text}
            </RowItem>
          ))}
        </ul>
        {/* The quantity, said once as three open numbers across the card */}
        <div className="mt-6 grid grid-cols-3 border-t border-[var(--line)] pt-5">
          {AMOUNTS.map((a) => (
            <div key={a.what} className="flex flex-col">
              <span className="tnum text-[28px] leading-none tracking-[-0.04em] text-ink">{a.n}</span>
              <span className="mt-1.5 text-[13px] leading-[1.3] text-ink-3">{a.what}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function TeamCard({ cta }: { cta: string }) {
  const [seats, setSeats] = useState('5')
  const team = TEAMS.find((t) => String(t.seats) === seats) ?? TEAMS[1]
  const single = PLANS[0].price
  const each = Math.round(team.price / team.seats)
  const saved = single * team.seats - team.price
  const href = team.link ?? `mailto:${CONTACT}?subject=${encodeURIComponent(`Detent Team for ${team.seats} people`)}`
  const theme = useTheme()
  return (
    <section aria-label="Team" className={`${CARD} ${TINT} mt-2`}>
      <div className="grid gap-10 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] lg:gap-14">
        <div className="flex min-w-0 flex-col">
          <Head name="Team" chip={`${TEAMS[0].seats} to ${TEAMS[TEAMS.length - 1].seats} people`} />
          <p className="mt-6 text-[clamp(28px,3.4vw,44px)] leading-[1.08] tracking-[-0.03em] text-ink-3">
            <span className="text-ink">One licence</span> for the whole team.
          </p>
          <div className="mt-auto pt-8">
            <Quote voice={TEAM_VOICE} />
          </div>
        </div>
        <div className="flex min-w-0 flex-col">
          <Segmented
            label="Team size"
            full
            value={seats}
            onChange={setSeats}
            options={TEAMS.map((t) => ({ value: String(t.seats), label: `${t.seats} people` }))}
          />
          {/* Picker level with the plan name, button level with the quote: the price block sits at the bottom */}
          <div className="lg:mt-auto" />
          <SeatRow seats={team.seats} />
          {/* The signature moment: a new size dissolves the price in dots and prints the new one in */}
          <p className="tnum mt-4 flex items-baseline gap-2.5 whitespace-nowrap">
            <span className={`${PRICE} text-ink`}>
              <Reprint value={`$${team.price}`}>{(v) => <DitherWord key={theme} color="var(--ink)">{v}</DitherWord>}</Reprint>
            </span>
            <span className="text-[14px] text-ink-3">once</span>
          </p>
          <p className="tnum mt-3 text-[13px] text-ink-3">
            ${each} a person · <span className="text-ink-2">${saved} less</span> than {team.seats} Pro licences
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3">
            <Action href={href} cta={`${cta}-team-${team.seats}`}>
              {team.link ? `Get Team for ${team.seats}` : `Ask for Team for ${team.seats}`}
            </Action>
            <p className="text-[12.5px] leading-[1.5] text-ink-3">
              More than ten?{' '}
              <a
                href={`mailto:${CONTACT}?subject=${encodeURIComponent('Detent Team for more than 10 people')}`}
                data-cta={`${cta}-team-more`}
                className="ring-focus rounded-[4px] text-ink underline decoration-[var(--line-strong)] underline-offset-[3px] transition-colors duration-150 hover:decoration-ink"
              >
                Write to us
              </a>
              .
            </p>
          </div>
        </div>
      </div>
      <ul className={`${ZONE} grid gap-x-6 sm:grid-cols-2 lg:grid-cols-3`}>
        <RowItem icon={<Building size={ICON} />}>
          <span className="tnum text-ink">{team.seats} seats</span>, one for each person
        </RowItem>
        {TEAM_ROWS.map((r, i) => (
          <RowItem key={i} icon={r.icon}>
            {r.text}
          </RowItem>
        ))}
      </ul>
    </section>
  )
}

function Head({ name, chip }: { name: string; chip?: string }) {
  return (
    <div className="flex h-7 items-center gap-2.5">
      <p className="text-[15px] font-medium tracking-[-0.009em] text-ink">{name}</p>
      {chip && <span className="inline-flex h-6 items-center rounded-[4px] bg-[color-mix(in_srgb,var(--ink)_7%,transparent)] px-2 text-[12px] text-ink-2">{chip}</span>}
    </div>
  )
}

/* The pitch in two tones: what it is in ink, the promise in grey. */
function Pitch({ lead, rest }: { lead: string; rest: string }) {
  return (
    <p className={`${PITCH} mt-5 text-ink-3`}>
      <span className="text-ink">{lead}</span>
      <br />
      {rest}
    </p>
  )
}

/* Price and button on the left, a real voice on the right, bottoms level. */
function Offer({ price, action, voice }: { price: ReactNode; action: ReactNode; voice: Said | null }) {
  return (
    <div className="mt-10 flex flex-wrap items-end justify-between gap-x-6 gap-y-6">
      <div className="flex min-w-0 flex-col gap-5">
        {price}
        <div>{action}</div>
      </div>
      <Quote voice={voice} />
    </div>
  )
}

function Quote({ voice }: { voice: Said | null }) {
  if (!voice) return null
  return (
    <figure className="w-full max-w-[220px] sm:w-[220px]">
      <blockquote className="text-[13px] leading-[1.5] tracking-[-0.006em] text-ink-2">“{voice.line}”</blockquote>
      <figcaption className="mt-3 flex items-center gap-2.5">
        {voice.photo && <img src={voice.photo} alt="" width={28} height={28} loading="lazy" decoding="async" className="size-7 shrink-0 rounded-full object-cover" />}
        <span className="min-w-0 text-[12px] leading-[1.35]">
          <span className="block text-ink-2">{voice.name}</span>
          {voice.role && <span className="block text-ink-3">{voice.role}</span>}
        </span>
      </figcaption>
    </figure>
  )
}

/* Ten squares, one per possible seat: the chosen size fills from the left, one square after another. */
function SeatRow({ seats }: { seats: number }) {
  const most = TEAMS[TEAMS.length - 1].seats
  return (
    <div aria-hidden className="mt-6 flex gap-[5px]">
      {Array.from({ length: most }, (_, i) => (
        <span
          key={i}
          className="size-[9px] rounded-[1.5px] transition-colors duration-200 motion-reduce:transition-none"
          style={{
            background: i < seats ? 'var(--ink)' : 'color-mix(in srgb, var(--ink) 10%, transparent)',
            transitionDelay: `${(i < seats ? i : most - 1 - i) * 18}ms`,
          }}
        />
      ))}
    </div>
  )
}

/* Swaps what it shows through a Bayer dissolve: out in 160ms, the new value in over 320ms, the same timing as
   the dithered reprint in ../Dither. Reduced motion swaps at once. */
function Reprint({ value, children }: { value: string; children: (shown: string) => ReactNode }) {
  const ref = useRef<HTMLSpanElement>(null)
  const [shown, setShown] = useState(value)
  const [mask, setMask] = useState('')
  const was = useRef(value)
  useEffect(() => {
    if (value === was.current) return
    was.current = value
    const el = ref.current
    // A hidden tab barely runs animation frames, so it swaps at once rather than show the old price for seconds.
    if (!el || document.hidden || matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setShown(value)
      return
    }
    const cell = 2
    const dpr = Math.min(2, devicePixelRatio || 1)
    const paint = (level: number) => {
      const w = el.offsetWidth
      const h = el.offsetHeight
      const canvas = document.createElement('canvas')
      canvas.width = Math.ceil(w * dpr)
      canvas.height = Math.ceil(h * dpr)
      const g = canvas.getContext('2d')
      if (!g) return
      g.fillStyle = '#000'
      for (let y = 0; y < Math.ceil(h / cell); y++)
        for (let x = 0; x < Math.ceil(w / cell); x++) if (level > BAYER[(y % 8) * 8 + (x % 8)]) g.fillRect(x * cell * dpr, y * cell * dpr, cell * dpr, cell * dpr)
      setMask(`url(${canvas.toDataURL()})`)
    }
    let raf = 0
    let swapped = false
    let start = 0
    const tick = (t: number) => {
      start ||= t
      const e = t - start
      if (e < 160) paint(1 - e / 160)
      else {
        if (!swapped) {
          swapped = true
          setShown(value)
        }
        const k = Math.min(1, (e - 160) / 320)
        if (k === 1) return setMask('')
        paint(1 - (1 - k) ** 2)
      }
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => {
      cancelAnimationFrame(raf)
      setMask('')
    }
  }, [value])
  return (
    <span
      ref={ref}
      className="inline-block"
      style={{ maskImage: mask || undefined, WebkitMaskImage: mask || undefined, maskSize: '100% 100%', WebkitMaskSize: '100% 100%' }}
    >
      <span className="sr-only">{value}</span>
      <span aria-hidden>{children(shown)}</span>
    </span>
  )
}

/* Every Pro piece by name: the number on the card made concrete. */
function Inventory() {
  const groups = [
    { label: 'Screens', items: newFirst(PRO_SCREENS, (x) => x.href) },
    { label: 'Components', items: newFirst(PRO_PIECES, (x) => x.href) },
    { label: 'Templates', items: newFirst(PRO_TEMPLATES, (x) => x.href) },
  ]
  return (
    <section aria-labelledby="inventory-title" className="mt-16 sm:mt-20">
      <h3 id="inventory-title" className="text-[20px] leading-7 tracking-[-0.02em] text-ink">
        Every piece in Pro, by name. <span className="text-quiet">Screens, components and templates, with more each week.</span>
      </h3>
      <div className="mt-6 grid gap-px overflow-hidden rounded-[12px] bg-[var(--line)] shadow-[0_0_0_1px_var(--line)]">
        {groups.map((g) => (
          <div key={g.label} className="grid gap-3 bg-surface p-5 sm:grid-cols-[160px_minmax(0,1fr)] sm:gap-6 sm:p-6">
            <p className="text-[13px] text-ink-3">
              {g.label} <span className="tnum text-quiet">{g.items.length}</span>
            </p>
            <ul className="flex flex-wrap gap-1.5">
              {g.items.map((item) => (
                <li key={item.id}>
                  <Link
                    href={item.href}
                    className="ring-focus inline-flex h-7 items-center gap-1.5 rounded-[6px] px-2.5 text-[13px] text-ink-2 shadow-[inset_0_0_0_1px_var(--line)] transition-[color,box-shadow] duration-150 hover:text-ink hover:shadow-[inset_0_0_0_1px_var(--line-strong)]"
                  >
                    {item.name}
                    <NewTag href={item.href} />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  )
}

/* Prices print in Bayer dots, drawn once in the current ink, so they redraw when the theme flips. */
function Amount({ price, struck, after, ink = 'var(--ink)' }: { price: string; struck?: string; after: string; ink?: string }) {
  const theme = useTheme()
  return (
    <div className="tnum">
      <p className="flex items-baseline gap-x-2.5">
        <span className={`${PRICE} text-ink`}>
          <DitherWord key={theme} color={ink}>
            {price}
          </DitherWord>
        </span>
        {struck && <s className="text-[16px] text-ink-3 decoration-[0.06em]">{struck}</s>}
      </p>
      <p className="mt-2 text-[13.5px] text-ink-3">{after}</p>
    </div>
  )
}

function RowItem({ icon, children }: { icon: ReactNode; children: ReactNode }) {
  return (
    <li className="flex gap-3 py-2 text-[14px] leading-[1.45] tracking-[-0.009em] text-ink-2">
      <span aria-hidden className="mt-[2px] shrink-0 text-ink-3">
        {icon}
      </span>
      <span className="min-w-0">{children}</span>
    </li>
  )
}

/* Buttons are sized to their words, so a price row has room for a voice beside it. */
const BUTTON =
  'ring-focus group/go inline-flex h-10 items-center gap-6 whitespace-nowrap rounded-[6px] pl-4 pr-3.5 text-[14px] tracking-[-0.009em] transition-[background-color,transform] duration-150 [transition-timing-function:cubic-bezier(0.2,0,0,1)] active:scale-[0.99]'
const QUIET = 'bg-[color-mix(in_srgb,var(--ink)_6%,transparent)] text-ink hover:bg-[color-mix(in_srgb,var(--ink)_9%,transparent)]'
const SOLID = 'bg-accent font-medium text-white hover:bg-[color-mix(in_oklch,var(--accent),black_8%)]'

/* Checkout and mail links stay plain anchors; site pages go through Link. The arrow reprints itself in blue on
   hover and focus, like the big Get Pro button. */
function Action({ href, cta, solid = false, children }: { href: string; cta?: string; solid?: boolean; children: ReactNode }) {
  const [hot, setHot] = useState(false)
  const look = `${BUTTON} ${solid ? SOLID : QUIET}`
  const on = {
    onPointerEnter: () => setHot(true),
    onPointerLeave: () => setHot(false),
    onFocus: () => setHot(true),
    onBlur: () => setHot(false),
  }
  const inner = (
    <>
      {children}
      <span className="transition-transform duration-150 group-hover/go:translate-x-0.5">
        <DitherIcon color={solid ? '#fff' : hot ? 'var(--accent)' : 'var(--ink)'} size={16}>
          <ArrowRight size={16} />
        </DitherIcon>
      </span>
    </>
  )
  return href.startsWith('/') && !href.startsWith('/checkout') ? (
    <Link href={href} data-cta={cta} className={look} {...on}>
      {inner}
    </Link>
  ) : (
    <a href={href} data-cta={cta} className={look} {...on}>
      {inner}
    </a>
  )
}
