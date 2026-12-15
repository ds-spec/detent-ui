import { CONTENT_TYPE, OG, pageImage } from '@/site/og'

const TITLE = 'CopilotKit vs Detent: Agent Framework or UI Library? (2026)'

export const alt = TITLE
export const size = OG
export const contentType = CONTENT_TYPE

/* The comparison's card for X and link previews. */
export default async function Image() {
  return pageImage({ kicker: 'Comparison', title: TITLE, tag: 'Checked Dec 15, 2026' })
}
