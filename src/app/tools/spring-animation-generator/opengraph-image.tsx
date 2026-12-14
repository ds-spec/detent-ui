import { CONTENT_TYPE, OG, pageImage } from '@/site/og'

export const alt = 'Spring animation generator by Detent. Feel it, throw it, copy it.'
export const size = OG
export const contentType = CONTENT_TYPE

/* The tool's card for X and link previews: the name, then the promise in the quiet ink. */
export default async function Image() {
  return pageImage({ kicker: 'Free tool', title: 'Spring animation generator.', turn: 'Feel it, throw it, copy it.' })
}
