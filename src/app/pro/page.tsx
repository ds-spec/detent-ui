import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import { PRO_BLOCKS } from '@/catalog/effort'
import { PLANS, PRO_COMPONENTS, TEAMS } from '@/catalog/pro'
import { TEMPLATE_COUNT, TEMPLATES } from '@/catalog/templates'
import { CONTACT } from '@/catalog/trust'
import { COUNTS, allTemplates, roughly } from '@/catalog/counts'
import { BigBuy, BuyBar, BuyNote, BuyProvider } from '@/site/pro/Buy'
import { Builds } from '@/site/pro/Builds'
import { MakerLine, StudioLine } from '@/site/pro/Cards'
import { Pricing } from '@/site/pro/Pricing'
import { Calculator } from '@/site/pro/Anchor'
import { BuyTerms } from '@/site/Promo'
import { Unlock } from '@/site/pro/UnlockGrid'
import { Everything } from '@/site/pro/Everything'
import { Install } from '@/site/pro/Install'
import { Mcp } from '@/site/pro/Mcp'
import { Featured } from '@/site/pro/Featured'
import { Keys } from '@/site/pro/Keys'
import { Hero } from '@/site/pro/Product'
import { Quotes } from '@/site/pro/Quotes'
import { Praise } from '@/site/Praise'
import { Voices } from '@/site/Voices'
import { JsonLd, page, proGraph } from '@/site/seo'
import { SitePage } from '@/site/sheets'

export const metadata: Metadata = page({
  title: 'Detent Pro: Premium shadcn Components for AI Apps',
  absolute: true,
  description: `Detent Pro is $${PLANS[0].price}, paid once: ${roughly(PRO_COMPONENTS.length)} React components, ${roughly(PRO_BLOCKS.length)} whole screens and ${TEMPLATE_COUNT} for AI apps, installed as source you own. Every update for life.`,
  path: '/pro',
})

const FAQ: [string, string][] = [
  ['How much does Detent Pro cost?', `$${PLANS[0].price} for one person, paid once. There is no monthly fee, and every update and every new piece that ships later is included.`],
  ['How much is Detent for a team?', `Team is paid once too: ${TEAMS.map((t) => `$${t.price} for ${t.seats} people`).join(', ')}. That is cheaper a person than buying separate licences.`],
  ['Does Detent work with the Vercel AI SDK?', 'Yes. The Pro Agent chat block runs on the AI SDK’s useChat: reasoning, tool calls, approvals and sources each land in the piece built for them as they stream. The Agent chat block page shows it live.'],
  ['Who is Detent for?', 'Founders shipping an AI product who want it to look funded before users and investors see it, and agencies building AI products for their clients. One licence covers unlimited projects.'],
  [
    'What’s free and what’s in Pro?',
    `${COUNTS.free} of the ${COUNTS.components} components and ${COUNTS.freeBlocks} of the ${COUNTS.blocks} blocks are free under MIT, including the tool call, citation, agent status, prompt box, model picker and diff review. Pro adds the other ${COUNTS.proComponents} components, ${COUNTS.proBlocks} whole screens such as the AI SDK agent chat with tool approvals, the agent wallet and cost ticker, and ${COUNTS.templates === 1 ? 'the template' : 'every template'}.`,
  ],
  ['Is it a subscription?', 'No. You pay once and keep it, along with every update and every new piece that ships after you buy.'],
  ['Will it work in my project?', 'If you’re building in React with Tailwind CSS v4, yes: a SaaS, a dashboard, a marketplace or a website. Pro installs with the shadcn CLI into the project you already have, so there’s no new styling system to learn. Next.js is what we test on.'],
  ['Will it match my design?', 'Installed with shadcn, Detent takes on your theme: your primary becomes its accent, it uses your background, borders and muted text, and .dark turns it dark. Your fonts stay yours.'],
  ['Can I change the code?', 'Yes. Every piece lands in your project as source files, the same way shadcn components do. Restyle it, cut it down, rename it. It’s yours.'],
  ['Can I use it for client work?', 'Yes, in as many projects as you like, commercial ones included. What you can’t do is resell or redistribute the components themselves.'],
  ['Can I rebuild a screen in my own design system?', 'Yes, that’s what Pro is for. Study any screen, rebuild it with your own components and tokens, and use it in as many of your or your clients’ projects as you like. Just don’t resell the source or publish it as a kit. The licence page has the details under “Using Pro as a reference.”'],
  ['How do I install Pro?', 'With the shadcn CLI, from Detent’s private registry. Sign in with your email, generate a key, add it and the registry to the project once, as in Set up once below, then install like anything else: npx shadcn add @detent-pro/glyph. The source lands in your project.'],
  ['Can my coding agent do it for me?', 'Yes, that’s how Detent is made to be used. Copy the prompt under Set up once into Claude Code, Cursor or Codex and it connects Pro. Then say what you’re building. Every piece has a page written for agents, with where it goes, a working example and its props, so your agent places it well instead of guessing.'],
  ['Can my team share one licence?', 'A Pro licence is for one person. For a team, Team covers 3, 5 or 10 people for one payment, cheaper a person than separate licences. Keys work in CI and shared repos.'],
  ['What if I get stuck?', `Write to ${CONTACT}. You’ll hear back from the person who built it.`],
  ['Why no refunds?', `Pro is source code. Once it’s in your project it can’t be handed back. That’s why everything is live on this site first: every Pro screen and ${allTemplates()} run here, ${COUNTS.free} components are free to install. If something doesn’t work in your project, email me and I’ll fix it.`],
  ['How do I check it fits my project before buying?', 'Install a free component into your app (one command), then open the live template and try any Pro screen here. If the free one works in your setup, Pro will too. They’re built the same way.'],
]

