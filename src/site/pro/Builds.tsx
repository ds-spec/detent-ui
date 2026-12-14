'use client'

import { useState } from 'react'
import type { ComponentType } from 'react'
import Link from 'next/link'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { BLOCK_VIEWS, TemplateBody } from '@pro'
import { useTheme } from '@/lab/lib/hooks'
import { Piece as Demo } from '@/site/home/long/Home'
import { TemplateFrame } from '@/site/templates/Frame'
import { Segmented } from '@/ui/Choice'
import { buttonLook } from '@/ui/look'
import { BLEED, Stage, Wash, Window } from './Product'

/* After Harbor: "what else will you build?" Pick a kind of AI product and the window becomes that product, running live on
   its main Pro screen. Breadth shown as products, one at a time, not as a catalogue. */

type Kind = 'blocks' | 'components' | 'templates'
type Screen = { id: string; kind: Kind; nav: string; name: string }
type Product = { id: string; label: string; name: string; line: string; screen: Screen }

const PRODUCTS: Product[] = [
  {
    id: 'coding',
    label: 'Coding agent',
    name: 'Forge',
    line: 'An agent that takes a task to a merged pull request.',
    screen: { id: 'task-to-merge', kind: 'blocks', nav: 'Tasks', name: 'Task to merge' },
  },
  {
    id: 'analytics',
    label: 'Analytics',
    name: 'Ledger',
    line: 'Ask your data a question and get a chart that answers it.',
    screen: { id: 'askchart', kind: 'components', nav: 'Ask', name: 'Ask your data' },
  },
  {
    id: 'voice',
    label: 'Voice assistant',
    name: 'Echo',
    line: 'A voice agent that takes the call and does the work.',
    screen: { id: 'voice-mode', kind: 'blocks', nav: 'Calls', name: 'Voice mode' },
  },
  {
    id: 'launch',
    label: 'Launch page',
    name: 'Dusk',
    line: 'The website that sells your agent, with the product working in it.',
    screen: { id: 'dusk', kind: 'templates', nav: 'Home', name: 'Dusk template' },
  },
  {
    id: 'workspace',
    label: 'AI workspace',
    name: 'Detent',
    line: 'A whole AI workspace app: chat, runs, approvals. Rename it and ship.',
    screen: { id: 'detent', kind: 'templates', nav: 'Workspace', name: 'Detent template' },
  },
]

const href = (s: Screen) => `/${s.kind}/${s.id}`

export function Builds() {
  const reduce = useReducedMotion()
  const [pid, setPid] = useState(PRODUCTS[0].id)
  const product = PRODUCTS.find((p) => p.id === pid) ?? PRODUCTS[0]
  const screen = product.screen
  const fade = { duration: reduce ? 0 : 0.26, ease: [0.2, 0, 0, 1] as const }

  return (
    <div>
      <div className="-mx-5 overflow-x-auto px-5 [scrollbar-width:none] sm:mx-0 sm:px-0 [&>*]:w-max">
        <Segmented
          label="Kind of AI product"
          value={pid}
          onChange={setPid}
          options={PRODUCTS.map((p) => ({ value: p.id, label: <span className="whitespace-nowrap">{p.label}</span> }))}
        />
      </div>

      <Wash
        className="mt-6 h-[620px] sm:h-[clamp(600px,calc(100svh-160px),760px)]"
        label={
          <AnimatePresence initial={false} mode="wait">
            <motion.span key={product.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={fade} className="block max-w-[calc(100vw-130px)] truncate sm:max-w-[min(760px,calc(100vw-380px))]">
              <span className="text-ink">{product.name}</span> <span className="text-ink-3">· {product.line}</span>
            </motion.span>
          </AnimatePresence>
        }
      >
        <Link href={href(screen)} aria-label={`Open ${screen.name}`} {...buttonLook({ variant: 'secondary', size: 'sm', extra: 'absolute right-4 top-3 sm:right-6 sm:top-5' })}>
          Open<span className="hidden sm:inline"> {screen.name}</span>
        </Link>
        <Window url={`${product.name.toLowerCase()}.app/${screen.nav.toLowerCase()}`} className="left-3 right-3 top-12 sm:left-10 sm:right-10 sm:top-16" style={{ bottom: -BLEED }}>
          <AnimatePresence initial={false} mode="popLayout">
            <motion.div key={product.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={fade} className="absolute inset-0" style={{ bottom: BLEED }}>
              <Live screen={screen} />
            </motion.div>
          </AnimatePresence>
        </Window>
      </Wash>
    </div>
  )
}

/** The screen itself, running: whole screens and templates fitted to the pane, components at their own size in the middle of it. */
function Live({ screen }: { screen: Screen }) {
  if (screen.kind === 'components') return <Demo id={screen.id} max={1} />
  if (screen.kind === 'templates') return <Template id={screen.id} />
  const View = BLOCK_VIEWS[screen.id as keyof typeof BLOCK_VIEWS] as ComponentType | undefined
  return View ? (
    <Stage fit={[1000, 640]} native={600}>
      <View />
    </Stage>
  ) : null
}

function Template({ id }: { id: string }) {
  const theme = useTheme()
  return (
    <Stage fit={[1280, 820]}>
      <TemplateFrame>
        <div data-template-scroller className="h-full overflow-hidden">
          <TemplateBody id={id} theme={theme} />
        </div>
      </TemplateFrame>
    </Stage>
  )
}
