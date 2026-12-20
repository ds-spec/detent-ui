import registry from '@pro-registry'
import { SITE } from './pro'
import type { RegistryItem } from './registry'
import { BY_LINK } from './unlisted'

type Stored = Omit<RegistryItem, 'files'> & { files?: (Omit<RegistryItem['files'][number], 'content'> & { content?: string; shared?: number })[] }

const { items, shared = [] } = registry as unknown as { items: Record<string, Stored>; shared?: string[] }

export const hasProItems = () => Object.keys(items).length > 0

/* The whole Pro registry without file contents, the shape the free /r/registry.json has. shadcn's view, search and
   MCP server fetch it as @detent-pro/registry to list and search what Pro has. */
export function proIndex() {
  return {
    $schema: 'https://ui.shadcn.com/schema/registry.json',
    name: 'detent-pro',
    homepage: SITE,
    items: Object.values(items)
      .filter((it) => !BY_LINK.has(it.name))
      .map(({ files, ...rest }) => ({ ...rest, files: (files ?? []).map(({ path, type, target }) => ({ path, type, target })) })),
  }
}

export function proItemByName(name: string): RegistryItem | null {
  const item = Object.hasOwn(items, name) ? items[name] : undefined
  if (!item) return null
  const files = item.files?.map(({ shared: at, content, ...file }) => ({ ...file, content: at === undefined ? (content ?? '') : shared[at] }))
  return { ...item, files } as RegistryItem
}
