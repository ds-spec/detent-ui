import { BLOCK_IDS } from './block-ids'
import type { BlockId } from './block-ids'

export type BlockKind = 'app' | 'flow' | 'section'

export type Prop = { name: string; type: string; default?: string; note: string }

export type Block = {
  id: BlockId
  name: string
  component: string
  kind: BlockKind
  window: string
  chrome?: 'app' | 'titled' | 'browser'
  short: string
  line: string
  details: string[]
  keys?: [string, string][]
  props: Prop[]
  recipe?: { label: string; code: string }
}

export const KINDS: Record<BlockKind, string> = {
  app: 'App screen',
  flow: 'Flow',
  section: 'Marketing section',
}

export const COMMON: Prop[] = [
  { name: 'accent', type: 'string', default: "'#3a5bf6'", note: 'The one accent colour. Selection, focus, links and the AI’s glow all derive from it.' },
  { name: 'autoplay', type: 'boolean', default: 'false', note: 'Plays the scripted demo the site shows: it types, clicks and, in a chat, sends and approves. Leave it off in a real app. It hands over for good the moment someone touches the block.' },
  { name: 'className', type: 'string', note: 'Added to the root. The block fills its container and lays itself out by its width.' },
]

/* A block's own props, then the ones every block takes (accent, autoplay, className) unless it lists them itself. */
export const propsOf = (b: Block): Prop[] => [...b.props, ...COMMON.filter((c) => !b.props.some((p) => p.name === c.name))]

const assistant: Prop = { name: 'assistant', type: 'string', default: "'Detent'", note: 'What the AI is called, everywhere the screen names it.' }
const product: Prop = { name: 'product', type: 'string', default: "'Detent'", note: 'The product’s name beside its mark.' }

