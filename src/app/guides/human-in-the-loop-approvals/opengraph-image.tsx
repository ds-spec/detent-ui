import { guide } from '@/catalog/guides'
import { CONTENT_TYPE, OG, pageImage } from '@/site/og'

const G = guide('/guides/human-in-the-loop-approvals')

export const alt = G.title
export const size = OG
export const contentType = CONTENT_TYPE

/* The guide's own card for X and link previews: its title, with the topic above it. */
export default async function Image() {
  return pageImage({ kicker: `Guide · ${G.topic}`, title: G.title, tag: `${G.minutes} min read` })
}
