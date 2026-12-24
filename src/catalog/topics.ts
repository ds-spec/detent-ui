import { BLOCK_IDS } from './block-ids'
import { ENTRIES } from './meta'
import { PLANS, TEAMS, isProBlock, isProComponent } from './pro'

/* Topic pages: one job a founder searches for (an AI agent interface, charts for a dashboard), answered with the pieces
   that do it. Each group is one moment of that job, said plainly, with the pieces that cover it. Every claim here is
   checked against the catalog (meta.ts, blocks.ts) and the code; nothing is listed that doesn't exist.
   Rendered by src/site/topic/Topic.tsx, read by the sitemap, llms.txt and the markdown copy. */

export type TopicPiece = { shelf: 'components' | 'blocks'; id: string }

export type TopicGroup = {
  id: string
  title: string
  /** when a product needs this, in two or three sentences */
  body: string
  pieces: TopicPiece[]
  /** a still of one of the pieces, finished, so the moment has a picture search and answer engines can read */
  shot?: { src: string; alt: string; piece: TopicPiece }
}

export type Topic = {
  /** the search title when the plain "N Title (Month)" doesn't match what page 1 rewards, from the count and month */
  searchAs?: (count: number, month: string) => string
  path: string
  /** the h1 and the search title */
  title: string
  /** under 155 characters, so search doesn't cut it */
  description: string
  lede: string
  /** the short answer, for someone who reads one paragraph */
  answer: string
  groups: TopicGroup[]
  /** a free piece to show the install with */
  firstFree: string
  /** how the pieces take your data, said honestly */
  data: string
  /** where Detent is the wrong pick, and what to use instead */
  limits: { title: string; body: string; links?: { label: string; href: string }[] }[]
  /** the narrow questions a buyer (or an answer engine on their behalf) asks once they've found the page; a cost answer is added from the catalog */
  faq?: { q: string; a: string }[]
  next: { label: string; href: string; line: string }[]
}

const c = (id: string): TopicPiece => ({ shelf: 'components', id })
const b = (id: string): TopicPiece => ({ shelf: 'blocks', id })

