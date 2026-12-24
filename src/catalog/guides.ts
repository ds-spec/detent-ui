/* Guides: long reads on one job each, newest first. The index at /guides, the sitemap and llms.txt read this list. */
import REGISTRY from './registry-stats.json'

export type Guide = {
  path: string
  title: string
  /** the card's name, short like Vercel's ('Agents', 'Sandbox') */
  short: string
  line: string
  /** what shows under the title in search and in the RSS feed: kept under 155 characters so Google doesn't cut it */
  description: string
  date: string
  iso: string
  /** when the guide was last checked and refreshed, if after it was published */
  updated?: { date: string; iso: string }
  topic: string
  minutes: number
  /** which drawn product moment the card shows (see app/guides/Art.tsx) */
  art: 'approvals' | 'blocks' | 'comparison' | 'migrate' | 'alternatives' | 'copilot' | 'kits' | 'stats' | 'diffs' | 'versions' | 'agents'
  /** component pages that link here, with the question the guide answers for them */
  pieces?: string[]
  ask?: string
}

export const GUIDES: Guide[] = [
  {
    path: '/guides/ai-tool-call-ui',
    title: 'AI Tool Call UI in React: Every State, With Live Examples (2026)',
    short: 'Tool call UI',
    line: 'How to show the tools an AI agent calls: every state from streaming input to error, slow calls, retries and runs with twenty calls.',
    description: 'Show an AI agent’s tool calls in React: the seven AI SDK states, folded inputs and outputs, slow calls, errors and retries, MCP tools. Live examples.',
    date: 'Dec 22, 2026',
    iso: '2026-12-22',
    topic: 'AI agents',
    minutes: 7,
    art: 'agents',
    pieces: ['tool-call'],
    ask: 'Showing the tools your agent calls?',
  },
  {
    path: '/guides/shadcnblocks-alternatives',
    title: 'Shadcnblocks Alternatives (2026): 7 shadcn/ui Block Libraries Compared',
    short: 'shadcnblocks alternatives',
    line: 'Seven libraries to weigh against shadcnblocks, free and paid: what each costs, how it differs, and who it suits.',
    description: 'shadcn.io, shadcn studio, Aceternity UI Pro, Magic UI Pro, Tailark, shadcn/ui blocks and Detent vs shadcnblocks: price, licence, catalog, fit.',
    date: 'Dec 21, 2026',
    iso: '2026-12-21',
    topic: 'Comparisons',
    minutes: 6,
    art: 'blocks',
  },
  {
    path: '/guides/shadcn-registry-statistics',
    title: `shadcn Registry Statistics 2026: ${REGISTRY.total} Registries Analyzed`,
    short: 'shadcn registry statistics',
    line: 'How many shadcn registries there are, how fast new ones arrive, how many stay up, and how many are built for AI, counted from the official index.',
    description: `${REGISTRY.total} registries in the official shadcn index: about ${REGISTRY.addedPerMonth} new a month, ${Math.round((REGISTRY.healthy / REGISTRY.total) * 100)}% healthy, a median of ${REGISTRY.itemsMedian} items, and how many are built for AI.`,
    date: 'Dec 19, 2026',
    iso: '2026-12-19',
    topic: 'Research',
    minutes: 4,
    art: 'stats',
  },
  {
    path: '/guides/ai-agent-ui-kits',
    title: 'Best AI Agent UI Kits for React (2026): 8 Compared',
    short: 'AI agent UI kits',
    line: 'Eight kits for the screens of an AI agent product, past the chat box: what each costs, which agent screens it covers, and who it suits.',
    description: 'Candor UI, Pasta UI, HextaUI, Charcoal UI, HeroUI Pro, Shadcnblocks, Shadcnspace and Detent compared: price, free tier, agent screens and fit.',
    date: 'Dec 19, 2026',
    iso: '2026-12-19',
    topic: 'Comparisons',
    minutes: 7,
    art: 'kits',
    pieces: ['tool-call', 'trace'],
    ask: 'Choosing a UI kit for your agent product?',
  },
  {
    path: '/guides/copilotkit-alternatives',
    title: 'CopilotKit Alternatives (2026): 6 Agent UI Libraries Compared',
    short: 'CopilotKit alternatives',
    line: 'Six ways to put an agent in front of users in React, which agent backends each one speaks, what it costs, and which to pick.',
    description: 'assistant-ui, shadcn/ui AI Elements, LangGraph useStream, OpenAI ChatKit, Thesys and Detent compared: agent backends, licence, price and fit.',
    date: 'Dec 19, 2026',
    iso: '2026-12-19',
    topic: 'Comparisons',
    minutes: 6,
    art: 'copilot',
    pieces: ['agent-status'],
    ask: 'Choosing what connects your agent to the UI?',
  },
  {
    path: '/guides/ai-agent-approval-ui',
    title: 'AI Agent Approval UI: When to Ask and What to Show (2026)',
    short: 'Approval UI',
    line: 'When an agent should stop and ask, what the request should say, and how budgets let small actions through.',
    description: 'Design the approval step of an AI agent: ask in proportion to risk, what a request shows, spending limits, an approval inbox. Live React examples.',
    date: 'Dec 15, 2026',
    iso: '2026-12-15',
    topic: 'AI agents',
    minutes: 6,
    art: 'approvals',
    pieces: ['agent-wallet'],
    ask: 'Letting an agent spend within a budget?',
  },
  {
    path: '/guides/ai-agent-ui',
    title: 'AI Agent UI Design: 8 Patterns, With Live Examples (2026)',
    short: 'AI agent UI patterns',
    line: 'What a person needs from an agent that does real work: status, tool calls, approvals, review, sources and cost, each working on the page.',
    description: 'AI agent UI design patterns with live React examples: agent status, tool calls, approvals, diff review, citations and cost, plus the AI SDK code for each.',
    date: 'Dec 14, 2026',
    iso: '2026-12-14',
    topic: 'AI agents',
    minutes: 9,
    art: 'agents',
    pieces: ['agent-status', 'tool-call', 'citation'],
    ask: 'Designing the rest of an agent’s interface?',
  },
  {
    path: '/guides/ai-sdk-7-migration',
    title: 'AI SDK 7 Migration for Chat Apps: Upgrade From AI SDK 6 or 5 (2026)',
    short: 'Upgrading to AI SDK 7',
    line: 'What changes in your chat route and useChat code, the codemods that do most of it, and the three things they miss.',
    description: 'AI SDK 5 support ends Dec 31, 2026. Upgrade a chat app to AI SDK 7: the route changes, useChat, saved chats, usage numbers and the codemods.',
    date: 'Dec 14, 2026',
    iso: '2026-12-14',
    topic: 'AI SDK',
    minutes: 6,
    updated: { date: 'Dec 15, 2026', iso: '2026-12-15' },
    art: 'versions',
    ask: 'Upgrading your chat app to AI SDK 7?',
  },
  {
    path: '/guides/react-diff-viewer',
    title: 'React Diff Viewer: 7 Libraries Compared for React 19 (2026)',
    short: 'React diff viewers',
    line: 'Seven ways to show a diff in React, which still install on React 19, and how to review a change an AI wrote.',
    description: 'react-diff-viewer is unmaintained. Seven alternatives compared, react-diff-viewer-continued included: React 19 support, input, speed, and which to pick.',
    date: 'Dec 7, 2026',
    iso: '2026-12-07',
    topic: 'Comparisons',
    minutes: 8,
    art: 'diffs',
    pieces: ['diff'],
    ask: 'Comparing it with other diff viewers?',
  },
  {
    path: '/guides/ai-elements-alternatives',
    title: 'AI Elements Alternatives (2026): 8 AI Chat UI Libraries Compared',
    short: 'AI Elements alternatives',
    line: 'Eight libraries for AI chat UI in React, what each one covers, what it costs, and which to pick.',
    description: 'shadcn/ui, assistant-ui, prompt-kit, CopilotKit, ElevenLabs UI, HextaUI, chatcn and Detent compared: price, licence and AI SDK support.',
    date: 'Dec 4, 2026',
    iso: '2026-12-04',
    updated: { date: 'Dec 14, 2026', iso: '2026-12-14' },
    topic: 'Comparisons',
    minutes: 6,
    art: 'alternatives',
    pieces: ['prompt', 'prompt-tray', 'voicenote'],
    ask: 'Choosing a chat UI library for React?',
  },
  {
    path: '/guides/ai-elements-deprecated',
    title: 'AI Elements Deprecated: How to Migrate to shadcn/ui, File by File',
    short: 'After AI Elements',
    line: 'Vercel’s AI Elements moves to shadcn/ui. What keeps working, what has no replacement, and what to use instead.',
    description: 'AI Elements moved to shadcn/ui. How to migrate file by file, what keeps working, the 23 files not rebuilt, and what to use instead.',
    date: 'Dec 2, 2026',
    iso: '2026-12-02',
    updated: { date: 'Dec 13, 2026', iso: '2026-12-13' },
    topic: 'AI SDK',
    minutes: 4,
    art: 'migrate',
    pieces: ['agent-canvas'],
    ask: 'Replacing the AI Elements canvas or artifact?',
  },
  {
    path: '/guides/human-in-the-loop-approvals',
    title: 'Human-in-the-Loop UI for AI Agents in React (AI SDK 7)',
    short: 'Agents that ask first',
    line: 'Make an agent ask before it refunds, sends or deletes anything.',
    description: 'Make an AI agent ask before it refunds, sends or deletes: AI SDK 7 toolApproval, and the React components that draw the request, compared. With a demo.',
    date: 'Nov 30, 2026',
    iso: '2026-11-30',
    updated: { date: 'Dec 18, 2026', iso: '2026-12-18' },
    topic: 'AI agents',
    minutes: 3,
    art: 'approvals',
    pieces: ['agent-wallet', 'trace'],
    ask: 'Making an agent ask before it acts?',
  },
  {
    path: '/premium-shadcn-components',
    title: '7 Best Premium shadcn/ui Libraries (2026): Pro Components and Blocks Compared',
    short: 'Premium libraries, compared',
    line: 'Seven libraries side by side, with price, licence and where each falls short.',
    description: 'Seven libraries of premium shadcn components, side by side: price, licence, updates, size and where each falls short.',
    date: 'Nov 22, 2026',
    iso: '2026-11-22',
    topic: 'Comparisons',
    minutes: 12,
    art: 'comparison',
  },
]

export const guide = (path: string) => GUIDES.find((g) => g.path === path)!