export const BLOCKS: Block[] = [
  {
    id: 'live-features',
    name: 'Live features',
    short: 'Five features, each one working',
    component: 'FeatureBento',
    kind: 'section',
    window: 'detentui.com',
    chrome: 'browser',
    line: 'The features section of an AI product’s landing page: a heading and five tiles, each one the feature working rather than a picture of it.',
    details: [
      'Every tile is live and on its own loop, so the section never moves all at once: a ticket resolves step by step, replies change language, a handover happens, a chart ticks over, a reply changes its tone.',
      'The agent tile shows the part buyers worry about: the refund waits on a card that says exactly what will happen, and only moves once it’s approved.',
      'Language and tone are real controls. Pick one and that tile is yours; the other tiles keep playing.',
      'The chart’s bars grow from the floor by scale and every changing label holds its place, so nothing around a tile ever shifts.',
      'It tells the same story as the rest of an AI product’s landing page, so the sections sit together and read as one product.',
      'One column on a phone, two on a tablet, the full bento from 1024px. The agent tile drops its approval card when it’s too narrow for it.',
    ],
    keys: [['← →', 'Move along a tile’s choices']],
    props: [
      { ...product, default: "'Detent'", note: 'The product’s name, in the eyebrow, the heading’s sentence and the tiles.' },
      { name: 'eyebrow', type: 'string', default: "'Why Detent'", note: 'The small accent line above the heading.' },
      { name: 'title', type: '[string, string]', note: 'The heading: the claim, then its turn, set in two tones.' },
      { name: 'subline', type: 'string', note: 'One sentence beside the heading, or under it on narrow screens.' },
      { name: 'features', type: '{ title: string; line: string }[]', note: 'The words on the five tiles, in order. The live part of each tile stays as it is.' },
    ],
  },
  {
    id: 'pricing',
    name: 'Metered pricing',
    short: 'Plans priced by your usage',
    component: 'Pricing',
    kind: 'section',
    window: 'detentui.com/pricing',
    chrome: 'browser',
    line: 'Usage-based pricing that opens with one big sentence: type or drag your volume and every price runs with your hand, on real wheels, with a notch wherever the best plan changes. Three plan cards sit under it, priced at that volume, with the recommended one printed in grain ink.',
    details: [
      'The sentence is the control. Type the number, drag it, or use the slider under it, on a log scale so 300 and 30,000 are both easy to reach. The price settles with some weight instead of snapping.',
      'It recommends the plan that costs least. The plan in the sentence opens a menu of every plan at that volume, and if a person picks a dearer one it says what the cheaper one would save.',
      'Three plan cards show the real price at your volume and the sum behind it. The recommended card is printed in grain ink, the only colour on the page besides the price.',
      'Works for any usage: set `unit`, `period` and `range` for seats, credits or API calls.',
      'A plan past its limit goes quiet but stays available and says where it pauses, so nobody hits a dead end.',
      'The full comparison and common questions wait behind two rows.',
      'It follows the page’s theme, black in dark and white in light. Set `tone="black"` to keep it black on any page.',
      'On a narrow screen a bar keeps the plan and price in reach once the sentence scrolls away. Plans sit side by side from 896px.',
    ],
    keys: [
      ['← →', 'Nudge the volume on the slider'],
      ['⇧ ← →', 'Bigger steps'],
      ['Home / End', 'Lowest, highest'],
      ['↵', 'Set a typed number'],
      ['Esc', 'Drop a typed number'],
    ],
    props: [
      { name: 'plans', type: 'Plan[]', note: 'Cheapest first. Each has a name, blurb, price a month, included conversations, a price for each one after (or null to stop at the limit), what it adds to the plan before, and its button.' },
      { name: 'unit', type: 'string', default: "'conversations'", note: 'What you charge for, like seats, credits or API calls.' },
      { name: 'period', type: 'string', default: "'a month'", note: 'How often.' },
      { name: 'range', type: '[number, number]', default: '[100, 100000]', note: 'The lowest and highest the number can go.' },
      { name: 'conversations', type: 'number', default: '6200', note: 'Where the number starts.' },
      { name: 'discount', type: 'number', default: '0.2', note: 'Taken off the base price when billed yearly. The toggle shows it as a percentage.' },
      { name: 'promises', type: 'string[]', note: 'Short promises under the plans. Pass an empty list to leave them out.' },
      { name: 'compare', type: 'CompareRow[]', note: 'Rows of the full comparison, with one value per plan: true, false or a short value. Pass an empty list to leave it out.' },
      { name: 'answers', type: 'Answer[]', note: 'The questions people ask before they buy. Pass an empty list to leave them out.' },
      { name: 'hint', type: 'string', note: 'Helps a person find their number.' },
      { name: 'title', type: '[string, string]', note: 'The line above the sentence: the model, then what it isn’t, set in two tones.' },
      { name: 'words', type: '[string, string, string, string]', note: 'The sentence, around its number, plan and price. Built from unit and period if left out.' },
      { name: 'tone', type: "'auto' | 'black'", default: "'auto'", note: 'Follow the page’s theme, or stay black whatever it is.' },
      { name: 'onSelect', type: '(plan: string, choice: { yearly: boolean; conversations: number }) => void', note: 'Called when a person picks a plan, with the billing and volume they set.' },
      { name: 'onContact', type: '() => void', note: 'Called when a person presses Talk to us.' },
    ],
  },
  {
    id: 'integrations',
    name: 'Integrations',
    short: 'Your stack, through glass',
    component: 'Integrations',
    kind: 'section',
    window: 'detentui.com',
    chrome: 'browser',
    line: 'The tools a product connects to, drifting in rows under a capsule of glass that shows each in its own colour. Press one and the glass opens into a panel to connect it; connected tools keep their colour, so the rows fill in as the stack comes together.',
    details: [
      'Three rows of marks drift in ink, each its own way. Whatever passes behind the glass swells, bends at the rim and takes its own colour, with its name under it. The line beneath says what the product does in the tool at its middle.',
      'Press any tool and the rows ease to a stop with it under the glass, which opens into a frosted panel: what connecting does, what it’s allowed to touch, and Connect. Nothing chases the pointer, so the button stays where it appeared.',
      'Connected tools keep their colour and a small check wherever they are, and the count at the top rolls up.',
      'The glass is an SVG filter: the rows drawn again, magnified and in colour, pushed through a displacement map shaped like the capsule’s bevel, its colours parted a little at the rim. Its light follows the pointer.',
      'Grab the rows to pull them through the glass and let go to watch them coast. Pointing at the stage slows the drift so a name can be read. With reduced motion the rows hold still.',
    ],
    keys: [
      ['← →', 'Move the rows by one tool'],
      ['↵', 'Connect the tool in the glass'],
      ['Esc', 'Close the panel'],
    ],
    props: [
      { ...product, note: 'The product’s name, in the line under the glass and on the panel.' },
      { name: 'title', type: '[string, string]', note: 'The heading, set in two tones.' },
      { name: 'subline', type: 'string', note: 'One sentence under the heading.' },
      { name: 'integrations', type: '{ id, name, kind, does, mark, color, access?, connected? }[]', note: 'The tools, dealt across three rows: what each is, what the product does there, its mark as a 24×24 path and its colour, what connecting it allows, and whether it’s connected already. Eighteen to thirty sit best.' },
      { name: 'more', type: '{ label, href }', note: 'The link at the foot.' },
      { name: 'speed', type: 'number', default: '22', note: 'How fast the rows drift, in pixels a second.' },
      { name: 'onConnect', type: '(id: string) => Promise<void> | void', note: 'Called when a person presses Connect. Return a promise to keep the button busy until it settles.' },
    ],
  },
  {
    id: 'testimonials',
    name: 'Testimonials',
    short: 'Quotes with the numbers behind them',
    component: 'Testimonials',
    kind: 'section',
    window: 'detentui.com/customers',
    chrome: 'browser',
    line: 'Testimonials with receipts: one customer at a time writes their quote in, with the number that moved beside it, over a wall of short quotes that each carry a result.',
    details: [
      'The featured quote streams in the way an answer does. Every word lands in the accent and cools to ink, and the line that matters gets a highlighter pass once it’s written.',
      'Every claim has its receipt. Beside the quote, what moved and by how much, before and with the product. On the wall, each short quote ends in its result.',
      'A ring fills round the current customer while their quote is up, then hands to the next. Pick someone and the rotation stops for good; the arrow keys move along them.',
      'All the quotes share one cell, so the tallest sets the card’s height and turning never resizes it. The highlight is a painted background, so it moves nothing either.',
      'The wall flows into one, two or three columns by width, and the featured card’s receipt moves under the quote below 896px.',
    ],
    keys: [['← →', 'Next or previous customer']],
    props: [
      { name: 'autoplay', type: 'boolean', default: 'false', note: 'Plays the scripted demo the site shows. Leave it off on a real page.' },
      { ...product, default: "'Detent'", note: 'The product’s name, on the after side of each receipt.' },
      { name: 'stories', type: 'Story[]', note: 'The featured customers: name, role, company, hue, quote, and the metric with its before and after. In a quote, {braces} mark the phrase to highlight.' },
      { name: 'quotes', type: 'Short[]', note: 'The wall: name, role, company, hue, a short quote and its result.' },
      { name: 'eyebrow', type: 'string', default: "'Customers'", note: 'The small accent line above the heading.' },
      { name: 'title', type: '[string, string]', note: 'The heading, set in two tones.' },
    ],
  },
  {
    id: 'faq',
    name: 'FAQ',
    short: 'Answers, searched as you type',
    component: 'FAQ',
    kind: 'section',
    window: 'detentui.com/faq',
    chrome: 'browser',
    line: 'The questions people ask before they start: search as you type with matches marked in place, topics, answers that open without moving the page, and a person to ask when it isn’t there.',
    details: [
      'Type and the list narrows letter by letter, with every match marked where it is. When a question only matched in its answer, a line of that answer comes up under it, so you can see why it’s there.',
      'Nothing found turns into a way forward: Ask the team carries the search with it.',
      'Answers open by their own height and the list stacks its rows by transform, so opening one, filtering or switching topic never moves anything else on the page.',
      'Every answer asks whether it helped, and the reply takes the same place the question did.',
      'It behaves like an accordion should: up and down move between questions, Home and End go to the ends, Escape clears the search.',
      'On wide screens the heading, search and contact card stay put beside the list. Below 896px they sit above it.',
    ],
    keys: [
      ['↑ ↓', 'Move between questions'],
      ['Esc', 'Clear the search'],
    ],
    props: [
      { name: 'autoplay', type: 'boolean', default: 'false', note: 'Plays the scripted demo the site shows. Leave it off on a real page.' },
      { ...product, note: 'The product’s name, wherever the default questions name it.' },
      { name: 'questions', type: '{ id, topic, q, a }[]', note: 'The questions. Topics come from them, in the order they first appear.' },
      { name: 'multiple', type: 'boolean', default: 'false', note: 'Let more than one answer be open at once.' },
      { name: 'eyebrow', type: 'string', default: "'Questions'", note: 'The small accent line above the heading.' },
      { name: 'title', type: '[string, string]', note: 'The heading, set in two tones.' },
      { name: 'subline', type: 'string', note: 'One sentence under the heading.' },
      { name: 'onAsk', type: '(query: string) => void', note: 'Called with what a person searched for when nothing answers it.' },
      { name: 'contact', type: '{ title, line, action, name? } | false', note: 'The card under the search: its heading, one line on how to reach a person, and the button. Say only what is true of your team. false hides it.' },
      { name: 'onContact', type: '() => void', note: 'Called when a person asks to talk to someone.' },
      { name: 'onFeedback', type: '(id: string, helpful: boolean) => void', note: 'Called when a person says whether an answer helped. The script doesn’t call it.' },
    ],
  },
  {
    id: 'cta',
    name: 'Call to action',
    short: 'One line, and an email to start',
    component: 'CTA',
    kind: 'section',
    window: 'detentui.com',
    chrome: 'browser',
    line: 'The closing call to action: one line to want it, an email to start with, and the queue it promises to clear, resolving beside it.',
    details: [
      'Tickets rise through the assistant’s line and turn resolved as they cross: answered with how long it took, refunded, or handed to a person. Today’s count ticks over with each one.',
      'The queue is drawn twice, waiting below the line and resolved above it, each clipped to its side and moved by one transform. A ticket changes as it crosses, with no state changing at all, and it pauses off screen.',
      'The button folds into a spinner, then the whole field becomes where to look next, in the same place. A mistyped email shakes the field and says so under it.',
      'The form, its confirmation and the line under it each hold their place, so sending never moves the page.',
      'Below 896px the queue sits under the form. With reduced motion it holds still.',
    ],
    props: [
      { name: 'autoplay', type: 'boolean', default: 'false', note: 'Plays the scripted demo the site shows. Leave it off on a real page.' },
      { ...product, default: "'Detent'", note: 'The product’s name, on its line through the queue and in the sentence under the heading.' },
      { name: 'title', type: '[string, string]', note: 'The heading, set in two tones.' },
      { name: 'subline', type: 'string', note: 'One sentence under the heading.' },
      { name: 'action', type: 'string', default: "'Start free'", note: 'The button’s words.' },
      { name: 'placeholder', type: 'string', default: "'you@company.com'", note: 'Shown in the field while it’s empty.' },
      { name: 'note', type: 'string', note: 'The small line under the field.' },
      { name: 'tickets', type: '{ from, hue, text, outcome, handed? }[]', note: 'The tickets in the queue: who, what they asked, and how it ended.' },
      { name: 'assurances', type: "{ label, icon?: 'shield' | 'lock' | 'check' }[]", default: '[]', note: 'Short promises under the field, like “Cancel any time”. List only what is true; empty shows none.' },
      { name: 'queueLabel', type: 'string', default: "'Example queue'", note: 'The heading over the queue.' },
      { name: 'resolved', type: 'number', note: 'A real count to show beside the heading, with a Live dot. Leave it out unless the number is real.' },
      { name: 'sentTitle', type: 'string', default: "'You’re on the list'", note: 'The heading once the email is sent.' },
      { name: 'sentLine', type: 'string', default: "'We’ll be in touch at'", note: 'The line before the email once it is sent, like “Your sign-in link is on its way to”.' },
      { name: 'failed', type: 'string', note: 'Shown under the field when onSubmit rejects; the field is ready to try again.' },
      { name: 'onSubmit', type: '(email: string) => Promise<void> | void', note: 'Called with the email a person starts with. Return a promise to keep the button busy until it settles; reject it and the field says it failed.' },
    ],
  },
  {
    id: 'calendar',
    name: 'Calendar',
    short: 'A week that finds the time',
    component: 'Calendar',
    kind: 'app',
    window: 'Detent Calendar',
    line: 'A week calendar with an assistant that finds the time. Ask for “45 minutes with Maya and Jonas before the weekend” and it works out when you’re all free, offers the best few, and books the one you pick.',
    details: [
      'The finding is real. It reads how long, with whom and when from your sentence, lays their busy time over your week, and searches working hours from now on for every stretch where you’re all free for the whole length.',
      'Suggestions are drawn where they’d go, dashed, and light up with the list as you point at either. Booking drops the event in with everyone on it, and Undo is right there.',
      'The rest is a calendar that works. Click an empty slot to add an event and name it in place. Drag an event to another time or day, or focus it and use the arrow keys, a quarter hour or a day at a time.',
      'Overlapping events share their hour side by side. Calendars toggle on and off, the month jumps between weeks, and the line for now sits across today.',
      'Events move by transform while dragged and land on release; overlays and suggestions are their own layers, so nothing moves the page.',
      'Below 1024px the sidebar folds away, and below 768px it shows the three days from yesterday to tomorrow.',
    ],
    keys: [
      ['↵', 'Ask for a time'],
      ['↑ ↓', 'Move an event a quarter hour'],
      ['← →', 'Move an event a day'],
      ['Esc', 'Put the suggestions away'],
    ],
    props: [
      assistant,
      product,
      { name: 'events', type: 'CalEvent[]', note: 'This week’s events: title, day from Monday, start and end in minutes, calendar, and who’s invited. Standups repeat every week.' },
      { name: 'people', type: '{ name, hue }[]', note: 'Who you can ask for time with. Their names are what the assistant listens for.' },
      { name: 'busy', type: '{ who, day, start, end }[]', note: 'When those people are busy. The assistant schedules around it.' },
      { name: 'onBook', type: '(event: CalEvent) => void', note: 'Called with the event a person books from a suggestion.' },
      { name: 'onEventChange', type: '(event: CalEvent) => void', note: 'Called with an event a person adds, renames or moves. The script doesn’t call it.' },
      { name: 'onAsk', type: '(text: string) => void', note: 'Called with what a person asks the assistant.' },
    ],
  },
  {
    id: 'data-table',
    name: 'Data table',
    short: 'A table you can ask',
    component: 'ConversationTable',
    kind: 'app',
    window: 'Detent',
    line: 'A table you can ask. Say what you’re after in plain words and it becomes filters you can see and take apart, with views, sorting, paging, bulk actions and a summary of any row.',
    details: [
      'Type “refunds over $50 this week that need approval” and it reads the sentence into chips: topic, amount, when, status. It knows names and unhappy customers too, and anything it doesn’t recognise becomes a text match, so nothing typed is ignored.',
      'Every chip comes off on its own. Chips sit in a fixed row, so adding them never moves the table.',
      'Rows sit at their index and glide to new places when you sort, filter or page. The body is always a page tall, so the footer never jumps.',
      'Select rows and a bar rises with what you can do. Approved rows stay a beat with a sweep of green, so you see what happened before the filter takes them.',
      'Open a row and the assistant’s summary of it writes itself in, with the action it’s waiting on.',
      'Views carry their counts. Up and down move between rows, Space selects, Enter opens. Narrow, it keeps the columns that matter and tucks the subject under the name.',
    ],
    keys: [
      ['↵', 'Turn the sentence into filters'],
      ['↑ ↓', 'Move between rows'],
      ['Space', 'Select a row'],
      ['Esc', 'Close the summary'],
    ],
    props: [
      { ...product, default: "'Detent'", note: 'The product’s name, in the ask bar and the summaries.' },
      { name: 'conversations', type: 'Conversation[]', note: 'The rows: who, subject, topic, status, amount, minutes since the last message, rating and a summary.' },
      { name: 'pageSize', type: 'number', default: '8', note: 'Rows on a page. The body is always this many rows tall.' },
      { name: 'onOpen', type: '(id: string) => void', note: 'Called with a conversation a person opens.' },
      { name: 'onAction', type: "(action: 'approve' | 'resolve' | 'assign', ids: string[]) => void", note: 'Called when a person runs an action on rows. The script doesn’t call it.' },
      { name: 'sidebar', type: 'boolean', default: 'false', note: 'Draw a sidebar for the rest of your app. Turn it on together with onNavigate, so every item goes somewhere.' },
      { name: 'onNavigate', type: '(page: SidebarPage) => void', note: 'Called with a sidebar page a person presses. Without it the sidebar is a picture.' },
    ],
  },
  {
    id: 'agent-chat',
    name: 'Agent chat',
    short: 'Your useChat, drawn by Detent',
    component: 'AgentChat',
    kind: 'app',
    window: 'Detent Support',
    chrome: 'titled',
    line: 'A real AI SDK conversation: the answer thinks, reads and streams, the run draws itself beside it, and anything that needs a person waits for a yes where you were typing.',
    details: [
      'It runs on the AI SDK’s own useChat. Point it at any route that returns toUIMessageStreamResponse() and every part lands where it belongs.',
      'Reasoning becomes the live thought, tool calls become the steps under it, sources become the citations, and the reply streams without re-wrapping.',
      'The run beside the thread is a live waterfall of every model call and tool, with real durations the hook measures as parts arrive.',
      'Tools that need approval stop the run on a dashed line. The prompt box steps aside for the approval card, and money takes a second press that names the amount.',
      'A no is an answer too: the denial goes back to the model, and it says what it did instead.',
      'The tools list shows what each one is doing right now, and how long its last call took.',
      'Below 1024px the run folds into a sheet; on a phone the thread, the composer and the card all fit the width.',
    ],
    keys: [
      ['Tab', 'Take the suggestion'],
      ['Enter', 'Send, or approve'],
      ['Esc', 'Deny'],
    ],
    props: [
      { name: 'api', type: 'string', default: "'/api/chat'", note: 'Your AI SDK route: anything that returns toUIMessageStreamResponse().' },
      { name: 'assistant', type: 'string', default: "'Detent'", note: 'Who’s working, on the approval card and at the top of the run.' },
      { name: 'tools', type: 'Record<string, AgentTool>', note: 'The tools on your route, by name: what each says while it runs and when it’s done, and for tools that ask first, their card.' },
      { name: 'starters', type: 'string[]', note: 'Offered while the thread is empty.' },
      { name: 'followUps', type: 'string[]', note: 'Offered under a finished answer. Ones already asked drop out.' },
    ],
  },
  {
    id: 'task-to-merge',
    name: 'Task to merge',
    short: 'From plan to merged pull request',
    component: 'AgentRun',
    kind: 'app',
    window: 'Detent Agents',
    line: 'A task from plan to merged pull request, laid out like an issue your team already uses: the request, the activity as it happens, one approval, the checks and Merge.',
    details: [
      'It reads like an issue, not an agent log: where it lives and its state along the top, the request written like a ticket, and the properties down the side.',
      'The activity puts people and the agent side by side: each event is one quiet line with who did it, and the moments that say something arrive as cards.',
      'Files changed fills in a line at a time while the work goes on, and the checks tick off by name.',
      'Failure is told, not hidden: a card says what the first test run caught and how it was fixed.',
      'Deploying waits for a person. The card says exactly what will ship and where, with Enter to approve and Escape to deny.',
      'Merge only wakes up once every check is green, and a comment left while it works is read before the next stage.',
    ],
    keys: [
      ['Enter', 'Approve the deploy'],
      ['Esc', 'Deny it'],
    ],
    props: [
      assistant,
      { name: 'onDecide', type: '(approved: boolean) => void', note: 'Called when a person approves or denies the deploy.' },
      { name: 'onMerge', type: '() => void', note: 'Called when a person merges the pull request.' },
      { name: 'onSteer', type: '(text: string) => void', note: 'Called with each comment a person leaves while it works.' },
    ],
  },
  {
    id: 'voice-mode',
    name: 'Voice mode',
    short: 'A call that does the work',
    component: 'VoiceMode',
    kind: 'app',
    window: 'Detent Voice',
    chrome: 'titled',
    line: 'A voice call that writes its own notes. As you talk, the page beside it fills in: notes as they’re said, to-dos with an owner and a date, and the ones the assistant does itself ticked off, with Undo.',
    details: [
      'The conversation reads down the left: the line being spoken large, filling in word by word, earlier turns quiet above it.',
      'The notes sit beside the call on one page. Each new line lands with a brief highlight, so you see what it just heard.',
      'To-dos get an owner and a due date. When the assistant does one itself, it ticks it, says what it did, and offers Undo.',
      'Every to-do is a real checkbox: tick it off yourself during the call or after.',
      'When the call ends, a short summary appears at the top of the page, and the call says how many notes and to-dos it left.',
      'Talk over it and it stops mid-sentence, marks the line as interrupted, and listens.',
      'The controls are one dock: mute and captions, a hairline, then End, a red pill that says what it does. Before and after the call it’s one Call pill in the same place.',
      'Below 896px the page folds away and the newest note shows as a chip above the dock.',
    ],
    keys: [
      ['M', 'Mute or unmute'],
      ['Esc', 'End the call'],
    ],
    props: [
      assistant,
      { name: 'call', type: 'Turn[]', note: 'The call to play: what each side says, where the person interrupts, the notes and to-dos each line adds, and what the assistant does.' },
      { name: 'brief', type: 'Brief', note: 'The page the notes go on: its title, when, and the summary shown when the call ends.' },
      { name: 'onEnd', type: '(summary: { seconds: number; actions: VoiceAction[]; tasks: Task[] }) => void', note: 'Called when the call ends, with how long it ran, what the assistant did, and the to-dos it left.' },
      { name: 'onUndo', type: '(action: VoiceAction) => void', note: 'Called with something the assistant did that a person undoes.' },
    ],
  },
  {
    id: 'voice-session',
    name: 'Voice session',
    short: 'A live call with a voice agent',
    component: 'VoiceSession',
    kind: 'app',
    window: 'Harbor Voice',
    chrome: 'titled',
    line: 'The screen a person sees while they talk to your voice agent. It always shows whether the agent is listening, thinking, speaking or waiting on them, and it handles the hard moments: being cut off, a long silence, a check before acting, a dropped line and a handoff to a person.',
    details: [
      'The voice is a field of dots. It rises with the caller’s voice in ink and with the agent’s in blue, scans slowly while the agent thinks, and holds an amber line while it waits on a yes.',
      'Cut the agent off and the field carries its motion straight into listening. The words it never said stay in place as faint ghosts after a cut mark, with how many went unsaid.',
      'Words land in space that is already reserved, so a line never reflows as it’s spoken. Caller words that are still being heard sit lighter, and a revised word cross-fades in place.',
      'When nobody speaks, the field drains in from both edges as the countdown. Halfway, the agent asks again, quietly.',
      'Before a risky step it reads back what it heard and marks the word it isn’t sure of, with what it might have been. Say or tap yes or no.',
      'When it doesn’t catch the caller, a grey ripple runs once through the field and it asks again, quietly. A dropped line or a timeout stays red, so a re-ask never reads as a failure.',
      'What the agent does shows inline in the transcript as it happens: what it checked and what it changed, with how long it took.',
      'A handoff folds the field into one dot that joins the queue to a person. The panel shows the caller what the person will see, their place in line, and a way back to the agent. While the person picks up, the dot keeps a steady beat beside an on-hold timer, so the caller knows the line is still open.',
      'Screen readers hear each finished line once, not word by word, along with what the agent did and every change of state.',
      'Short sound cues and haptics mark each moment, so the call makes sense with the screen off: listening, heard you, done, didn’t catch that, couldn’t do it, a heads-up before the agent speaks unprompted, connecting to a person, and mic off. They’re made in the browser, with no audio files, and their pitch moves on the same springs as the motion. They play one at a time, in the order the screen changed, and minor ones are dropped when sounds pile up.',
      'Every state can be pinned from the URL. The model, the adapter and the springs are typed, and the scripted adapter runs with no keys.',
    ],
    keys: [
      ['Space', 'Start the call, or cut the agent off'],
      ['Esc', 'Stop the agent, or end the call'],
      ['M', 'Mute or unmute'],
      ['Y / N', 'Answer a check'],
    ],
    props: [
      assistant,
      { name: 'caller', type: 'string', note: 'What the person on the call is called, on their turns.' },
      { name: 'adapter', type: 'VoiceAdapter', note: 'Connects the screen to your voice stack. It emits typed events (turns, words, cuts, cards, checks, handoffs, errors) and a level. Defaults to a scripted call that needs no keys.' },
      { name: 'state', type: 'VoiceState', note: 'Opens on one state, still: idle, listening, thinking, speaking, interrupted, misheard, silence, confirm, error, handoff or hold. It plays on from there when touched.' },
      { name: 'motion', type: 'Partial<VoiceMotion>', note: 'Tunes the springs: the field, closing, sheets, and how fast words and colour move.' },
      { name: 'visual', type: '(input: FieldInput) => ReactNode', note: 'Replaces the dot field with your own orb, waveform or avatar.' },
      { name: 'transcriptRow', type: '(turn: Turn, names) => ReactNode', note: 'Draws a turn your way.' },
      { name: 'actionCard', type: '(card: ActionCard) => ReactNode', note: 'Draws what the agent did your way.' },
      { name: 'handoffPanel', type: '(handoff: Handoff, handBack: () => void) => ReactNode', note: 'Replaces the handoff panel.' },
      { name: 'sound', type: 'boolean', default: 'true', note: 'Plays the sound cues. The caller can also turn them off from the speaker button.' },
      { name: 'haptics', type: 'boolean', default: 'true', note: 'Vibrates with each cue where the browser allows it (Android). iPhone browsers don’t, so use onCue for native haptics.' },
      { name: 'sounds', type: 'Partial<Record<Cue, CueSound | null>>', note: 'Swaps a cue for your own notes, or silences one with null.' },
      { name: 'onCue', type: '(cue: Cue) => void', note: 'Called as each cue plays, in queue order, even when sound is off, so a native shell can play its own sound or haptic.' },
      { name: 'onEvent', type: '(event: VoiceEvent) => void', note: 'Called with every event, for logging or analytics.' },
    ],
  },
  {
    id: 'evals',
    name: 'Evals',
    short: 'Test a prompt before it ships',
    component: 'Evals',
    kind: 'app',
    window: 'Detent Evals',
    chrome: 'titled',
    line: 'A candidate prompt against the one in production, case by case, before it ships. Regressions open side by side, and shipping waits for a person to decide each one.',
    details: [
      'Each result lands in its row as the run goes, and the pass rate, time and cost count with it, each beside production’s figure.',
      'Above the table, every case as a pair of scores: a hollow dot where production stood, a solid one where the candidate lands, and the line between them drawn as its result comes in. A column opens its case.',
      'What got better is marked Fixed, what got worse Regressed, and an undecided regression keeps a red wash on its row; a tab narrows the table to just the regressions.',
      'A case opens side by side: what the customer wrote, what a good answer does, both versions’ answers and why the grader marked one down.',
      'A person decides each regression: accept it if the grader was too strict, or block the ship.',
      'The Ship button waits until every regression is decided, and a blocked one keeps it shut with the reason written under the header.',
      'Below 1152px the case opens in a sheet over the table; below 768px the totals stack.',
    ],
    props: [
      { name: 'cases', type: 'EvalCase[]', note: 'The suite: each case’s input, what’s expected, and both versions’ results.' },
      { name: 'baseline', type: 'string', default: "'v12'", note: 'The version in production.' },
      { name: 'candidate', type: 'string', default: "'v13'", note: 'The version being tested.' },
      { name: 'name', type: 'string', default: "'Refund agent'", note: 'What’s being evaluated, in the header.' },
      { name: 'threshold', type: 'number', default: '0.7', note: 'The score a case needs to pass, drawn across the chart.' },
      { name: 'onReview', type: "(caseId: string, verdict: 'accept' | 'block') => void", note: 'Called when a person accepts or blocks a regression.' },
      { name: 'onShip', type: '(candidate: string) => void', note: 'Called when a person ships the candidate.' },
    ],
  },
  {
    id: 'agent-dashboard',
    name: 'Agent dashboard',
    short: 'Every agent run, log and dollar in one place',
    component: 'AgentDashboard',
    kind: 'app',
    window: 'Detent Agents',
    line: 'One page for the agents you run in production. A sentence says what happened today, the charts show where, and any failed run opens step by step with a retry you approve.',
    details: [
      'The top line is written from your data: how many runs, how many failed, and which tool they failed on after which deploy.',
      'Runs by hour stack failures in red over hatched tracks for the hours still to come, with the deploy pinned on the line.',
      'Run time draws p95 and p50 against yesterday, with your limit across it. Hover any hour for the numbers.',
      'Models split tokens or cost by model, tools show calls and failures by hour, and each agent carries what it may do: reads, opens the form, or asks you.',
      'A run opens in a sheet: scrub through it in time, see each step’s tokens and seconds, and approve a retry with the change spelled out before it runs.',
      'Logs stream in live with search and level filters. Scroll down and new lines wait behind a pill instead of pushing you away. Any line opens its fields and its run.',
      'Spend shows the day so far, the pace to midnight against your cap, and where the money went by agent and by model.',
      'Loading, empty and error keep the exact same layout, so nothing jumps when data lands. Runs and logs are virtualized, so 10,000 rows scroll like 10.',
      'Built for the AI SDK: register the recorder once and every generateText and streamText call lands here with its model calls, tokens, cost, tool calls and errors. Logs stream over one route.',
      'Below 900px the side column stacks under the charts; below 640px the stats go two across and the run sheet fills the width.',
    ],
    keys: [
      ['←  →', 'Scrub a run'],
      ['Esc', 'Close a run'],
    ],
    props: [
      { name: 'data', type: 'AgentDashboardData', note: 'Everything it draws: runs by hour, recent runs with their steps, agents, models, tools, latency, spend, issues, deploys and logs.' },
      { name: 'state', type: "'live' | 'loading' | 'empty' | 'error'", default: "'live'", note: 'What to show while data is on its way, when there is none yet, or when it failed to load.' },
      { name: 'title', type: 'string', default: "'Agents'", note: 'The name in the header.' },
      { name: 'initialTab', type: "'Overview' | 'Logs' | 'Spend'", default: "'Overview'", note: 'The view it opens on.' },
      { name: 'framed', type: 'boolean', default: 'true', note: 'Draw its own rounded card. Turn off when it fills a page.' },
      { name: 'onRetryRun', type: '(run: Run) => Promise<void> | void', note: 'Called when a person approves a retry. Reject the promise and the sheet says the retry failed.' },
      { name: 'onReload', type: '() => void', note: 'Called from Try again in the error state.' },
      { name: 'subscribeLogs', type: '(push: PushLog) => () => void', note: 'Stream new log lines in: call push with each line, and return a function that stops the stream.' },
    ],
    recipe: {
      label: 'With the AI SDK',
      code: `// lib/agents.ts: record every generateText and streamText call
import { registerTelemetry } from "ai"
import { createAgentRecorder } from "@/components/detent/blocks/agent-dashboard/ai-sdk"

export const agents = createAgentRecorder({
  pricing: { "claude-sonnet-5.5": { input: 3, output: 15 } }, // $ per 1M tokens; AI Gateway cost is read on its own
  onRecord: (run) => {}, // save finished runs to your database here
})
registerTelemetry(agents.telemetry)

// Name each agent where you call the model
await generateText({ model, tools, prompt, telemetry: { functionId: "Support" } })

// app/api/agents/route.ts
import { agents } from "@/lib/agents"
export const GET = (req: Request) => {
  const timeZone = new URL(req.url).searchParams.get("tz") ?? undefined // the viewer's day and hours, not the server's
  return Response.json(agents.snapshot({ timeZone, cap: 40, deploys: [{ at: "2026-11-17T14:14:00Z", label: "v41" }] }))
}

// app/api/agents/logs/route.ts
import { logStream } from "@/components/detent/blocks/agent-dashboard/ai-sdk"
export const GET = (req: Request) => logStream(agents, req.signal, new URL(req.url).searchParams.get("tz") ?? undefined)

// app/agents/page.tsx
"use client"
import { useEffect, useState } from "react"
import { AgentDashboard } from "@/components/detent/blocks/agent-dashboard/AgentDashboard"
import { subscribeToLogs } from "@/components/detent/blocks/agent-dashboard/ai-sdk"
import type { AgentDashboardData } from "@/components/detent/blocks/agent-dashboard/types"

const tz = Intl.DateTimeFormat().resolvedOptions().timeZone
const logs = subscribeToLogs(\`/api/agents/logs?tz=\${tz}\`)

export default function Page() {
  const [data, setData] = useState<AgentDashboardData>()
  const [failed, setFailed] = useState(false)
  const load = () => fetch(\`/api/agents?tz=\${tz}\`).then((r) => r.json()).then(setData, () => setFailed(true))
  useEffect(() => void load(), [])
  return <AgentDashboard data={data} autoplay={false} state={failed ? "error" : data ? "live" : "loading"} subscribeLogs={logs} onReload={() => (setFailed(false), load())} />
}

// Runs saved elsewhere? Build the same page from them:
// toDashboard(records, { cap: 40, yesterday })`,
    },
  },
  {
    id: 'support-inbox',
    name: 'Support inbox',
    short: 'An inbox the AI went through first',
    component: 'Inbox',
    kind: 'app',
    window: 'Detent Inbox',
    line: 'A support inbox the AI has already been through. Everything sorted, replies drafted with their sources, and nothing in the list ever moves.',
    details: [
      'New conversations are sorted as you watch: each takes its label in turn, and the one line above the list says what the assistant did.',
      'Wherever a reply is needed there’s one waiting, written from what the assistant looked up, with those sources named under it.',
      'The draft streams in with every word already holding its place, so the lines never re-wrap while it writes. Then it’s yours to edit.',
      'Shorter rewrites it in place. Send, and the reply lands in the thread while the box says it’s done.',
      'A thank-you gets no draft, only a suggestion to close it. Rows never move: sorting, drafting and finishing all happen inside a row’s own space.',
      'Below 1152px the views fold away; below 768px the conversation opens over the list, with a way back.',
    ],
    keys: [
      ['⌘ ↵', 'Send the reply'],
      ['E', 'Mark done'],
      ['J K', 'Next and previous'],
    ],
    props: [
      assistant,
      product,
      { name: 'conversations', type: 'Conversation[]', note: 'What to work through, newest first: sender, message, label, and the draft or the reason to close.' },
      { name: 'onSend', type: '(conversation: Conversation, text: string) => void', note: 'Called with the conversation and the reply a person sends.' },
      { name: 'onDone', type: '(conversation: Conversation) => void', note: 'Called when a person closes a conversation without replying.' },
    ],
  },
  {
    id: 'onboarding',
    name: 'Onboarding',
    short: 'Four steps to a real workspace',
    component: 'Onboarding',
    kind: 'flow',
    window: 'Detent',
    line: 'A new workspace in four steps, each leaving something real behind: tools connected, the team invited, a first agent created and watched doing its first job.',
    details: [
      'Connecting a tool says what it’s waiting for, then names the account it joined.',
      'Teammates already in your GitHub organization are suggested, each with their orb; one press adds them, one more sends the invites.',
      'Templates show which of their tools you’ve connected and fade the ones you haven’t, so the right first agent is obvious.',
      'The new agent does its first job in front of you, step by step, before you hand it anything real.',
      'One question at a time, set in the middle of the page in two tones, with its answer and the way on right under it; four segments at the top fill as steps finish.',
      'Beside the steps, the workspace is a real window that comes alive: tools land in its sidebar, people join, the agent appears, and its activity says what you did, ending with the first run, live.',
      'Below 1024px the window folds away and the first run plays beside the question instead.',
    ],
    props: [
      { ...product, note: 'The product being set up.' },
      { ...assistant, note: 'What the first agent is called.' },
      { name: 'workspace', type: 'string', default: "'Harbor'", note: 'The workspace being set up, named in the preview.' },
      { name: 'tools', type: 'Tool[]', note: 'The tools on offer, each with the account it connects to.' },
      { name: 'teammates', type: 'Teammate[]', note: 'People suggested for an invite, e.g. from the GitHub organization.' },
      { name: 'onConnect', type: '(tool: App) => void', note: 'Called with a tool’s id when a person connects it.' },
      { name: 'onInvite', type: '(emails: string[]) => void', note: 'Called with the addresses a person invites.' },
      { name: 'onComplete', type: '(setup: { tools: App[]; invited: string[]; agent: string }) => void', note: 'Called when setup finishes, with what was connected, who was invited and the agent created.' },
    ],
  },
  {
    id: 'sign-in',
    name: 'Sign in',
    short: 'One press, or a code by email',
    component: 'SignIn',
    kind: 'flow',
    window: 'Detent',
    chrome: 'titled',
    line: 'Google or GitHub in one press, or a code by email. Then pick a workspace and you’re in.',
    details: [
      'Google and GitHub sit first, with their real marks. GitHub asks for consent the way GitHub does: who’s asking, exactly what they’ll see, and one green button.',
      'The email code arrives the way it does on a phone: a notification you can tap, and a suggestion under the field that fills it in.',
      'Every stage holds the same place and crossfades, so nothing on the page moves between them.',
      'The line under the email field is held for the hint or the error, so the button below it never jumps.',
      'A wrong code shakes and clears from the end; a right one fuses the cells and sweeps green.',
      'Beside the form, what’s waiting on the other side keeps its shape with its words redacted. Once you’re in, the rows come into focus one by one, each in the space it already had.',
      'Below 896px the form has the window to itself. The providers, the product, the workspaces and what’s waiting are all props.',
    ],
    keys: [
      ['Enter', 'Continue'],
      ['⌘ V', 'Paste a code'],
    ],
    props: [
      { ...product, note: 'The product being signed in to: the heading, the mark’s label, the email and the consent sheet.' },
      { name: 'providers', type: "('google' | 'github')[]", default: "['google', 'github']", note: 'The one-press providers, in order. An empty list leaves email on its own.' },
      { name: 'workspaces', type: 'Workspace[]', note: 'The workspaces to choose from once you’re in: a name, a line under it and a hue.' },
      { name: 'waiting', type: 'Waiting[]', note: 'What’s waiting on the other side, beside the form and redacted until a person is in. An empty list gives the form the whole window.' },
      { name: 'onComplete', type: '(workspace: Workspace) => void', note: 'Called with the workspace a person picks.' },
    ],
  },
  {
    id: 'settings',
    name: 'Settings',
    short: 'Workspace, members, keys and security',
    component: 'Settings',
    kind: 'app',
    window: 'Detent · Settings',
    line: 'A whole settings area where every page is real: API keys with spend this month, members with roles, the workspace, and security with a careful danger zone.',
    details: [
      'Every item in the sidebar is a page that works. Keys and people are dense tables with a search, owners and last use; the workspace and security are short forms whose Save only wakes once something has changed.',
      'Each key shows its spend against its monthly limit as a row of cells that warm toward amber as it nears the limit, so the one about to run out is the one you notice.',
      'A new key is made in a side sheet in three steps, details, review and secret, and the review shows the same request as a curl call, filled in with what you chose.',
      'A new key is shown once, and it decrypts into place, one character settling after another, so you know it’s real.',
      'Copying it blooms once; the new key lands at the top of the list with a soft highlight that fades as you take it in.',
      'Rotating changes the key in place, column by column, and keeps the old one working for a day, with the time left counting down beside it.',
      'Invites arrive as pending, with a way to resend, and never reorder the people already there.',
      'Deleting the workspace takes a deliberate hold, and even then there’s a week to undo it.',
      'The sheet opens over the list, not over the page, so the sidebar stays where it was; Escape closes it until the secret is showing.',
    ],
    keys: [
      ['Enter', 'Create the key'],
      ['Space', 'Hold to delete'],
    ],
    props: [
      { name: 'workspace', type: 'string', default: "'Harbor'", note: 'The workspace’s name, in the danger zone.' },
      assistant,
      { name: 'keys', type: 'ApiKey[]', note: 'The keys to list, each with an optional owner (a member id), spend as [used, limit] and expired flag. Only a prefix and the last four characters are ever shown.' },
      { name: 'members', type: 'Member[]', note: 'The people in the workspace, with their roles.' },
      { name: 'onCreateKey', type: '(key: ApiKey) => void', note: 'Called with a new key once it’s made. The secret never leaves the sheet.' },
      { name: 'onRotateKey', type: '(id: string) => void', note: 'Called with a key’s id when a person rotates it.' },
      { name: 'onInvite', type: '(email: string) => void', note: 'Called with the address a person invites.' },
      { name: 'onDeleteWorkspace', type: '(deleted: boolean) => void', note: 'Called when a person holds to delete, and with false if they undo it.' },
    ],
  },
  {
    id: 'code-review',
    name: 'Code review',
    short: 'Comments answered with changes',
    component: 'CodeReview',
    kind: 'app',
    window: 'Detent Review',
    line: 'A pull request where the agent answers your comments with a change you can apply in one press.',
    details: [
      'A comment sits on the line it’s about. The agent answers in the thread, a word at a time, with the reasoning first.',
      'Its suggested change is shown in full before you take it, and its space is held while it writes, so nothing jumps when it appears.',
      'Apply it and the line lands in the diff as a marked edit with one sweep of green; the lines below glide down to make room.',
      'The thread resolves to one line you can reopen, and the file counts as viewed.',
      'A new commit means every check runs again, one segment at a time, and the review turns from changes requested to approved.',
      'The files already viewed sit folded above the one being discussed, and the activity only ever grows at the bottom, in room held for it, so nothing on the page moves.',
      'Below 768px the file list folds away; below 1152px the summary moves under the diff.',
    ],
    props: [assistant, { name: 'onApply', type: '() => void', note: 'Called when a person applies the suggested change.' }, { name: 'onMerge', type: '() => void', note: 'Called when a person merges, once it’s approved and every check has passed.' }],
  },
  {
    id: 'incident',
    name: 'Incident',
    short: 'A drop, its cause and the fix on one line',
    component: 'IssueRecord',
    kind: 'app',
    window: 'Harbor Incidents',
    line: 'An incident page built around the number that broke. Every event in the activity is pinned to the line it changed, from the first drop to the fix going out.',
    details: [
      'The metric that broke leads the page: what it is now, what it was before the release, and the gap shaded between them.',
      'Each event sits on the line at the moment it happened. Hover one in the activity and its point lifts with a label; hover a point and its event lights up.',
      'The cause arrives as a sentence with the file under it, folded open on the two lines that changed.',
      'The fix is a pull request whose checks fill one segment at a time. Only when they are green does one question appear above the composer: ship it, or not now.',
      'Ship it and the line draws its way back up in green while the number rolls to where it was, and the status turns Fixed.',
      'Status, priority and owner are menus, and every change you make lands in the activity with your name. J and K move between incidents.',
      'Below 768px the two panels stack and the page scrolls as one.',
    ],
    keys: [
      ['J', 'Next incident'],
      ['K', 'Previous incident'],
      ['Esc', 'Close a menu'],
    ],
    props: [
      { name: 'incidents', type: 'Incident[]', note: 'The incidents to page through. The first one plays its events in order, runs its fix’s checks and asks to ship.' },
      { name: 'people', type: 'IncidentPerson[]', note: 'Who can own an incident or comment. Each has an id, a name, and an optional photo or hue for the initial.' },
      { name: 'me', type: 'string', default: "'hana'", note: 'The id of the person using it. Their changes and notes are signed with this name.' },
      { name: 'assistant', type: 'string', default: "'Harbor'", note: 'What the watcher that notices drops and opens fixes is called.' },
      { name: 'product', type: 'string', default: "'Harbor'", note: 'The product’s name beside its mark.' },
      { name: 'onShip', type: '(incident: Incident) => void', note: 'Called once the fix is live, with the incident now marked fixed.' },
      { name: 'onStatusChange', type: '(incident: Incident, status: IncidentStatus) => void', note: 'Called when someone picks a new status.' },
      { name: 'onComment', type: '(incident: Incident, text: string) => void', note: 'Called when someone posts a note.' },
    ],
  },
  {
    id: 'workflow',
    name: 'Workflow canvas',
    short: 'Build an AI support workflow, then run it',
    component: 'WorkflowCanvas',
    kind: 'app',
    window: 'Workflows',
    line: 'A canvas where a support team builds the workflow behind its AI replies: the ticket, the rules, what the agent may read, the model, a check, a person who approves and the reply. Wire it, run it, and watch the reply write itself.',
    details: [
      'Add steps from a menu, drag them by their heading, double-click to rename, and drag from an output to an input to wire them. Ports and wires are coloured by what flows through them.',
      'Inside steps, write rules and switch each between do and don’t, add sources and turn them on or off, and cycle the model, tone and refund limit.',
      'Put a teammate on a step, a rule or a source: their flag and colour sit on it, and a click takes them off.',
      'Run plays whatever is on the canvas. Steps light in waves, a Check sends the run down one branch and dims the other, and the strip shows the step at work, the time and the cost.',
      'Pinch or ⌘-scroll to zoom toward the pointer; scroll or drag the empty canvas to pan. On a phone it opens readable and pinches with two fingers.',
      'Every step is reachable from the keyboard. With reduced motion the run lands on its result at once.',
    ],
    keys: [
      ['⌘ Enter', 'Run the workflow'],
      ['Delete', 'Remove the selected step or wire'],
      ['Enter', 'Rename the focused step'],
      ['Arrows', 'Move the focused step'],
      ['Esc', 'Let go of the selection'],
    ],
    props: [
      { name: 'title', type: 'string', default: "'Support replies'", note: 'The workflow’s name in the header.' },
      { name: 'defaultWorkflow', type: 'Workflow', note: 'The steps and wires it opens with. Each step has an id, a type, a position and the content its type holds.' },
      { name: 'people', type: 'Record<string, Person>', note: 'The teammates who can be put on steps, rules and sources: a name, a colour and an optional photo.' },
      { name: 'storageKey', type: 'string', note: 'When set, edits are kept in localStorage under this key and come back on reload.' },
      { name: 'onChange', type: '(workflow: Workflow) => void', note: 'Called with the whole workflow after every edit.' },
      { name: 'onRun', type: '(plan: RunPlan) => void', note: 'Called when a run starts, with when each step runs and which branch each Check takes.' },
    ],
  },
  {
    id: 'match-review',
    name: 'Match review',
    short: 'An invoice checked against its order',
    component: 'MatchReview',
    kind: 'app',
    window: 'Lumen Payables',
    line: 'An invoice laid against its purchase order before it’s paid. Each difference sits on its line with the words that explain it, and is settled on its own.',
    details: [
      'The invoice is the page. Every line that differs from the order is marked where it is, with the order’s figure beside it and the reason it was flagged: over the rate, more than ordered, or not on the order at all.',
      'Differences inside the tolerance pass quietly; a rate far over the order or any quantity past it blocks payment. The rules are a prop.',
      'Each difference is accepted or disputed on its own, and the total to pay recounts as you go. Disputing a line corrects the invoice in place.',
      'The passages that explain a difference are found in the order and the emails and marked there. Open one from the line and it scrolls to the words.',
      'The agent suggests what to do with a confidence. When only a person can know, it asks them instead and shows no score until they answer.',
      'Deciding needs a reason where the action asks for one. Undo takes it back for five seconds, and every step lands in the history.',
      'From 860px the invoice and its sources sit side by side; below 768px the decision panel stacks under the invoice and keeps its button in reach.',
    ],
    keys: [
      ['⌘ Enter', 'Decide'],
      ['1–9', 'Open a document'],
      [']', 'Show or hide the decision panel'],
      ['Esc', 'Back to the invoice'],
    ],
    props: [
      { name: 'data', type: 'MatchCase', note: 'The invoice and its order: the lines on each side, the documents (invoice, order, emails) with the passages that explain each line, the suggestion, the actions and the history. Defaults to the demo case.' },
      { name: 'state', type: "'live' | 'loading' | 'empty' | 'error'", default: "'live'", note: 'Every state in the same frame. Error keeps the order and history readable while the invoice retries.' },
      { name: 'rules', type: 'Rules', note: 'When a difference passes, warns or blocks payment: a rate tolerance, a rate past which it blocks, and how far over the ordered quantity is allowed.' },
      { name: 'assistant', type: 'string', default: "'Ledger'", note: 'What the agent that matched the invoice is called, beside its suggestion and in the passages it cited.' },
      { name: 'you', type: 'Person', note: 'The person deciding, as they appear in the history.' },
      { name: 'onAsk', type: '(question: Question) => void', note: 'Called when the person asks the suggested question. Pass data again with answer set and the suggestion updates.' },
      { name: 'onDecide', type: '(decision: MatchDecision | null) => void', note: 'Called with the action, reason, note, each line’s choice and the total once decided, and with null if it’s undone.' },
      { name: 'onRetry', type: '() => void', note: 'Called when a person presses Try again while the invoice failed to load.' },
    ],
  },
]

if (process.env.NODE_ENV !== 'production' && BLOCK_IDS.length !== BLOCKS.length) console.error(`block-ids.ts lists ${BLOCK_IDS.length} blocks, blocks.ts has ${BLOCKS.length}. Keep them in step.`)

export const SOON: { name: string; kind: BlockKind; line: string }[] = []

export const block = (id: string) => BLOCKS.find((b) => b.id === id)

export const BLOCK_GROUPS = (['app', 'flow', 'section'] as const).map((k) => ({ k, items: BLOCKS.filter((b) => b.kind === k) }))
export const BLOCK_ORDER = BLOCK_GROUPS.flatMap((g) => g.items)