const WRITTEN: Topic[] = [
  {
    path: '/ai-agent-ui',
    // the patterns themselves live in the guide (/guides/ai-agent-ui); this page is the components, so the two don't compete
    searchAs: (n, m) => `AI Agent UI Components for React: ${n} Pieces (${m})`,
    title: 'AI Agent UI Components for React',
    description: 'React components for AI agent interfaces: tool calls, agent status, approvals, run traces, diff review and cost. Installed with shadcn as source you own.',
    lede: 'Once an agent does real work, a chat box stops being enough. People need to start it well, watch it run, say yes before it acts, check what it changed and see what it spent. These are the React pieces for each of those moments.',
    answer:
      'An AI agent interface is the set of screens around an agent: the prompt that starts it, a view of the run as it happens, an approval step before anything risky, a review of what it changed, and limits on what it can spend. Detent has a React piece for each, installed with the shadcn CLI so the source lands in your project and takes your theme. The prompt box, model picker, tool call, agent status, citation and diff review are free under MIT; the run trace, cost ticker, agent wallet and whole agent screens, including the AI SDK agent chat with tool approvals, are in Pro.',
    groups: [
      {
        id: 'start',
        title: 'Start the work',
        body: 'The prompt is where every run begins, so it carries more than text: files to work from, a mode, and which model does the thinking. Picking how hard a model thinks is a cost decision, and the person should feel that before they send.',
        pieces: [c('prompt'), c('prompt-tray'), c('models')],
      },
      {
        id: 'watch',
        title: 'Watch it run',
        body: 'A run that takes more than a few seconds needs to say what the agent is doing right now, show each tool call as one readable line, and lay out where the time went. When something fails in production, the same view is how someone finds the step that broke and retries it.',
        pieces: [c('agent-status'), c('tool-call'), c('trace'), c('agent-circuit'), c('agent-queue'), b('agent-dashboard')],
      },
      {
        id: 'approve',
        title: 'Ask before it acts',
        body: 'An agent that refunds, sends, deletes or spends should stop and ask first. The approval belongs where the person is already looking, with enough context to decide in one read, and a budget makes the small calls automatic so only the big ones wait.',
        pieces: [b('agent-chat')],
        shot: { src: '/media/og/shots/blocks/agent-chat.jpg', alt: 'Agent chat for an order support agent: a prompt box with model picker, and a run panel listing its four tools, with refunds through Stripe and replies on WhatsApp marked "Asks first"', piece: b('agent-chat') },
      },
      {
        id: 'cost',
        title: 'Keep the spend in sight',
        body: 'Every reply costs tokens, and an agent that can buy things costs more. Show the cost where it happens, next to the reply, and give the agent a budget so purchases under the limit go through and the rest wait for a person.',
        pieces: [c('cost-ticker'), c('agent-wallet')],
      },
      {
        id: 'review',
        title: 'Review what it changed',
        body: 'Whatever an agent writes, code, text or extracted fields, a person should be able to check it piece by piece, take or reject each part, and see which source each claim came from. Evals do the same before a prompt ships: the new version against the old, case by case.',
        pieces: [c('diff'), c('rewrite'), c('extract'), c('citation'), b('code-review'), b('task-to-merge'), b('evals')],
        shot: { src: '/media/og/shots/blocks/code-review.jpg', alt: 'Code review of a pull request an agent opened: changed files, a diff, a reviewer asking for a backoff and the agent replying with a suggested change, checks passed and merge waiting', piece: b('code-review') },
      },
      {
        id: 'beside',
        title: 'Work beside the conversation',
        body: 'Some answers are better as a thing than a message: a document on a canvas, a ticket handled with its sources, notes that fill in during a call. These pieces put the agent’s result next to the chat, where it can be used.',
        pieces: [c('agent-canvas'), c('support-chat'), b('support-inbox'), b('voice-mode'), c('voicenote'), c('buddy')],
        shot: { src: '/media/og/shots/blocks/support-inbox.jpg', alt: 'Support inbox where an agent sorted six tickets and drafted five replies; the open ticket shows a drafted refund reply based on an invoice and the refund policy, ready to send', piece: b('support-inbox') },
      },
    ],
    firstFree: 'diff',
    data: 'The free pieces take plain props, so they work with the AI SDK, LangGraph, your own backend or no backend at all. The Pro Agent chat block is wired to the AI SDK’s useChat: reasoning, tool calls, approvals and sources each land in the part built for them.',
    faq: [
      { q: "Is there a ready approval step before an agent acts?", a: "Yes. In the Pro AI SDK agent chat, a tool that needs a yes stops the run and shows an approval card right where the person was typing, and their answer goes back to your route. The free tool call component shows each call with its input and result. The guide to agent approval UI covers the pattern and when to ask." },
      { q: "Can I build an AI agent dashboard with it?", a: "Yes. The Pro Agent dashboard block is a whole page of charts for the agents you run in production, and the run trace, cost ticker and agent wallet cover a single run and its spend. They draw from props, so they sit on whatever your agents already log." },
      { q: "Does it work with LangGraph or my own backend?", a: "The free pieces take plain props, so they work with any backend, including LangGraph or no backend at all. The Pro Agent chat block is wired to the Vercel AI SDK’s useChat; with another framework you pass the same parts in yourself." },
    ],
    limits: [
      {
        title: 'There is no chat runtime',
        body: 'Detent draws the interface; it doesn’t manage chat state, streaming, history or branching. Keep that in the AI SDK or your own code, or use assistant-ui if you want a runtime that handles it.',
        links: [
          { label: 'AI chat UI libraries compared', href: '/guides/ai-elements-alternatives' },
          { label: 'assistant-ui vs Detent', href: '/compare/assistant-ui' },
        ],
      },
      {
        title: 'It doesn’t cover every chat part',
        body: 'shadcn/ui’s AI Elements and assistant-ui have more of the basic chat pieces (message lists, markdown, sources). Detent focuses on the harder moments around them, and mixes with either, since all of them install with the shadcn CLI.',
      },
      {
        title: 'The agent screens are Pro',
        body: 'The run trace, cost ticker, agent wallet and whole agent screens, including the agent chat with tool approvals, need a Pro key to install. The prompt box, prompt tray, model picker, tool call, agent status, citation, diff review, rewrite, voice note and buddy are free under MIT.',
        links: [{ label: 'What Pro includes', href: '/pro' }],
      },
    ],
    next: [
      { label: 'AI agent UI patterns', href: '/guides/ai-agent-ui', line: 'The eight patterns an agent’s interface needs, each with a live example and the AI SDK code.' },
      { label: 'AI agent approval UI', href: '/guides/ai-agent-approval-ui', line: 'When an agent should ask, what the request shows, and spending limits that let small things through.' },
      { label: 'Human-in-the-loop approvals', href: '/guides/human-in-the-loop-approvals', line: 'Make an agent ask before it acts, with the AI SDK, in three small changes.' },
      { label: 'CopilotKit vs Detent', href: '/compare/copilotkit', line: 'Agent framework or UI library: when you need which, and how they fit together.' },
      { label: 'Kanshō vs Detent', href: '/compare/kansho', line: 'A free kit of 214 agent components or finished agent screens, and how to use both.' },
      { label: 'Agent Elements vs Detent', href: '/compare/agent-elements', line: 'A coding-agent chat or the screens around agents, with a Detent tool inside its chat.' },
      { label: 'AI SDK 7 migration', href: '/guides/ai-sdk-7-migration', line: 'AI SDK 5 support ends at the end of 2026: upgrade the route, useChat and saved chats.' },
      { label: 'React diff viewers compared', href: '/guides/react-diff-viewer', line: 'Seven ways to show a diff in React, and how to review a change an AI wrote.' },
      { label: 'AI agent app template', href: '/templates/detent', line: 'A whole agent workspace to start from: sessions, a thread that shows its work, approvals.' },
      { label: 'AI chat UI components', href: '/ai-chat-ui-components', line: 'The composer, model picker, streaming thread, voice and support chat.' },
      { label: 'LLM observability UI', href: '/llm-observability-ui', line: 'Run traces, agent monitoring, evals and incidents for what runs in production.' },
      { label: 'AI coding agent UI', href: '/ai-coding-agent-ui', line: 'Diff review, a pull request the agent answers, and a task that runs to a merge.' },
      { label: 'AI customer support UI', href: '/ai-customer-support-ui', line: 'A help chat widget, a support inbox with drafted replies, and refund approvals.' },
    ],
  },
  {
    path: '/react-chart-components',
    // page 1 for "shadcn chart(s)" is collection pages whose titles start with "Shadcn Charts"
    searchAs: (n, m) => `shadcn Charts: ${n} React Chart Components (${m})`,
    title: 'Interactive React Chart Components for shadcn',
    description: 'React chart components that say what changed: line, forecast, funnel, waterfall, radar, scatter and histogram, installed with the shadcn CLI as source you own.',
    lede: 'A dashboard chart should answer a question, not just draw the data. Each of these pairs the drawing with a sentence that reads it, and lets people work it with their hands: set a baseline, pull a funnel step, lasso a cluster.',
    answer:
      'These are React chart components for SaaS and analytics dashboards, each built for one job: a metric against a baseline, a forecast with its uncertainty, a funnel, a waterfall, a distribution. They are drawn in SVG with Motion, with no charting library underneath, and install with the shadcn CLI as source you own. The baseline chart, forecast band, metric card, goal bars and traffic card are free under MIT; the rest are in Pro.',
    groups: [
      {
        id: 'time',
        title: 'Over time',
        body: 'Most dashboard charts are a metric over time, and the question is almost always “compared with what?”. Let people pick the day that matters, and draw the future as a range that widens as it gets less certain, not a confident line.',
        pieces: [c('chart'), c('trend'), c('forecast')],
      },
      {
        id: 'explain',
        title: 'Explain and compare',
        body: 'When a number moves, the next question is why. A metric card can say the change in words and rank what drove it, a waterfall can walk from one total to the next, and a single card can show where traffic came from three ways without losing your place.',
        pieces: [c('metric'), c('bridge'), c('shift'), c('radar')],
      },
      {
        id: 'spread',
        title: 'See the spread',
        body: 'Averages hide the cases that matter: the slow requests, the outliers, the cluster that behaves differently. A dot histogram shows the shape of a distribution against a target; a scatter plot lets you circle a group and read what it is.',
        pieces: [c('histogram'), c('scatter')],
      },
      {
        id: 'goals',
        title: 'Goals and conversion',
        body: 'Progress toward a goal reads best as one bar and one large number. A funnel is more useful when you can pull a step wider and see what a better conversion rate would be worth.',
        pieces: [c('rings'), c('funnel')],
      },
      {
        id: 'ask',
        title: 'Ask in plain words',
        body: 'For people who won’t build a filter, let them type the question. The answer comes back as one line over a chart, and follow-ups reshape the same chart instead of starting over.',
        pieces: [c('askchart'), c('filter'), b('data-table'), b('incident')],
      },
    ],
    firstFree: 'chart',
    data: 'Each chart takes its data as props, like `data={[{ label: "Mon", value: 1240 }]}` for the baseline chart; see each component’s page for its exact shape, props and an example. Every chart works in light and dark.',
    faq: [
      { q: "Are these built on Recharts?", a: "No. They are drawn in SVG with Motion, with no charting library underneath. shadcn/ui’s own charts are built on Recharts; you can use both in one project, keeping Recharts for general charts and Detent for the ones that need to explain a change." },
      { q: "How do I pass my data in?", a: "Each chart takes its data as props, like `data={[{ label: \"Mon\", value: 1240 }]}` for the baseline chart. Each component’s page lists its exact shape, props and an example." },
      { q: "Can they handle large datasets?", a: "They are built for dashboard-sized data: the hundreds of points a card shows. For tens of thousands of points, a canvas or WebGL charting library will keep up better." },
    ],
    limits: [
      {
        title: 'They are not a charting library',
        body: 'Each chart does one job well; there is no single config that turns into any chart type. If you need many chart types from one API, dozens of series or exotic axes, use Recharts (which shadcn/ui’s charts are built on), visx or ECharts, and keep Detent for the moments that need to explain themselves.',
        links: [
          { label: 'shadcn/ui charts', href: 'https://ui.shadcn.com/charts' },
          { label: 'Recharts', href: 'https://recharts.org' },
        ],
      },
      {
        title: 'Built for dashboard-sized data',
        body: 'They draw in SVG, which is right for the hundreds of points a dashboard card shows. For tens of thousands of points, a canvas or WebGL charting library will keep up better.',
      },
      {
        title: 'Most of them are Pro',
        body: 'Five are free under MIT: the baseline chart, forecast band, metric card, goal bars and traffic card. The funnel, waterfall, radar, scatter, histogram, cash forecast and ask-your-data charts need a Pro key.',
        links: [{ label: 'What Pro includes', href: '/pro' }],
      },
    ],
    next: [
      { label: 'All components', href: '/components', line: 'Every Detent component, running live.' },
      { label: 'Agent dashboard', href: '/blocks/agent-dashboard', line: 'A whole page of charts for the agents you run in production.' },
      { label: 'Premium shadcn libraries compared', href: '/premium-shadcn-components', line: 'Seven paid libraries side by side, with where each falls short.' },
    ],
  },
  {
    path: '/ai-chat-ui-components',
    // people type "shadcn ai chat ui", "shadcn chat components", "ai chat ui react" (Google autocomplete, Dec 18, 2026)
    searchAs: (n, m) => `shadcn AI Chat UI: ${n} React Components (${m})`,
    title: 'AI Chat UI Components for React',
    description: 'React components for AI chat: prompt input, model picker, tool calls, citations, streaming agent chat and voice. Installed with shadcn as source you own.',
    lede: 'A chat with an AI is more than a list of messages. Someone writes a prompt with files and a mode, picks a model, watches an answer think and use tools, edits what it wrote, talks instead of typing, and sometimes needs a person. These are the React pieces for each of those.',
    answer:
      'An AI chat interface has a composer, a model choice, a thread that streams the answer with its reasoning and tool calls, and the places the answer goes next: a canvas, an edit in place, a voice call, a support handoff. Detent has a React piece for each, installed with the shadcn CLI so the source lands in your project and takes your theme. The prompt box, prompt tray, model picker, tool call, citation, rewrite, voice note and assistant face are free under MIT; the AI SDK agent chat, agent canvas, support chat and voice mode are in Pro.',
    groups: [
      {
        id: 'compose',
        title: 'Write the message',
        body: 'The composer is where every answer starts, so it carries files, a mode and the model as well as the words. Picking how hard a model thinks changes the wait and the bill, and the person should see both before they send.',
        pieces: [c('prompt'), c('prompt-tray'), c('models')],
      },
      {
        id: 'answer',
        title: 'Show the answer and the work behind it',
        body: 'A good thread streams the reply without jumping, shows the reasoning and each tool call as it happens, and cites what it read. When a tool needs a yes, the run stops and asks right where the person was typing.',
        pieces: [c('tool-call'), c('citation'), b('agent-chat'), c('buddy')],
      },
      {
        id: 'use',
        title: 'Put the answer to work',
        body: 'Some answers are better as a thing than a message: a rule, an issue or a post drafted on a canvas beside the chat, or a phrase rewritten in place like a tracked change that a person takes with one key.',
        pieces: [c('agent-canvas'), c('rewrite')],
      },
      {
        id: 'voice',
        title: 'Talk instead of type',
        body: 'Voice needs its own interface: a reply you can read along with as it plays, and a call that writes its notes and to-dos while you talk, so nothing said is lost.',
        pieces: [c('voicenote'), b('voice-mode')],
      },
      {
        id: 'support',
        title: 'Chat with your customers',
        body: 'The help bubble on your own site answers from your help center with its sources, does the task when it can, and hands the same thread to a teammate when it can’t.',
        pieces: [c('support-chat')],
      },
    ],
    firstFree: 'prompt',
    data: 'The free pieces take plain props, so they work with the AI SDK, LangGraph, your own backend or no backend at all. The Pro Agent chat block runs on the AI SDK’s useChat: point it at a route that returns `toUIMessageStreamResponse()` and reasoning, tool calls, approvals and sources each land in the part built for them.',
    faq: [
      { q: "Do these components handle streaming and tool calls?", a: "Yes. The tool call and citation components are free and take plain props, so any stream can drive them. The Pro Agent chat block streams the reply without jumping and puts reasoning, tool calls, approvals and sources each in the part built for them as they arrive." },
      { q: "Do they work with the Vercel AI SDK?", a: "Yes. The Pro Agent chat block runs on the AI SDK’s useChat: point it at a route that returns `toUIMessageStreamResponse()`. The free pieces take plain props, so they work with the AI SDK, LangGraph or your own backend." },
      { q: "Can I use them alongside AI Elements or assistant-ui?", a: "Yes. All three install with the shadcn CLI into the same project, so you can keep their message list or runtime and add Detent’s composer, tool calls, canvas or voice where you need them." },
    ],
    limits: [
      {
        title: 'There is no chat runtime',
        body: 'Detent draws the interface; it doesn’t keep chat state, history, threads or branching for you, and it doesn’t call a model. Keep that in the AI SDK or your own code, or use assistant-ui if you want a runtime that manages it.',
        links: [
          { label: 'AI chat UI libraries compared', href: '/guides/ai-elements-alternatives' },
          { label: 'assistant-ui vs Detent', href: '/compare/assistant-ui' },
        ],
      },
      {
        title: 'It isn’t built for people messaging people',
        body: 'Detent is built around the conversation with a model. Support chat can hand that conversation to a teammate and draws a Seen mark and an unread count, but Detent doesn’t send messages, track who is online or sync history: like any UI kit, it leaves that to your backend. If your product is mostly people messaging each other, a kit made for that fits better, like chatscope’s open-source chat-ui-kit-react with its conversation lists, typing indicators and status. It is UI only too, so pair it with your own server or a hosted chat service.',
        links: [{ label: 'chatscope chat-ui-kit-react', href: 'https://github.com/chatscope/chat-ui-kit-react' }],
      },
      {
        title: 'It doesn’t cover every basic chat part',
        body: 'shadcn/ui’s AI Elements and assistant-ui have more of the plain parts, like message lists and markdown rendering. Detent focuses on the composer, the run and the moments after the answer, and mixes with either, since all of them install with the shadcn CLI.',
        links: [{ label: 'Still on the old AI Elements package? Migrate file by file', href: '/guides/ai-elements-deprecated' }],
      },
      {
        title: 'The whole chat screens are Pro',
        body: 'The AI SDK agent chat, agent canvas, support chat and voice mode need a Pro key to install. The prompt box, prompt tray, model picker, tool call, citation, rewrite, voice note and assistant face are free under MIT.',
        links: [{ label: 'What Pro includes', href: '/pro' }],
      },
    ],
    next: [
      { label: 'AI chat UI libraries compared', href: '/guides/ai-elements-alternatives', line: 'Eight libraries for AI chat UI in React, what each covers, and which to pick.' },
      { label: 'AI agent UI components', href: '/ai-agent-ui', line: 'The pieces around an agent that does real work: runs, approvals and review.' },
      { label: 'AI SDK 7 migration for chat apps', href: '/guides/ai-sdk-7-migration', line: 'AI SDK 5 support ends at the end of 2026: what changes in the route and useChat.' },
      { label: 'Human-in-the-loop approvals', href: '/guides/human-in-the-loop-approvals', line: 'Make an agent ask before it acts, with the AI SDK, in three small changes.' },
    ],
  },
  {
    path: '/llm-observability-ui',
    title: 'LLM Observability UI Components for React',
    description: 'React UI for LLM observability: run traces, agent monitoring, evals and incidents. Installed with the shadcn CLI as source you own.',
    lede: 'Once a model or an agent runs in production, people need to see what it did: where one run spent its time, how every agent is doing today, whether a new prompt is better than the old one, and what broke after a deploy. These are the React screens for each.',
    answer:
      'LLM observability UI is the set of screens that show what a model or agent did: each run’s steps, timing and cost, the health of every agent in production, how a candidate prompt scores against the one live, and what broke and why. Detent has a React piece for each, drawn from data you pass in and installed with the shadcn CLI as source you own. The metric explainer is free under MIT; the run waterfall, agent circuit and the dashboard, evals and incident screens are in Pro.',
    groups: [
      {
        id: 'run',
        title: 'See what one run did',
        body: 'A single run should read in one look: every step on a shared time scale, what each call cost, where it waited on a person, and which try failed before its retry worked.',
        pieces: [c('trace'), c('agent-circuit')],
      },
      {
        id: 'fleet',
        title: 'Watch every agent in production',
        body: 'The daily view says in a sentence what happened, then shows where: runs and failures by hour, run time against a limit, spend against a cap, and logs that stream in live. A number that moved should explain why.',
        pieces: [b('agent-dashboard'), c('metric')],
      },
      {
        id: 'evals',
        title: 'Test a prompt before it ships',
        body: 'A new prompt runs against the one in production, case by case. Regressions open side by side, and shipping waits until a person has decided each one.',
        pieces: [b('evals')],
      },
      {
        id: 'incident',
        title: 'Find what broke',
        body: 'When a number drops after a release, the page leads with that number, pins every event to the moment it changed the line, and carries the fix through its checks to a yes.',
        pieces: [b('incident')],
      },
    ],
    firstFree: 'metric',
    data: 'Every piece draws from props: runs, steps, logs, eval cases or incidents as plain objects. Detent doesn’t collect traces itself, so map what Langfuse, LangSmith, Helicone, OpenTelemetry or your own logs already store into those props.',
    limits: [
      {
        title: 'It isn’t an observability backend',
        body: 'Detent has no tracing SDK, storage, sampling or alerting. If you want a ready-made tool for your own team, use one that comes with its dashboards. Detent is for when the screens live inside your product, or you want a console shaped like your own runs.',
        links: [
          { label: 'Langfuse', href: 'https://langfuse.com' },
          { label: 'LangSmith', href: 'https://www.langchain.com/langsmith' },
        ],
      },
      {
        title: 'Almost all of it is Pro',
        body: 'Only the metric explainer is free under MIT. The run waterfall, agent circuit and the dashboard, evals and incident screens need a Pro key to install.',
        links: [{ label: 'What Pro includes', href: '/pro' }],
      },
      {
        title: 'Built for a screen’s worth of data',
        body: 'The agent dashboard virtualizes its runs and logs, but searching millions of spans is your backend’s job. Pass the page of results a person is looking at.',
      },
    ],
    next: [
      { label: 'AI agent UI components', href: '/ai-agent-ui', line: 'The pieces around an agent that does real work: runs, approvals and review.' },
      { label: 'React chart components', href: '/react-chart-components', line: 'Charts that say what changed, for the rest of the dashboard.' },
      { label: 'Agent dashboard', href: '/blocks/agent-dashboard', line: 'One page for the agents you run in production, running live.' },
    ],
  },
  {
    path: '/ai-coding-agent-ui',
    title: 'AI Coding Agent UI Components for React',
    description: 'React UI for AI coding agents: task composer, diff review with accept and reject, code review, task to merged PR and the run trace. Installed with shadcn.',
    lede: 'A coding agent is only as useful as the review around it. Someone hands it a task, it writes a change, a person checks that change hunk by hunk, and it carries the work through checks to a merged pull request. These are the React pieces for each step.',
    answer:
      'An AI coding agent interface is where a person gives the agent a task, reviews the code it wrote, answers its pull request, and approves what ships. Detent has a React piece for each: a composer with modes and files, a model picker, a diff you accept or reject hunk by hunk, a pull request the agent answers with changes, a task that runs to a merge, and the trace of the run. They install with the shadcn CLI as source you own. The prompt tray, model picker, diff review and rewrite are free under MIT; the code review, task to merge, run waterfall and MCP install card are in Pro.',
    groups: [
      {
        id: 'task',
        title: 'Hand it the task',
        body: 'A coding task carries more than words: files to work from, a mode like Plan or Debug, and which model does the thinking. Picking how hard it thinks changes the wait and the bill, so the person should see both before they send.',
        pieces: [c('prompt-tray'), c('models')],
      },
      {
        id: 'review',
        title: 'Review what it wrote',
        body: 'Every change an agent makes should be checked before it lands: hunk by hunk with accept and reject, as a pull request whose comments the agent answers with a change you apply in one press, or as a phrase rewritten in place like a tracked change.',
        pieces: [c('diff'), b('code-review'), c('rewrite')],
      },
      {
        id: 'ship',
        title: 'Take it from task to merge',
        body: 'A task should read like an issue your team already uses: the request, the activity as it happens, the checks ticking off, one approval before anything deploys, and Merge only once every check is green. The run beside it shows where the time went.',
        pieces: [b('task-to-merge'), c('trace')],
      },
      {
        id: 'connect',
        title: 'Let coding agents use your product',
        body: 'If your product has an MCP server, people need the exact config for their editor. The install card writes it for Cursor, Claude Code, Claude, Windsurf and Zed, and waits until the server connects.',
        pieces: [c('mcp')],
      },
    ],
    firstFree: 'diff',
    data: 'Diff review takes hunks, not raw text: `structuredPatch` from the `diff` package turns an old and new file into hunks, and `applyPatch` turns the accepted ones back into a file. `onApply` hands you every hunk’s verdict. The Pro screens take your task, events and checks as props and call you back on approve, apply and merge.',
    limits: [
      {
        title: 'It doesn’t touch your repo',
        body: 'Detent draws the review; it doesn’t read files, run git, open pull requests or call GitHub. Your agent and backend do that, and hand Detent the hunks, events and checks to show.',
      },
      {
        title: 'Very large diffs need a virtualized viewer',
        body: 'Diff review is built for the change an agent proposes, a few files at a time. For a review across hundreds of files, or editing inside the diff, a viewer with virtualization or an editor will keep up better.',
        links: [{ label: 'React diff viewers compared, with render tests', href: '/guides/react-diff-viewer' }],
      },
      {
        title: 'The whole screens are Pro',
        body: 'Code review, task to merge, the run waterfall and the MCP install card need a Pro key to install. The prompt tray, model picker, diff review and rewrite are free under MIT.',
        links: [{ label: 'What Pro includes', href: '/pro' }],
      },
    ],
    next: [
      { label: 'React diff viewers compared', href: '/guides/react-diff-viewer', line: 'Seven ways to show a diff in React, and how to review a change an AI wrote.' },
      { label: 'AI agent UI components', href: '/ai-agent-ui', line: 'The pieces around an agent that does real work: runs, approvals and review.' },
      { label: 'Human-in-the-loop approvals', href: '/guides/human-in-the-loop-approvals', line: 'Make an agent ask before it acts, with the AI SDK, in three small changes.' },
    ],
  },
  {
    path: '/ai-customer-support-ui',
    title: 'AI Customer Support UI Components for React',
    description: 'React UI for AI customer support: a help chat widget, a support inbox with drafted replies, a reply workflow, refund approvals and a searchable FAQ.',
    lede: 'AI support has two sides. Customers ask in a chat on your site and get an answer with its sources, or a person when the AI can’t help. Your team works an inbox the AI already went through, decides how it should reply, and approves anything that costs money. These are the React pieces for both.',
    answer:
      'An AI customer support interface is the help chat a customer uses, the inbox a support team works, and the rules between them: what the AI may read, how it replies, and when it has to ask a person. Detent has a React piece for each: a support chat widget that answers with sources and hands off to a teammate, a searchable FAQ, an inbox with replies already drafted, a canvas to build the reply workflow, and an agent chat where refunds wait for a yes. They install with the shadcn CLI as source you own. The FAQ, rewrite and assistant face are free under MIT; the support chat, support inbox, workflow canvas and agent chat are in Pro.',
    groups: [
      {
        id: 'widget',
        title: 'Answer customers on your site',
        body: 'The help bubble answers from your help center and names the articles it read, does the task when it can, and when it can’t, a teammate joins the same chat already knowing everything. A searchable FAQ catches the questions before they’re asked.',
        pieces: [c('support-chat'), b('faq'), c('buddy')],
      },
      {
        id: 'inbox',
        title: 'Work the inbox',
        body: 'The team opens an inbox the AI has already been through: every conversation labelled, a reply drafted wherever one is needed, with the sources it used named under it. A person edits, shortens and sends.',
        pieces: [b('support-inbox'), c('rewrite')],
      },
      {
        id: 'workflow',
        title: 'Decide how the AI replies',
        body: 'The rules behind every reply belong where the team can see and change them: what the AI may read, which model and tone it uses, its refund limit, a check, and the person who approves.',
        pieces: [b('workflow')],
      },
      {
        id: 'approve',
        title: 'Ask before a refund',
        body: 'When the agent wants to refund, cancel or send, the run stops and asks where the person was typing, and money takes a second press that names the amount. A no goes back to the model, which says what it did instead.',
        pieces: [b('agent-chat')],
      },
    ],
    firstFree: 'buddy',
    data: 'The pieces take your conversations, articles and rules as props and call you back on send, approve and hand-off. The Pro Agent chat runs on the AI SDK’s useChat, so a refund tool on your route can stop for approval with the card built for it.',
    limits: [
      {
        title: 'It isn’t a helpdesk',
        body: 'Detent draws the screens; it doesn’t route tickets, send email, keep a customer history or answer on its own. Connect it to your own backend or AI SDK route. If you want a hosted helpdesk with an AI agent built in, buy one instead.',
      },
      {
        title: 'The inbox and widget are Pro',
        body: 'The support chat, support inbox, workflow canvas and agent chat need a Pro key to install. The FAQ, rewrite and assistant face are free under MIT.',
        links: [{ label: 'What Pro includes', href: '/pro' }],
      },
    ],
    next: [
      { label: 'Human-in-the-loop approvals', href: '/guides/human-in-the-loop-approvals', line: 'Make an agent ask before it refunds, sends or deletes anything.' },
      { label: 'AI chat UI components', href: '/ai-chat-ui-components', line: 'The composer, model picker, streaming thread, voice and support chat.' },
      { label: 'Support inbox', href: '/blocks/support-inbox', line: 'An inbox the AI went through first, running live.' },
    ],
  },
  {
    path: '/shadcn-landing-page-blocks',
    searchAs: (n, m) => `${n} shadcn Landing Page Blocks for React (${m})`,
    title: 'shadcn Landing Page Blocks and Sections for React',
    description: 'shadcn landing page blocks for an AI product: hero effects, working features section, integrations, testimonials, usage pricing, FAQ and a call to action.',
    lede: 'A landing page for a software product has the same few jobs every time: catch the eye, show the product working, prove it with customers, explain the price and ask for the start. These are the React sections and effects for each, made for an AI product.',
    answer:
      'shadcn landing page blocks are ready-made React sections you install with the shadcn CLI and own as source: the hero, features, integrations, testimonials, pricing, FAQ and the closing call to action. Detent has one considered section for each job rather than dozens of variations, and four effects for the hero. The integrations, testimonials, FAQ and call-to-action sections and the announcement badge, text reveal and glow are free under MIT; the live features section, usage-based pricing and hero threads are in Pro.',
    groups: [
      {
        id: 'hero',
        title: 'Open the page',
        body: 'The hero has one second to land. A badge above the headline says what’s new and what pressing it does, the headline can arrive as it’s read, and light can lead the eye to the button without becoming the point.',
        pieces: [c('announce'), c('slices'), c('threads'), c('halo')],
      },
      {
        id: 'product',
        title: 'Show the product working',
        body: 'Features read best as the feature itself, working, not a picture of it. The integrations a product connects to are part of that story, and can fill in as the visitor connects them.',
        pieces: [b('live-features'), b('integrations')],
      },
      {
        id: 'proof',
        title: 'Prove it',
        body: 'A quote is stronger with the number that moved beside it, one customer at a time, over a wall of short quotes that each carry a result.',
        pieces: [b('testimonials')],
      },
      {
        id: 'price',
        title: 'Explain the price',
        body: 'For usage-based pricing, let the visitor say their volume and watch every plan price at it. Then answer the questions people ask before they start, searchable, with a person to ask when the answer isn’t there.',
        pieces: [b('pricing'), b('faq')],
      },
      {
        id: 'close',
        title: 'Ask for the start',
        body: 'The last section is one line to want it and an email to start with, and nothing else competing for the press.',
        pieces: [b('cta')],
      },
    ],
    firstFree: 'announce',
    data: 'Each section takes its copy, items and links as props, so it carries your product’s words, and every piece follows your shadcn theme in light and dark. See each block’s page for its props and an example.',
    limits: [
      {
        title: 'There are far fewer sections than in a landing library',
        body: 'Detent has one section per job, built to respond to the visitor. If you want dozens of hero, feature and pricing variations to choose from, libraries made for marketing sites have many more, and they mix with Detent since all of them install with the shadcn CLI.',
        links: [{ label: 'Premium shadcn libraries compared', href: '/premium-shadcn-components' }],
      },
      {
        title: 'It’s sections, not a page builder',
        body: 'You compose the page in your own code. For a whole landing page to start from, the Dusk template is one, built from these kinds of sections.',
        links: [{ label: 'Dusk template', href: '/templates/dusk' }],
      },
      {
        title: 'A few are Pro',
        body: 'The live features section, usage-based pricing and hero threads need a Pro key. The integrations, testimonials, FAQ and call-to-action sections, the announcement badge, text reveal and glow are free under MIT.',
        links: [{ label: 'What Pro includes', href: '/pro' }],
      },
    ],
    next: [
      { label: 'Premium shadcn libraries compared', href: '/premium-shadcn-components', line: 'Seven paid libraries side by side, with where each falls short.' },
      { label: 'shadcn dashboard blocks', href: '/shadcn-dashboard-blocks', line: 'The inside of the product: sign-in, tables, charts and whole screens.' },
      { label: 'Dusk template', href: '/templates/dusk', line: 'A whole landing page for an AI product, to start from.' },
    ],
  },
  {
    path: '/shadcn-dashboard-blocks',
    searchAs: (n, m) => `${n} shadcn Dashboard Blocks for React (${m})`,
    title: 'shadcn Dashboard Blocks and Components for React',
    description: 'shadcn dashboard blocks for an AI SaaS: sign-in, onboarding, a data table you can ask, date ranges, metric cards, charts and whole product screens.',
    lede: 'The inside of a SaaS product is where people spend their day: signing in, setting up, finding rows in a table, reading the numbers that moved, and working in the screens the product exists for. These are the React blocks for each, made for an AI product.',
    answer:
      'shadcn dashboard blocks are ready-made React pieces for the inside of a product, installed with the shadcn CLI as source you own: sign-in and onboarding, tables and filters, the cards and charts on the home page, and whole screens like settings, a calendar and an agent dashboard. Detent’s are built for AI products, so the table takes questions in plain words and the settings decide what agents may do. The sign-in block, metric explainer, traffic card, baseline chart and goal bars are free under MIT; onboarding, the data table, date range, filter input and the whole screens are in Pro.',
    groups: [
      {
        id: 'in',
        title: 'Let people in',
        body: 'Sign-in should be one press, or a code by email, then a workspace. Onboarding should leave something real behind at every step: tools connected, the team invited, a first agent made and watched doing its job.',
        pieces: [b('sign-in'), b('onboarding')],
      },
      {
        id: 'data',
        title: 'Work with the data',
        body: 'A table people can ask in plain words turns the question into filters they can see and take apart, with views, sorting, paging and bulk actions. A date range should take “since sep 3” before it asks anyone to click a calendar.',
        pieces: [b('data-table'), c('filter'), c('dates')],
      },
      {
        id: 'numbers',
        title: 'Read the numbers',
        body: 'The home page of a dashboard is the numbers that moved and why: a metric that explains itself, a line against a baseline you pick, where visitors come from, and goals against their targets.',
        pieces: [c('metric'), c('chart'), c('shift'), c('rings')],
      },
      {
        id: 'screens',
        title: 'Whole screens',
        body: 'Some screens are the product: settings that decide what agents may do and spend, a calendar that finds the time, an inbox the AI went through first, and one page for every agent running in production.',
        pieces: [b('settings'), b('calendar'), b('support-inbox'), b('agent-dashboard')],
      },
    ],
    firstFree: 'metric',
    data: 'Every block takes your rows, numbers and options as props and calls you back on the actions people take. Nothing fetches data on its own, so they sit on whatever API or database you have. Each piece follows your shadcn theme in light and dark.',
    faq: [
      { q: "Do the blocks fetch data on their own?", a: "No. Every block takes your rows, numbers and options as props and calls you back on the actions people take, so it sits on whatever API or database you already have." },
      { q: "Is there a full admin dashboard template with a sidebar?", a: "No app shell ships: Detent has no sidebar layout, routing or auth backend, and the blocks drop into your own layout. shadcn/ui’s free blocks include dashboard and sidebar layouts to start from, and Detent fills them with the screens AI products need, like the agent dashboard and agent settings." },
      { q: "Will the blocks match my shadcn theme?", a: "Yes. Every piece follows your shadcn theme in light and dark: your primary becomes its accent, and it uses your background, borders and muted text." },
    ],
    limits: [
      {
        title: 'There’s no app shell',
        body: 'Detent doesn’t ship a sidebar layout, routing or an auth backend; the blocks drop into your own layout. shadcn/ui’s own blocks include free dashboard and sidebar layouts to start from.',
        links: [{ label: 'shadcn/ui blocks', href: 'https://ui.shadcn.com/blocks' }],
      },
      {
        title: 'Fewer generic admin screens',
        body: 'Detent is built for AI products, so it has an agent dashboard and agent settings rather than dozens of generic admin pages like invoices or user lists. Libraries made for admin templates have more of those.',
        links: [{ label: 'Premium shadcn libraries compared', href: '/premium-shadcn-components' }],
      },
      {
        title: 'Most whole screens are Pro',
        body: 'Onboarding, the data table, date range, filter input, settings, calendar, support inbox and agent dashboard need a Pro key. The sign-in block, metric explainer, baseline chart, traffic card and goal bars are free under MIT.',
        links: [{ label: 'What Pro includes', href: '/pro' }],
      },
    ],
    next: [
      { label: 'React chart components', href: '/react-chart-components', line: 'Charts that say what changed, for the rest of the dashboard.' },
      { label: 'LLM observability UI', href: '/llm-observability-ui', line: 'Run traces, agent monitoring, evals and incidents for what runs in production.' },
      { label: 'shadcn landing page blocks', href: '/shadcn-landing-page-blocks', line: 'The outside of the product: hero, features, pricing and FAQ.' },
    ],
  },
]

