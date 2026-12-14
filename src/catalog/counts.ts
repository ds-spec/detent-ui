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

export const capitalise = (s: string) => s.charAt(0).toUpperCase() + s.slice(1)

/** "both templates" while there are two, "the template" for one, "all three templates" after. */
export const allTemplates = (n: number = COUNTS.templates) => (n === 1 ? 'the template' : n === 2 ? 'both templates' : `all ${numberWord(n)} templates`)
