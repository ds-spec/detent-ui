import { CONTENT_TYPE, OG, pageImage } from '@/site/og'

export const alt = 'Guides to AI product UI, from Detent UI'
export const size = OG
export const contentType = CONTENT_TYPE

export default async function Image() {
  return pageImage({ kicker: 'Guides', title: 'Guides to AI product UI.', turn: 'The hard parts, in React.' })
}
