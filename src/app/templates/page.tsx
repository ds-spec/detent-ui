import type { Metadata } from 'next'
import Link from 'next/link'
import { PLANS } from '@/catalog/pro'
import { TEMPLATES, type Template } from '@/catalog/templates'
import { Footer } from '@/site/Footer'
import { Header } from '@/site/Header'
import { Library } from '@/site/library/Library'
import { CopyCommand } from '@/site/parts'
import { JsonLd, faqGraph, list, page } from '@/site/seo'
import { buttonLook } from '@/ui/look'

export const metadata: Metadata = page({
  title: 'AI App and Landing Page Templates for React and shadcn',
  description: 'An AI agent workspace app and an AI product landing page, built in React from Detent pieces. Try each live, then install it with the shadcn CLI as source you own.',
  path: '/templates',
})

const PRICE = `$${PLANS[0].price}`

/*
 * What a founder needs to decide before opening one: who it's for, what lands in the project and
 * where, what to change first, what it needs, and what it costs. Facts come from each template's
 * install steps (src/catalog/template-start.ts); the screens list reads the catalog.
 */
const FIT: Record<string, { for: string; lands: string; change: string; needs: string; notFor: string }> = {
  detent: {
    for: 'You’re building an AI assistant or agent and need the app people use it in: chat, the steps it takes, and a yes before it acts.',
    lands: 'Pages in app/chat (a new chat, each session at its own address, Automations), the agent’s AI route at app/api/detent, and the workspace in components/detent/templates/detent.',
    change: 'Swap the scripted answers for any AI SDK model, point its three tools at your own search, files and sandbox, read sessions from your database, and set your name and workspace in one config file.',
    needs: 'React 19, the Next.js App Router, Tailwind CSS v4 and the AI SDK. It runs with no API key until you give it a model.',
    notFor: 'A landing page, or a product with no agent behind it.',
  },
  dusk: {
    for: 'You’re launching an AI or developer product and need the marketing site: hero, how it works, customers, pricing and questions.',
    lands: 'The page in components/detent/templates/dusk, with its privacy policy, terms, 404, share image and icon beside it.',
    change: 'Every word, quote, price, log line and link lives in one content file, and every one is a placeholder. Colours and the sky are tokens in theme.ts.',
    needs: 'React 19, the Next.js App Router and Tailwind CSS v4. Give it the whole page, since the bar, footer and closing follow the window.',
    notFor: 'The app itself: it’s the site people land on before they sign up.',
  },
}

const FAQ = [
  {
    q: 'Are the templates free?',
    a: `No. Both come with Detent Pro, ${PRICE} once for one person, with every update and unlimited projects. You can try each one live on its page first, full screen, in light and dark.`,
  },
  {
    q: 'Do I get the source code?',
    a: 'Yes. Each template installs with the shadcn CLI as files in your project, yours to change, not a package you import.',
  },
  {
    q: 'Do they need Next.js?',
    a: 'Yes, both are built for the Next.js App Router with React 19 and Tailwind CSS v4. The workspace app also uses the AI SDK for its agent.',
  },
  {
    q: 'Can I use them for client work?',
    a: 'Yes. Pro covers unlimited projects, including ones you build for clients. It’s licensed to one person, so each developer on a team needs their own.',
  },
]

export default function TemplatesPage() {
  const ordered = [...TEMPLATES].sort((a, b) => Number(b.form === 'app') - Number(a.form === 'app'))
  return (
    <>
      <Header />
      <JsonLd
        data={list(
          'Detent templates',
          TEMPLATES.map((t) => ({ name: t.name, path: `/templates/${t.id}` })),
        )}
      />
      <JsonLd data={faqGraph(FAQ)} />
      <Library shelf="templates" />
      {/* Library's main ends on generous padding; pull this up under the cards rather than touch it */}
      <section aria-labelledby="fit" className="mx-auto -mt-20 max-w-[1360px] px-4 pb-40 sm:-mt-24 sm:px-8">
        <h2 id="fit" className="text-[19px] font-medium tracking-[-0.02em] text-ink">
          Which template fits
        </h2>
        <p className="mt-2 max-w-[560px] text-[15px] leading-[1.55] text-ink-3">
          Both come with Pro, {PRICE} once, and install with the shadcn CLI as source you own. Try each live before you decide. For the admin side, where you watch your agents run, see the{' '}
          <Link href="/blocks/agent-dashboard" className="ring-focus rounded-[4px] text-ink-2 underline decoration-[var(--line-strong)] underline-offset-[3px] transition-colors hover:text-ink">
            AI agent dashboard
          </Link>
          .
        </p>
        <div className="mt-10 flex flex-col">
          {ordered.map((t) => (
            <Fit key={t.id} t={t} />
          ))}
        </div>

        <h2 id="questions" className="mt-24 text-[19px] font-medium tracking-[-0.02em] text-ink">
          Questions
        </h2>
        <dl className="mt-6 max-w-[760px]">
          {FAQ.map((f) => (
            <div key={f.q} className="py-5 shadow-[inset_0_1px_0_var(--line)]">
              <dt className="text-[15px] font-medium tracking-[-0.01em] text-ink">{f.q}</dt>
              <dd className="mt-1.5 text-[15px] leading-[1.6] text-ink-3">{f.a}</dd>
            </div>
          ))}
        </dl>
      </section>
      <Footer />
    </>
  )
}

function Fit({ t }: { t: Template }) {
  const f = FIT[t.id]
  if (!f) return null
  const rows: [string, string][] = [
    ['Use it if', f.for],
    ['What’s in it', `${t.parts.map((p) => p.name).join(', ')}.`],
    ['Where it lands', f.lands],
    ['What you change', f.change],
    ['It needs', f.needs],
    ['Not for', f.notFor],
  ]
  return (
    <article aria-labelledby={`fit-${t.id}`} className="grid gap-x-16 gap-y-6 py-10 shadow-[inset_0_1px_0_var(--line)] lg:grid-cols-[320px_minmax(0,1fr)]">
      <div>
        <h3 id={`fit-${t.id}`} className="text-[17px] font-medium tracking-[-0.015em] text-ink">
          {t.name} <span className="text-ink-3">· {t.form === 'app' ? 'AI agent app' : 'AI product landing page'}</span>
        </h3>
        <p className="mt-2 max-w-[300px] text-[14px] leading-[1.55] text-ink-3">{t.pitch}</p>
        <div className="mt-5 flex flex-wrap gap-2">
          <Link href={`/templates/${t.id}`} {...buttonLook({ variant: 'secondary', size: 'sm' })}>
            Try it live
          </Link>
          <Link href="/pro" {...buttonLook({ variant: 'ghost', size: 'sm' })}>
            Get Pro · {PRICE} once
          </Link>
        </div>
      </div>
      <div className="min-w-0">
        <dl className="grid gap-y-4 sm:grid-cols-[140px_minmax(0,1fr)] sm:gap-x-6">
          {rows.map(([k, v]) => (
            <div key={k} className="contents">
              <dt className="text-[13px] text-ink-3 sm:pt-px">{k}</dt>
              <dd className="-mt-3 max-w-[640px] text-[14px] leading-[1.6] text-ink-2 sm:mt-0">{v}</dd>
            </div>
          ))}
        </dl>
        <div className="mt-6 max-w-[520px]">
          <CopyCommand fill command={`npx shadcn add @detent-pro/template-${t.id}`} />
        </div>
      </div>
    </article>
  )
}