const LINK = 'ring-focus rounded-[4px] text-ink-2 underline decoration-[var(--line-strong)] underline-offset-[3px] transition-colors duration-150 hover:text-ink hover:decoration-ink'

const GLANCE: [string, ReactNode][] = [
  ['Price', `$${PLANS[0].price} for one person, paid once. Not a subscription.`],
  ['Team', `${TEAMS.map((t) => `$${t.price} for ${t.seats} people`).join(' · ')}, each paid once.`],
  ['What you get', `${PRO_COMPONENTS.length} Pro components, ${PRO_BLOCKS.length} blocks (whole working screens) and ${TEMPLATES.length === 1 ? 'the template' : `${TEMPLATES.length} templates`}: ${new Intl.ListFormat('en', { type: 'conjunction' }).format(TEMPLATES.map((t) => t.name)).replace(', and', ' and')}. Every update for life.`],
  ['Free part', `${COUNTS.free} components and ${COUNTS.freeBlocks} blocks are free under MIT. Try one in your app before you pay.`],
  ['Use it for', 'Unlimited projects, your own and clients’, commercial ones included.'],
  ['Not allowed', 'Reselling or redistributing the source, or publishing it as a kit of your own.'],
  ['Works with', <>React with Tailwind CSS v4, installed with the shadcn CLI. Tested on Next.js. The <a href="/blocks/agent-chat" className={LINK}>Agent chat block</a> runs on the Vercel AI SDK. Claude Code, Cursor and Codex connect through the <a href="/mcp" className={LINK}>Detent MCP server</a>.</>],
  ['Refunds', <>None, because it’s source code. Everything runs live on this site first. See the <a href="/refunds" className={LINK}>refund policy</a> and the <a href="/licence" className={LINK}>licence</a>.</>],
]

const H2 = 'text-[clamp(32px,3.4vw,48px)] font-normal leading-[1.04] tracking-[-0.05em] text-ink'

