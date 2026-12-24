import { TEAMS } from '@/catalog/pro'

/* What agencies ask before they buy, in the words of the licence (/licence). The page shows these and its FAQPage
   schema reads the same list, so the two can't drift. Plain text: answer engines quote it as is. */
const sizes = TEAMS.map((t) => t.seats)
const prices = TEAMS.map((t) => `$${t.price}`)
const or = (xs: (string | number)[]) => `${xs.slice(0, -1).join(', ')} or ${xs[xs.length - 1]}`

export const AGENCY_QA: [string, string][] = [
  ['Can I use Detent in every client project?', `Yes. A Team licence covers unlimited projects for unlimited clients, commercial and paid client work included, from ${prices[0]} once. What you can’t do is resell or redistribute the components themselves as a kit.`],
  ['Can I hand the finished project to my client?', 'Yes. Hand over a finished project with Pro inside it: the licence goes with the project. What stays off limits is passing the source on as a kit or template.'],
  ['How many people does a Team licence cover?', `Team covers ${or(sizes)} people for ${or(prices)} once, each with everything in Pro. Seats can move to someone else at any time, and keys work in CI and shared repos. More than ten, write to us.`],
  ['What happens when someone leaves the team?', 'Their seat moves to someone else, any time, from your account. From then on they’re no longer covered, and the client work they shipped while they were covered can stay as it is.'],
  ['What stack does it need?', 'React 19, Tailwind CSS v4 and the shadcn CLI. Pieces install into an existing app, Next.js included, as source files in your project, with Motion for the animation. There is no npm design system to keep in step.'],
  ['Will it match each client’s brand?', 'Yes. Detent reads the shadcn theme in each project: the client’s primary colour becomes its accent, it uses their background, borders and muted text, and .dark turns it dark. Their fonts stay theirs.'],
  ['Who owns the code?', 'The code lands in the client’s project as source files, the same way shadcn components do. Change it, cut it down, rename it.'],
  ['Can my coding agent set it up?', 'Yes. Paste one setup prompt into Claude Code, Cursor or Codex and it connects Pro. Then ask for what the client needs and it installs the pieces and puts them in place.'],
]
