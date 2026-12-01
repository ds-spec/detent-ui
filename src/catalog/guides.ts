/* Guides: long reads on one job each, newest first. The index at /guides, the sitemap and llms.txt read this list. */

export type Guide = {
  path: string
  title: string
  /** the card's name, short like Vercel's ('Agents', 'Sandbox') */
  short: string
  line: string
  date: string
  iso: string
  topic: string
  minutes: number
  /** which drawn product moment the card shows (see app/guides/Art.tsx) */
  art: 'approvals' | 'comparison'
}

export const GUIDES: Guide[] = [
  {
    path: '/guides/human-in-the-loop-approvals',
    title: 'Human-in-the-Loop Approvals for AI Agents in React (AI SDK)',
    short: 'Agents that ask first',
    line: 'Make an agent ask before it refunds, sends or deletes anything.',
    date: 'Nov 30, 2026',
    iso: '2026-11-30',
    topic: 'AI agents',
    minutes: 3,
    art: 'approvals',
  },
  {
    path: '/premium-shadcn-components',
    title: 'Best Premium shadcn/ui Component Libraries (2026), Compared',
    short: 'Premium libraries, compared',
    line: 'Seven libraries side by side, with price, licence and where each falls short.',
    date: 'Nov 22, 2026',
    iso: '2026-11-22',
    topic: 'Comparisons',
    minutes: 12,
    art: 'comparison',
  },
]

export const guide = (path: string) => GUIDES.find((g) => g.path === path)!
