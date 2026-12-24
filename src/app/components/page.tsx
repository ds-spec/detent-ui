import type { Metadata } from 'next'
import { Library } from '@/site/library/Library'
import { ENTRIES } from '@/catalog/meta'
import { roughly } from '@/catalog/counts'
import { FREE_COUNT, JsonLd, list, page } from '@/site/seo'

export const metadata: Metadata = page({
  title: `${roughly(ENTRIES.length)} React Components for shadcn (${new Date().getFullYear()})`,
  description: `${roughly(ENTRIES.length)} React components for shadcn: AI chat, agent traces, charts and inputs, ${roughly(FREE_COUNT)} free under MIT. Every one runs live here; open one for its code and props.`,
  path: '/components',
})

export default function ComponentsPage() {
  return (
    <>
      <JsonLd data={list('Detent React components', ENTRIES.map((e) => ({ name: e.name, path: `/components/${e.id}` })))} />
      <Library shelf="components" />
    </>
  )
}
