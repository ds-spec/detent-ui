export const LICENSOR = process.env.NEXT_PUBLIC_LICENSOR ?? 'Detent'

export const CONTACT = process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? 'hello@detentui.com'

export const REFUND_DAYS = 14

export const TRIAL_INSTALLS = 5

export const EARLY_TRIAL = { installs: 10, before: Date.parse('2026-11-12T00:00:00+05:30') }

export const trialFor = (since: number) => (since < EARLY_TRIAL.before ? EARLY_TRIAL.installs : TRIAL_INSTALLS)

export const UPDATED = '2026-11-02'

export const REFUND_RULE_UPDATED = '2026-11-17'

export const updated = (on = UPDATED) => new Date(`${on}T00:00:00`).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })

/** update: the release changes pieces that shipped earlier, so it doesn't make them New (see fresh.ts). */
export type Release = { date: string; name: string; title: string; line: string; update?: boolean; items: { label: string; href?: string; pro?: boolean }[] }

export const RELEASES: Release[] = [
  {
    date: '2026-12-10',
    name: 'Pinned states',
    update: true,
    title: 'Open a screen on the moment you need',
    line: 'Add ?state= to a block’s link and its demo opens frozen on one moment: running, waiting for approval, done or failed. You don’t have to wait for the story to get there. Chips under the demo switch between states, and Approve, Deny and Retry still work from each one. The prompt box menus now work from the keyboard too.',
    items: [
      { label: 'Agent chat', href: '/blocks/agent-chat', pro: true },
      { label: 'Task to merge', href: '/blocks/task-to-merge', pro: true },
      { label: 'Evals', href: '/blocks/evals', pro: true },
      { label: 'Agent workspace template', href: '/templates/detent', pro: true },
    ],
  },
  {
    date: '2026-12-10',
    name: 'Voice session',
    title: 'A live-call screen for voice agents',
    line: 'Voice session shows whether your agent is hearing, thinking, talking or waiting on the caller. Words settle in place as speech is revised, a barge-in leaves the unsaid words as ghosts, silence drains the field and then ends the call, tools fold into one card with an honest Undo, and a handoff shows what the person will see. Every state pins with ?state=, and an adapter connects it to your voice stream.',
    items: [
      { label: 'Voice session', href: '/blocks/voice-session', pro: true },
    ],
  },
  {
    date: '2026-12-08',
    name: 'Agent circuit and Workflow',
    title: 'A run drawn as a circuit, and a workflow you build and run',
    line: 'Agent circuit draws one agent run as a technical drawing, with each step a part and each handoff a wire. Workflow canvas lets someone build a support workflow from steps and run it in place.',
    items: [
      { label: 'Agent circuit', href: '/components/agent-circuit', pro: true },
      { label: 'Workflow canvas', href: '/blocks/workflow', pro: true },
    ],
  },
  {
    date: '2026-12-05',
    name: 'Prompt tray and MCP',
    title: 'Prompt tray, and Detent inside your coding agent',
    line: 'Prompt tray is an agent composer. Files sit as pills on a tray above the words, a long paste folds into one pill, and a + menu sets the mode. Your shadcn .dark class turns it dark. Detent also has its own MCP server at detentui.com/mcp, so Claude Code, Cursor and others can find a piece, read how to use it and install it without leaving the editor.',
    items: [
      { label: 'Prompt tray', href: '/components/prompt-tray' },
      { label: 'MCP server', href: '/docs' },
    ],
  },
  {
    date: '2026-11-27',
    name: 'Agent dashboard and screens',
    title: 'Runs, spend and the queue that needs a person',
    line: 'Agent dashboard puts runs, logs and spend for your agents in one block, and an AI SDK recorder fills it from real runs. Seven more screens join the Agent starter: the queue of what needs a person, a day of runs with their traces, usage against the budget, billing as one timeline, agent setup, a model playground and the knowledge an agent reads. Incident puts a broken metric, its cause and the fix on one page.',
    items: [
      { label: 'Agent dashboard', href: '/blocks/agent-dashboard', pro: true },
      { label: 'Incident', href: '/blocks/incident', pro: true },
    ],
  },
  {
    date: '2026-11-19',
    name: 'Page plans and Dusk',
    title: 'Page plans for coding agents, and a landing page template',
    line: 'Pro now carries page plans: tell your agent what you’re building and it gets a brief with the pieces to use, the order to build in and the look to keep. Dusk is a landing page template for a security product, and it follows your site’s light and dark. Agent wallet shows an AI agent’s budget with merchant rules and receipts that say why. Support chat is a help widget that answers from your docs. And three free pieces: an AI calendar you add to by typing, Buddy, a small face for an AI with moods, and Vault, a deposit card.',
    items: [
      { label: 'Dusk', href: '/templates/dusk', pro: true },
      { label: 'Agent wallet', href: '/components/agent-wallet', pro: true },
      { label: 'Support chat', href: '/components/support-chat', pro: true },
      { label: 'AI calendar', href: '/components/week' },
      { label: 'Buddy', href: '/components/buddy' },
      { label: 'Vault', href: '/components/vault' },
    ],
  },
  {
    date: '2026-11-11',
    name: 'Ask your data',
    title: 'Ask your data, and the answer is the chart',
    line: 'Ask your data was rebuilt from real product references. The answer becomes the title, the chart sits in a well with one big number, and picking a series redraws only that one. Agent canvas lets someone set something up by asking an agent and watch it get written. MCP install is the install card for an MCP server, with real per-editor config. Shift and Live list join the free library.',
    items: [
      { label: 'Ask your data', href: '/components/askchart', pro: true },
      { label: 'Agent canvas', href: '/components/agent-canvas', pro: true },
      { label: 'MCP install', href: '/components/mcp', pro: true },
      { label: 'Shift', href: '/components/shift' },
      { label: 'Live list', href: '/components/livelist' },
    ],
  },
  {
    date: '2026-11-08',
    name: 'Glyph art, globe and emoji',
    title: 'Glyph art, Hello globe and Emoji picker',
    line: 'Glyph art draws any icon or word in characters. Hello globe picks a language on a globe written in its own scripts. Emoji picker is a field of emoji you can fling, search and drop into a message. Task to merge now reads like a pull request, with the issue and one unbroken thread of activity. Settings has every page working, and Phrase is settings that read as a sentence.',
    items: [
      { label: 'Glyph art', href: '/components/glyph', pro: true },
      { label: 'Hello globe', href: '/components/hello', pro: true },
      { label: 'Emoji picker', href: '/components/emoji', pro: true },
      { label: 'Task to merge', href: '/blocks/task-to-merge', pro: true },
      { label: 'Settings', href: '/blocks/settings', pro: true },
      { label: 'Phrase', href: '/components/phrase' },
    ],
  },
  {
    date: '2026-11-01',
    name: 'Templates as apps',
    title: 'Templates install as real apps, and everything works on a phone',
    line: 'The Detent template installs as real Next.js routes, with an agent route, session URLs, a data layer and one brand file to make it yours. It also comes as a starter project you can unzip. Every component, block and template was rebuilt to work by touch at every size, and they share one motion engine. The free code and the Pro code both ship without comments.',
    items: [
      { label: 'Agent workspace template', href: '/templates/detent', pro: true },
    ],
  },
  {
    date: '2026-10-30',
    name: 'Data pieces',
    title: 'New data pieces, and a voice call that does the work',
    line: 'Cash forecast lets you ask what-ifs of a range of likely futures. Ask filter replaces the data table’s filters with a question. Extraction review checks what AI pulled from a document. Period picker replaces typed date ranges. Region wheel joins Pro. Voice mode was redesigned as a call beside the calendar it changes.',
    items: [
      { label: 'Cash forecast', href: '/components/forecast', pro: true },
      { label: 'Ask filter', href: '/components/filter', pro: true },
      { label: 'Extraction review', href: '/components/extract', pro: true },
      { label: 'Period picker', href: '/components/dates', pro: true },
      { label: 'Region wheel', href: '/components/region', pro: true },
      { label: 'Voice mode', href: '/blocks/voice-mode', pro: true },
    ],
  },
  {
    date: '2026-10-25',
    name: 'AI SDK and theming',
    title: 'Works with the AI SDK, and with your theme',
    line: 'Hand useDetentChat what useChat gives you and it hands back the streaming answer, the run’s waterfall and the approval card, timed as the parts arrive. The Agent chat block puts them in one window, live on a real route you can try. And every free component now takes on your shadcn theme: your primary becomes its accent, and .dark turns it dark.',
    items: [
      { label: 'AI SDK' },
      { label: 'Agent chat', href: '/blocks/agent-chat', pro: true },
      { label: 'Follows your shadcn theme' },
    ],
  },
  {
    date: '2026-10-25',
    name: 'Landing sections',
    title: 'A section for the landing page',
    line: 'Integrations, where your stack drifts under a lens of glass and connects where you press it.',
    items: [
      { label: 'Integrations', href: '/blocks/integrations' },
    ],
  },
  {
    date: '2026-10-24',
    name: 'Free components rebuilt',
    title: 'The free components, rebuilt to the Pro bar',
    line: 'A new one: a voice note you can read along with, each word lighting as it’s spoken.',
    items: [
      { label: 'Voice note', href: '/components/voicenote' },
    ],
  },
  {
    date: '2026-10-24',
    name: 'Agent workspace',
    title: 'An agent workspace, the first app template',
    line: 'A whole agent workspace to start from: sessions, a thread that shows its work, a composer that queues what you ask while it answers, reasoning set on a ramp of dots, and photos that open full size.',
    items: [
      { label: 'Agent workspace template', href: '/templates/detent', pro: true },
    ],
  },
  {
    date: '2026-10-23',
    name: 'Charts, one at a time',
    title: 'Charts, one at a time',
    line: 'The chart kit split into components you can take on their own, each with its own page, and all of them redrawn as instruments.',
    items: [
      { label: 'Goal numerals', href: '/components/rings' },
      { label: 'Stat tiles', href: '/components/metric' },
    ],
  },
  {
    date: '2026-10-23',
    name: 'Free tier and registry',
    title: 'A free tier that installs for real',
    line: 'Every free component installs with one command from a public registry, bringing its files and the Detent theme without touching yours.',
    items: [
      { label: 'Public registry', href: '/components/prompt' },
      { label: 'Agent kit', href: '/components/prompt' },
    ],
  },
  {
    date: '2026-10-22',
    name: 'Agents and blocks',
    title: 'Agents, and whole screens',
    line: 'The components an AI product is made of, and the blocks they make together.',
    items: [
      { label: 'Run trace', href: '/components/trace', pro: true },
      { label: 'Prompt box', href: '/components/prompt' },
      { label: 'Typed date range', href: '/components/dates', pro: true },
      { label: 'Blocks', href: '/blocks/live-features' },
    ],
  },
  {
    date: '2026-10-21',
    name: 'The first pieces',
    title: 'The first pieces',
    line: 'Where it started: the inputs a product is built on.',
    items: [
      { label: 'Upload', href: '/components/upload' },
    ],
  },
]