/* Only pieces the catalog being built actually has. A block that exists in someone's working tree but was never
   committed would otherwise ship as a dead link with a made-up install command. A group left empty is dropped. */
const exists = (p: TopicPiece) => (p.shelf === 'components' ? ENTRIES.some((e) => e.id === p.id) : (BLOCK_IDS as readonly string[]).includes(p.id))
export const TOPICS: Topic[] = WRITTEN.map((t) => ({ ...t, groups: t.groups.map((g) => ({ ...g, pieces: g.pieces.filter(exists) })).filter((g) => g.pieces.length > 0) }))

export const topic = (path: string) => TOPICS.find((t) => t.path === path)!

/** The topic pages a piece is on, each with its description, for the "Part of" list under the piece. */
export const topicsOf = (shelf: TopicPiece['shelf'], id: string) =>
  TOPICS.filter((t) => t.groups.some((g) => g.pieces.some((p) => p.shelf === shelf && p.id === id))).map((t) => ({ path: t.path, title: t.title, line: t.description }))

/** How many pieces a topic lists, and how many are free. Counted from the groups, so it can't drift from the page. */
export function topicCount(t: Topic) {
  const seen = new Map<string, TopicPiece>()
  for (const p of t.groups.flatMap((g) => g.pieces)) seen.set(`${p.shelf}/${p.id}`, p)
  const pieces = [...seen.values()]
  const free = pieces.filter((p) => !(p.shelf === 'components' ? isProComponent(p.id) : isProBlock(p.id))).length
  return { total: pieces.length, free }
}