export default function ProPage() {
  return (
    <SitePage>
      <JsonLd data={proGraph(FAQ)} />
      <BuyProvider>
        <section id="pricing" className="mx-auto max-w-[1360px] scroll-mt-24 px-5 pt-12 sm:px-6 sm:pt-16">
          <Hero />
          <div data-dock-dodge="" className="rise mt-9" style={{ animationDelay: '200ms' }}>
            <BuyBar
              terms={<BuyTerms className="mt-5 text-center" />}
            />
          </div>
          <div className="flex justify-center">
            <Praise className="rise mt-16 sm:mt-20" delay={260} />
          </div>
        </section>

        <section aria-label="What you unlock" className="mx-auto mt-24 max-w-[1360px] px-5 sm:mt-28 sm:px-6">
          <Unlock />
        </section>

        <section id="everything" aria-labelledby="everything-title" className="mx-auto mt-24 max-w-[1360px] scroll-mt-24 px-5 sm:mt-28 sm:px-6">
          <h2 id="everything-title" className={H2}>
            Everything in Pro.
            <span className="block text-quiet">Every piece runs live. Open any before you buy.</span>
          </h2>
          <div className="mt-10 sm:mt-14">
            <Everything />
          </div>
        </section>

        <section aria-labelledby="compare-title" className="mx-auto mt-28 max-w-[1360px] px-5 sm:mt-36 sm:px-6">
          <h2 id="compare-title" className={H2}>
            Build it yourself, or buy it once.
            <span className="block text-quiet">Put in your own numbers.</span>
          </h2>
          <Calculator className="mt-10 sm:mt-14" />
          <div className="mt-20 sm:mt-28">
            <Pricing cta="pro-cards" />
          </div>
          <MakerLine />
          <StudioLine />
        </section>

        <section aria-labelledby="quotes-title" className="mx-auto mt-28 max-w-[1360px] px-5 sm:mt-36 sm:px-6">
          <h2 id="quotes-title" className={H2}>
            From people shipping with Pro.
            <span className="block text-quiet">What they told us after building with it.</span>
          </h2>
          <div className="mt-10 md:hidden">
            <Quotes />
          </div>
          <div className="mt-12 hidden md:block">
            <Featured />
          </div>
          <div className="mt-20 hidden md:block">
            <Keys />
          </div>
          <p className="mt-10 text-[15px] leading-[1.6] text-ink-3 md:mt-16">
            <span className="text-ink">Over 1,000 people bookmarked the Onboarding block on X.</span>{' '}
            <a href="https://x.com/next_gendev/status/2119335361554030899" target="_blank" rel="noopener noreferrer" className="ring-focus rounded-[4px] text-ink-2 underline decoration-[var(--line-strong)] underline-offset-[3px] transition-colors duration-150 hover:text-ink hover:decoration-ink">
              See the post
            </a>
          </p>
        </section>

        <section id="inside" aria-labelledby="inside-title" className="mx-auto mt-28 max-w-[1360px] scroll-mt-24 px-5 sm:mt-36 sm:px-6">
          <h2 id="inside-title" className={H2}>
            What else will you build?
            <span className="block text-quiet">Pick your product. Pro already has its screens.</span>
          </h2>
          <div className="mt-10 sm:mt-14">
            <Builds />
          </div>
        </section>

        <section id="questions" aria-labelledby="questions-title" className="mx-auto mt-28 grid max-w-[1360px] scroll-mt-24 gap-x-16 gap-y-10 px-5 sm:mt-36 sm:px-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)]">
          <h2 id="questions-title" className={H2}>
            Questions.
            <span className="block text-quiet">Before you buy.</span>
          </h2>
          <div>
            {FAQ.map(([q, a]) => (
              <details key={q} className="group/q shadow-[inset_0_1px_0_var(--line)] last:shadow-[inset_0_1px_0_var(--line),inset_0_-1px_0_var(--line)]">
                <summary className="ring-focus flex cursor-pointer list-none items-center justify-between gap-6 rounded-[6px] py-5 text-[17px] tracking-[-0.01em] text-ink transition-colors duration-150 hover:text-ink-2 active:text-ink-3 [&::-webkit-details-marker]:hidden">
                  {q}
                  <span aria-hidden className="relative size-3.5 shrink-0 text-ink-3">
                    <span className="absolute inset-x-0 top-1/2 h-[1.5px] -translate-y-1/2 rounded-full bg-current" />
                    <span className="absolute inset-y-0 left-1/2 w-[1.5px] -translate-x-1/2 rounded-full bg-current transition-transform duration-200 group-open/q:scale-y-0" />
                  </span>
                </summary>
                <p className="max-w-[620px] pb-6 text-[15px] leading-[1.6] text-ink-3">{a}</p>
              </details>
            ))}
          </div>
        </section>

        <section id="install" aria-labelledby="install-title" className="mx-auto mt-28 max-w-[1360px] scroll-mt-24 px-5 sm:mt-36 sm:px-6">
          <h2 id="install-title" className={H2}>
            Set up once.
            <span className="block text-quiet">Then just ask your agent.</span>
          </h2>
          <div className="mt-10 sm:mt-14">
            <Install />
          </div>
        </section>

        <section id="mcp" aria-labelledby="mcp-title" className="mx-auto mt-28 max-w-[1360px] scroll-mt-24 px-5 sm:mt-36 sm:px-6">
          <h2 id="mcp-title" className={H2}>
            Detent has an MCP server.
            <span className="block text-quiet">Your agent finds and installs it on its own.</span>
          </h2>
          <div className="mt-10 sm:mt-14">
            <Mcp />
          </div>
        </section>

        <section id="at-a-glance" aria-labelledby="glance-title" className="mx-auto mt-28 grid max-w-[1360px] scroll-mt-24 gap-x-16 gap-y-10 px-5 sm:mt-36 sm:px-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)]">
          <h2 id="glance-title" className={H2}>
            Detent Pro at a glance.
            <span className="block text-quiet">The price and the terms, in one place.</span>
          </h2>
          <dl className="divide-y divide-[var(--line)] rounded-[12px] bg-surface shadow-[var(--card-edge)]">
            {GLANCE.map(([t, d]) => (
              <div key={t} className="grid gap-1 px-5 py-4 sm:grid-cols-[150px_minmax(0,1fr)] sm:gap-6">
                <dt className="text-[13px] text-ink">{t}</dt>
                <dd className="text-[13.5px] leading-[1.6] text-ink-3">{d}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section className="mx-auto mt-28 flex max-w-[1360px] flex-col items-center px-5 pb-8 text-center sm:mt-40 sm:px-6">
          <h2 className={H2}>
            Ship the AI product this week.
            <span className="block text-quiet">One payment, yours for good.</span>
          </h2>
          <div className="mt-10 flex w-full justify-center">
            <BigBuy />
          </div>
          <BuyNote />
        </section>
      </BuyProvider>
      <Voices
        hideAt="footer, [aria-labelledby='quotes-title']"
        dodge="[data-dock-dodge]"
        peek={{
          at: '#install',
          who: 'adeline',
          text: 'The shadcn install and the MCP setup are a really smart move too.',
        }}
      />
    </SitePage>
  )
}
