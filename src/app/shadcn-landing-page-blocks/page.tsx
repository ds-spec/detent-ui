import type { Metadata } from 'next'
import { searchTitle, topic } from '@/catalog/topics'
import { page } from '@/site/seo'
import { TopicPage } from '@/site/topic/Topic'

const T = topic('/shadcn-landing-page-blocks')

export const metadata: Metadata = page({ title: searchTitle(T), absolute: true, description: T.description, path: T.path })

export default function Page() {
  return <TopicPage t={T} />
}
