export type Part = { anchor: string; name: string; line: string; uses: string[] }

export type Template = {
  id: string
  form?: 'app'
  name: string
  kind: string
  pitch: string
  suits: string
  window: string
  line: string
  parts: Part[]
  details: string[]
}

const ALL: Template[] = [
  {
    id: 'dusk',
    name: 'Dusk',
    kind: 'Security agent',
    pitch: 'The landing page for an AI agent: hero, how it works, customers, pricing and questions, with the product working in every section.',
    suits: 'a backend and security agent',
    window: 'dusk.dev',
    line: 'The landing page for an agent that guards what AI writes: one dusk sky lights the hero, the night falls as you reach the end, and the product works in every section, finding, fixing and waiting for a yes.',
    parts: [
      { anchor: 'top', name: 'Hero', line: 'The whole hero is an evening sky: the headline under a glass pill with a light running round its edge, one bright dock, the teams on the horizon, and the product window, revealed by its own border drawing in as the page loads.', uses: ['Living sky', 'Border reveal', 'Live app window'] },
      { anchor: 'promises', name: 'Promises', line: 'Three promises in an open row, each told as a flow: what was asked or found, the steps on one wire, and the card it lands on, which lights once as the wire reaches it.', uses: ['Flows'] },
      { anchor: 'product', name: 'How it works', line: 'One investigation window with its evidence, then a fix tested on a shadow branch and a change that waits for a person.', uses: ['Investigation', 'Fix pill'] },
      { anchor: 'security', name: 'What it watches', line: 'Four tabs in a bezel: policies, secrets, migrations and deploys, each with the run that caught it and the code it wrote.', uses: ['Tabbed product', 'Run log'] },
      { anchor: 'customers', name: 'Customers', line: 'Five teams in a row: the open card spreads out over a live silk shader in its own colour, with the quote, the person and what Dusk did for them.', uses: ['Testimonials', 'Silk shader'] },
      { anchor: 'pricing', name: 'Pricing', line: 'Three plans in an open row ruled by hairlines, the one most teams pick lit from its top edge.', uses: ['Pricing'] },
      { anchor: 'faq', name: 'Questions', line: 'The heading holds still on the left while tall rows of questions run down the right, the first one open.', uses: ['FAQ'] },
      { anchor: 'start', name: 'Call to action', line: 'One row to close: the line on the left, the two buttons on the right, then the link bar.', uses: ['Call to action'] },
      { anchor: 'footer', name: 'Footer', line: 'The page lifts off a still footer with the wordmark standing in the night sky, then slides back over it.', uses: ['Sheet over footer'] },
    ],
    details: [
      'One light runs through the page: a dusk sky behind the hero, the same blue lighting the flows, the stories and the plan most teams pick, and night by the closing and the footer.',
      'Colour means something. Red is exposed, amber is waiting for a yes, green is fixed, blue is Dusk reading. Everything else is ink and grey.',
      'The product is in every section: a finding in the hero, an investigation, a fix on a shadow branch, the run behind each tab, and the night it reads at the end.',
      'The page closes on one quiet row, then lifts off a still footer as a sheet, which slides back over it once you stop.',
      'The privacy policy, the terms and the 404 are built from the same parts, so the whole site reads as one: the same bar, hairlines, headings and footer.',
      'Dark by default with a light theme one click away, and every word, quote, price and log line lives in one content file.',
    ],
  },
  {
    id: 'detent',
    form: 'app',
    name: 'Detent',
    kind: 'Agent workspace',
    pitch: 'The app for an AI assistant: users chat with the agent, watch every step it takes, and approve before it acts.',
    suits: 'an agent that works across your tools',
    window: 'app.detentui.com',
    line: 'The app for an AI agent that works across your tools: sessions down the side, a thread that shows its work as it goes, and a composer that takes photos, files, tools and skills, queues what you ask while it answers, and sets how hard it thinks on a ramp of dots.',
    parts: [
      { anchor: 'sessions', name: 'Sessions', line: 'Pinned, renamed, archived with an undo, filtered by project; a clock on any with a question waiting.', uses: ['Gliding highlight', 'Inline rename'] },
      { anchor: 'thread', name: 'Thread', line: 'The plan ticking off as it works, the diff written line by line and the tests printing as they run, a pause before any command it isn’t trusted with, then charts, terminals, the PR and sources in the answer.', uses: ['Streaming answer', 'Approvals', 'Live steps'] },
      { anchor: 'composer', name: 'Composer', line: '@ for tools, / for skills, photos pasted or dropped, dictation, and Plan first.', uses: ['Rich composer'] },
      { anchor: 'queue', name: 'Up next', line: 'What you ask while it answers waits in order: send one now, take it back to edit, or drop it. Stopping holds the rest until you resume.', uses: ['Queue'] },
      { anchor: 'models', name: 'Model and reasoning', line: 'Each model with its mark and what it’s for, and reasoning on a ramp of dots that lights up to the playhead.', uses: ['Dot ramp'] },
      { anchor: 'photos', name: 'Photos', line: 'Photos sit in the thread at their own shape, and open full size out of their tile.', uses: ['Photo viewer'] },
      { anchor: 'review', name: 'Review', line: 'The change it made, file by file, beside the chat and ready to merge.', uses: ['Diff review'] },
      { anchor: 'search', name: 'Search', line: '⌘K across every session, or ask about what you typed instead.', uses: ['Search'] },
      { anchor: 'settings', name: 'Settings', line: 'Theme with three dark styles, what it knows about you, models, connected apps and their scopes, and your data.', uses: ['Settings'] },
      { anchor: 'automations', name: 'Automations', line: 'Sessions that start themselves, on a schedule or when something happens.', uses: ['Automations'] },
    ],
    details: [
      'One accent, used as a mark: blue for where you are, what has focus, and how hard it thinks. Everything else is ink and grey, in light, and in a near-black dark with Graphite and Dusk beside it.',
      'Nothing moves on its own. Buttons that rest while it answers keep their room, photos are sized before they paint, and panels glide open rather than jump: not one layout shift.',
      'It works the way an agent should be watched: its plan ticking off, the code it writes and the commands it runs printing live, a plan to approve first when you ask for one, and a pause before any command you haven’t trusted.',
      'It works on a phone: sessions become a drawer with the whole app at its foot, review covers the chat, and photos open full width.',
      'The demo plays itself until you touch it, then hands the app to you; a question it was halfway through typing is finished and left for you to send.',
      'Its sessions, turns, sources and models are plain data, ready to be swapped for your own and for what your model streams back.',
    ],
  },
  {
    id: 'ivo',
    form: 'app',
    search: {
      title: 'AI Agent Workspace Template for Next.js + shadcn · Detent UI',
      description: 'An AI agent workspace for Next.js: tasks the agent runs step by step, approvals, projects, scheduled skills, tool permissions, spend limits and settings. Installs with the shadcn CLI.',
      heading: 'AI agent workspace template for Next.js',
    },
    name: 'Ivo',
    kind: 'Agent workspace',
    pitch: 'The workspace for a team that hands work to an AI agent: give it a task, watch each step, and say yes before it does anything risky.',
    suits: 'an agent your team gives work to',
    window: 'fieldnote.app',
    line: 'The workspace for a team that works with an AI agent: tasks it runs step by step, the moments it stops for your yes, projects, skills it runs on a schedule, the tools it may touch, what it made, and a monthly limit it respects.',
    parts: [
      { anchor: 'home', name: 'Home', line: 'One box to hand off a task. As you type, the plan opens under it: each step, the app it touches, and the one that will stop for you.', uses: ['Prompt tray', 'Plan preview'] },
      { anchor: 'tasks', name: 'Tasks', line: 'Every task on one page, grouped by Needs you, Working, Stopped and Done; each one a ring cut into its steps.', uses: ['Task ring', 'Status groups'] },
      { anchor: 'task', name: 'A task', line: 'Its turns as they happen: what it found in a sentence, the tool calls behind it, sources on the claims, and a yes or no where it waits.', uses: ['Tool call', 'Citations', 'Approval dock'] },
      { anchor: 'ask', name: 'Ask Ivo', line: 'A side sheet beside whatever you are looking at, pointed at a task, project, artifact or connector.', uses: ['Context picker'] },
      { anchor: 'projects', name: 'Projects', line: 'A table of projects; each opens with updates, its tasks, what was made for it, and its skills.', uses: ['Project page'] },
      { anchor: 'skills', name: 'Skills', line: 'Jobs it knows how to do. Describe a new one and it drafts the steps for you to check before it keeps it.', uses: ['Skill cards', 'Taught skills'] },
      { anchor: 'connectors', name: 'Connectors', line: 'A permissions table: per app or MCP server, may it read, may it write. Allow, Ask or Off, with every call it made.', uses: ['Permissions table'] },
      { anchor: 'settings', name: 'Settings', line: 'The agent as a portrait: its month as a strip, what it can touch, when it works, when it asks you first, and the monthly limit.', uses: ['Month strip', 'Limit'] },
      { anchor: 'states', name: 'Every state', line: 'Loading in the page’s own shape, empty pages that say what will land there, errors with Try again, and a limit that pauses the work and picks it back up.', uses: ['States'] },
    ],
    details: [
      'Colour only says something: blue is working, amber needs you, green is done, red stopped. Everything else is ink and grey, in light and dark.',
      'At the monthly limit the agent stops where it is: a strip on every page says what is waiting, and raising the limit picks it all back up.',
      'Its tasks, steps, skills, projects and connectors are plain data, ready to be swapped for your own and for what your agent streams back.',
      'It runs with no keys and no server. Add ?state=loading, empty, error or limit to the address to see every page in that state.',
    ],
  },
]

export const PARKED: string[] = []

/** The order templates are shown in: the two apps first, Detent then Ivo, then the landing page. */
const ORDER = ['detent', 'ivo', 'dusk']
const rank = (id: string) => (ORDER.indexOf(id) + 1 || ORDER.length + 1)
export const TEMPLATES: Template[] = ALL.filter((t) => !PARKED.includes(t.id)).sort((a, b) => rank(a.id) - rank(b.id))
export const TEMPLATE_COUNT = `${TEMPLATES.length} template${TEMPLATES.length === 1 ? '' : 's'}`
export const TEMPLATE_NAMES = [...TEMPLATES]
  .sort((a, b) => Number(b.form === 'app') - Number(a.form === 'app'))
  .map((t) => `the ${t.name} ${t.form === 'app' ? 'AI workspace app' : 'landing page'}`)
  .join(' and ')

export const SOON: { name: string; kind: string; line: string }[] = [
  { name: 'Voice assistant', kind: 'Voice', line: 'For a voice-first product: captions that hold their place, and a call you can try.' },
]

export const template = (id: string) => TEMPLATES.find((t) => t.id === id)