/** A topic's buyer questions, ending with what it costs, worked out from the catalog so the price never goes stale.
    Topics without written questions get none. Read by the page, its FAQ schema and its markdown copy. */
export function topicQuestions(t: Topic) {
  if (!t.faq) return []
  const { total, free } = topicCount(t)
  return [
    ...t.faq,
    {
      q: 'What does it cost?',
      a: `${free} of the ${total} pieces on this page are free under MIT. The rest come with Detent Pro: $${PLANS[0].price} once for one person, or $${TEAMS[0].price} for a team of ${TEAMS[0].seats}, with every update for life. There is no subscription.`,
    },
  ]
}

/** When the topic pages were last checked against the catalog. Bump it when a topic changes; the counts themselves
    are computed, so they never drift. A fixed date, since a page can't read the clock while it prerenders. */
export const TOPICS_CHECKED = '2026-12-21'

/** The month of that check, e.g. "December 2026". */
export const asOf = () => new Date(`${TOPICS_CHECKED}T00:00:00Z`).toLocaleString('en-US', { month: 'long', year: 'numeric', timeZone: 'UTC' })

/* The search title leads with the count and the month, the shape answer engines pick up:
   "14 AI Agent UI Components for React (December 2026)". The h1 stays the plain title. */
export const searchTitle = (t: Topic) => (t.searchAs ? t.searchAs(topicCount(t).total, asOf()) : `${topicCount(t).total} ${t.title} (${asOf()})`)

/** The first line an answer engine can quote: what is here, how many, how many free, as of when. */
export function countLine(t: Topic) {
  const { total, free } = topicCount(t)
  return `As of ${asOf()}, this page lists ${total} React pieces, ${free} of them free under MIT.`
}
