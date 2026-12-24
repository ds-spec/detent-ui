import { BLOCKS } from './blocks'
import { ENTRIES } from './meta'
import { PRO_COMPONENTS, isProBlock } from './pro'
import { TEMPLATES } from './templates'

/* Every piece count Detent shows, worked out once from the catalog. Pages, metadata, llms.txt and the README
   (through scripts/sync-counts.mjs) all read these, so adding or moving a piece changes the number everywhere. */
const freeBlocks = BLOCKS.filter((b) => !isProBlock(b.id)).length

export const COUNTS = {
  components: ENTRIES.length,
  free: ENTRIES.length - PRO_COMPONENTS.length,
  proComponents: PRO_COMPONENTS.length,
  blocks: BLOCKS.length,
  freeBlocks,
  proBlocks: BLOCKS.length - freeBlocks,
  templates: TEMPLATES.length,
} as const

const WORDS = ['no', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve']

/** A count as copy writes it: words up to twelve, digits after. */
export const numberWord = (n: number) => WORDS[n] ?? String(n)

/** A count for text that other sites copy (hero, summary, FAQ): rounded down with a plus, so a copy stays true as
    the catalog grows. 49 → "45+", 22 → "20+", 25 → "25+", 120 → "100+". Under ten stays exact. Prices, plan pages
    and structured fields keep the exact count. */
export const roughly = (n: number) => {
  if (n < 10) return String(n)
  const step = n < 50 ? 5 : n < 100 ? 10 : 50
  return `${Math.floor(n / step) * step}+`
}

export const capitalise =(s: string) => s.charAt(0).toUpperCase() + s.slice(1)

/** "both templates" while there are two, "the template" for one, "all three templates" after. */
export const allTemplates = (n: number = COUNTS.templates) => (n === 1 ? 'the template' : n === 2 ? 'both templates' : `all ${numberWord(n)} templates`)
