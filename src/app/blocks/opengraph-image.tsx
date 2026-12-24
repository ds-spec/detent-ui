import { BLOCKS } from '@/catalog/blocks'
import { roughly } from '@/catalog/counts'
import { CONTENT_TYPE, OG, pageImage } from '@/site/og'

export const alt = 'Detent blocks: whole screens, already working.'
export const size = OG
export const contentType = CONTENT_TYPE

export default async function Image() {
  return pageImage({
    kicker: `${roughly(BLOCKS.length)} blocks`,
    title: 'Whole screens,',
    turn: 'already working.',
    tag: 'Pro',
  })
}
