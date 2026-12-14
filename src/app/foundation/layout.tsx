import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import { Shell } from '@/site/foundation/Shell'

export const metadata: Metadata = {
  title: { default: 'Foundation', template: '%s · Foundation' },
  robots: { index: false, follow: false },
}

export default function FoundationLayout({ children }: { children: ReactNode }) {
  return <Shell>{children}</Shell>
}
