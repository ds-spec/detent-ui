export const BUILDING = [
  { id: 'agent', label: 'AI agent product', says: 'Building an AI agent product' },
  { id: 'saas', label: 'SaaS dashboard', says: 'Building a SaaS dashboard' },
  { id: 'agency', label: 'Client project', says: 'Building for a client' },
  { id: 'other', label: 'Other', says: 'Building something else' },
] as const

export const SOURCES = [
  { id: 'x', label: 'X' },
  { id: 'google', label: 'Google' },
  { id: 'newsletter', label: 'Newsletter' },
  { id: 'github', label: 'GitHub' },
  { id: 'friend', label: 'A friend' },
  { id: 'other', label: 'Other' },
] as const

export type Building = (typeof BUILDING)[number]['id']
export type Source = (typeof SOURCES)[number]['id']
export type Start = 'agent' | 'saas' | 'agency'

export type FirstInstall = { id: string; name: string; what: string; command: string; prompt: string; href: string }
export type Firsts = Record<Start, FirstInstall>

export type Onboarding = { building: Building | null; source: Source | 'skipped' | null; buildingNote?: string | null; sourceNote?: string | null; startedAt: number; doneAt: number | null }

export const isBuilding = (value: unknown): value is Building => BUILDING.some((b) => b.id === value)
export const isSource = (value: unknown): value is Source | 'skipped' => value === 'skipped' || SOURCES.some((s) => s.id === value)
export const startFor = (building: Building | null): Start => (building === 'saas' || building === 'agency' ? building : 'agent')
export const NOTE_MAX = 80
export const cleanNote = (value: unknown) => String(value ?? '').replace(/\s+/g, ' ').trim().slice(0, NOTE_MAX)
export const buildingSays = (id: Building | null, note?: string | null) => (id === 'other' && note ? `Building ${note}` : (BUILDING.find((b) => b.id === id)?.says ?? null))
export const sourceSays = (id: Onboarding['source'], note?: string | null) => {
  if (id === 'other' && note) return `Found via ${note}`
  const found = SOURCES.find((s) => s.id === id)
  return found ? `Found via ${found.id === 'friend' ? 'a friend' : found.id === 'other' ? 'somewhere else' : found.label}` : null
}

export const WELCOME_FROM = Date.UTC(2026, 11, 11)
