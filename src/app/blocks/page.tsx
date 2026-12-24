import type { Metadata } from 'next'
import { Footer } from '@/site/Footer'
import { Header } from '@/site/Header'
import { Library } from '@/site/library/Library'
import { BLOCKS } from '@/catalog/blocks'
import { roughly } from '@/catalog/counts'
import { JsonLd, list, page } from '@/site/seo'

export const metadata: Metadata = page({
  title: `${roughly(BLOCKS.length)} React Blocks for AI Apps and SaaS`,
  description: `${roughly(BLOCKS.length)} shadcn blocks for React: AI agent chat, support inbox, evals, pricing, onboarding and more, built from Detent components and playing live. Drop one in and it fits.`,
  path: '/blocks',
})

export default function BlocksPage() {
  return (
    <>
      <Header />
      <JsonLd data={list('Detent React blocks', BLOCKS.map((b) => ({ name: b.name, path: `/blocks/${b.id}` })))} />
      <Library shelf="blocks" />
      <Footer />
    </>
  )
}
