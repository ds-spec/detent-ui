'use client'

import { useRef } from 'react'
import type { ReactNode } from 'react'
import Link from 'next/link'
import { motion, useInView, useReducedMotion } from 'motion/react'
import { CopyPrompt } from '@/app/docs/CopyPrompt'
import { proSetupPrompt } from '@/catalog/prompts'
import { ArrowRight, Check } from '@/lab/icons'
import { buttonLook } from '@/ui/look'
import { BLEED, Wash, Window } from './Product'

/* Agent first: one prompt connects Pro, then you ask for what you're building. The steps on the left; on the right, what
   actually happens in your coding agent, in the same wash and window as Harbor. The CLI stays for people who type it. */

const STEPS: { title: string; line: ReactNode; act?: ReactNode }[] = [
  {
    title: 'Make a key',
    line: 'Sign in with the email you bought with, and generate one.',
    act: (
      <Link href="/account" {...buttonLook({ variant: 'ghost', size: 'sm', trail: true, extra: 'group/k -ml-2.5' })}>
        Open your account
        <ArrowRight size={12} className="transition-transform duration-150 group-hover/k:translate-x-0.5" />
      </Link>
    ),
  },
  {
    title: 'Paste one prompt',
    line: 'Give it to Claude Code, Cursor or Codex. It connects the registry and asks you for the key.',
    act: <CopyPrompt prompt={proSetupPrompt()} />,
  },
  {
    title: 'Ask for what you’re building',
    line: (
      <>
        Your agent picks the pieces, installs them and puts them in place. Or run <code className="font-mono text-[13px] text-ink-2">npx shadcn add @detent-pro/glyph</code> yourself.
      </>
    ),
  },
]

type Turn = { who: 'you' | 'agent'; say?: ReactNode; did?: ReactNode[] }

const TURNS: Turn[] = [
  { who: 'you', say: proSetupPrompt() },
  {
    who: 'agent',
    did: [
      <>Read the Detent Pro setup</>,
      <>
        Added the <Code>@detent-pro</Code> registry to <Code>components.json</Code>
      </>,
      <>
        Saved your key to <Code>.env.local</Code>, never printed
      </>,
    ],
    say: 'Pro is connected. What are you building?',
  },
  { who: 'you', say: 'Add a pricing page with Detent.' },
  {
    who: 'agent',
    did: [
      <>
        Installed <Code>@detent-pro/pricing</Code>
      </>,
      <>
        Placed it at <Code>app/pricing/page.tsx</Code> with your plans
      </>,
    ],
    say: 'Your pricing page is at /pricing, with loading, empty and error states, in light and dark.',
  },
]

function Code({ children }: { children: ReactNode }) {
  return <code className="rounded-[4px] bg-[color-mix(in_srgb,var(--ink)_6%,transparent)] px-1 py-px font-mono text-[12px] text-ink-2">{children}</code>
}

export function Install() {
  return (
    <div className="grid gap-x-14 gap-y-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]">
      <div>
        <ol>
          {STEPS.map((s, i) => (
            <li key={s.title} className="relative flex gap-5 pb-9 last:pb-0">
              {/* The thread from this step's number down to the next one. */}
              {i < STEPS.length - 1 && <span aria-hidden className="absolute bottom-0 left-[13px] top-8 w-px bg-[var(--line-strong)]" />}
              <span className="tnum grid size-[27px] shrink-0 place-items-center rounded-full text-[12px] text-ink-2 shadow-[inset_0_0_0_1px_var(--line-strong)]">{i + 1}</span>
              <div className="min-w-0 pt-[3px]">
                <p className="text-[17px] tracking-[-0.015em] text-ink">{s.title}</p>
                <p className="mt-1.5 max-w-[420px] text-[14px] leading-[1.6] text-ink-3">{s.line}</p>
                {s.act && <div className="mt-3.5">{s.act}</div>}
              </div>
            </li>
          ))}
        </ol>
        <Link href="/docs#pro" {...buttonLook({ variant: 'ghost', size: 'md', trail: true, extra: 'group/go mt-8 -ml-3' })}>
          Full setup, step by step
          <ArrowRight size={13} className="transition-transform duration-150 group-hover/go:translate-x-0.5" />
        </Link>
      </div>

      <Session />
    </div>
  )
}

/** What happens in your agent, as it would read there: your two messages, and what it did, each step ticked. */
function Session() {
  const reduce = useReducedMotion()
  const box = useRef<HTMLDivElement>(null)
  const seen = useInView(box, { once: true, margin: '-20% 0px' })
  const show = reduce || seen
  return (
    <div ref={box}>
      <Wash label={<span>In your coding agent</span>} className="h-[700px] sm:h-[540px]">
        <Window url="~/your-app" className="left-3 right-3 top-11 sm:left-8 sm:right-8 sm:top-16" style={{ bottom: -BLEED }}>
          <div className="absolute inset-0 overflow-hidden px-5 pt-5 sm:px-7 sm:pt-6" style={{ bottom: BLEED }}>
            <ol className="grid gap-5">
              {TURNS.map((t, i) => (
                <motion.li
                  key={i}
                  initial={false}
                  animate={show ? { opacity: 1, y: 0 } : { opacity: 0, y: 8 }}
                  transition={{ duration: reduce ? 0 : 0.32, delay: reduce ? 0 : 0.15 + i * 0.55, ease: [0.2, 0, 0, 1] }}
                  className={t.who === 'you' ? 'flex justify-end' : ''}
                >
                  {t.who === 'you' ? (
                    <p className="max-w-[86%] rounded-[8px] bg-[color-mix(in_srgb,var(--ink)_5%,transparent)] px-3.5 py-2.5 text-[13px] leading-[1.55] text-ink">{t.say}</p>
                  ) : (
                    <div className="max-w-[92%]">
                      <ul className="grid gap-1.5">
                        {t.did?.map((d, j) => (
                          <li key={j} className="flex items-start gap-2.5 text-[13px] leading-[1.5] text-ink-2">
                            <span className="mt-[3px] grid size-3.5 shrink-0 place-items-center text-[var(--ok)]">
                              <Check size={13} strokeWidth={2.4} />
                            </span>
                            <span className="min-w-0">{d}</span>
                          </li>
                        ))}
                      </ul>
                      {t.say && <p className="mt-2.5 text-[13px] leading-[1.55] text-ink">{t.say}</p>}
                    </div>
                  )}
                </motion.li>
              ))}
            </ol>
          </div>
        </Window>
      </Wash>
    </div>
  )
}
