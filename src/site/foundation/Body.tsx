'use client'

import { BODIES } from './Pages'

export function Body({ slug }: { slug: string }) {
  const B = BODIES[slug]
  return B ? <B /> : null
}
