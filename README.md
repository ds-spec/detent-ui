<p>
  <a href="https://detentui.com?utm_source=github&utm_medium=readme"><img src="src/app/icon.svg" alt="Detent UI logo" width="40" height="40" /></a>
</p>

<h1>Detent UI</h1>

<p><strong>React components, blocks and templates for AI products.</strong><br />
Agent runs, approvals, prompts, diff review and charts, finished down to the motion and the empty state. Installed with the shadcn CLI as source you own.</p>

<p>
  <a href="https://detentui.com/components?utm_source=github&utm_medium=readme"><b>Browse the components</b></a> &nbsp;·&nbsp;
  <a href="https://detentui.com/docs?utm_source=github&utm_medium=readme">Get started</a> &nbsp;·&nbsp;
  <a href="https://detentui.com/templates/detent?utm_source=github&utm_medium=readme">Try the live app</a> &nbsp;·&nbsp;
  <a href="https://detentui.com/pro?utm_source=github&utm_medium=readme"><b>Pro, $149 once</b></a> &nbsp;·&nbsp;
  <a href="https://detentui.com/blocks?utm_source=github&utm_medium=readme">Blocks</a> &nbsp;·&nbsp;
  <a href="https://detentui.com/templates?utm_source=github&utm_medium=readme">Templates</a> &nbsp;·&nbsp;
  <a href="#built-for-ai-coding-agents">MCP</a>
</p>

<p>
  <a href="LICENSE"><img src="https://img.shields.io/badge/licence-MIT-18181b" alt="Free components: MIT licence" /></a>
  <a href="https://ui.shadcn.com/docs/registry"><img src="https://img.shields.io/badge/shadcn-registry-18181b" alt="Installs from a shadcn registry" /></a>
  <img src="https://img.shields.io/badge/React-19-18181b" alt="React 19" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-v4-18181b" alt="Tailwind CSS v4" />
  <a href="https://mcptry.com/servers/io.github.ds-spec/detent"><img src="https://mcptry.com/badge/io.github.ds-spec/detent" alt="Detent MCP server on mcptry" /></a>
</p>

<a href="https://detentui.com/blocks/agent-dashboard?utm_source=github&utm_medium=readme">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="assets/readme/hero-dark.jpg" />
    <img src="assets/readme/hero-light.jpg" alt="Two real Detent UI pieces: the Agent dashboard block (302 runs today, 9 failed, a runs-by-hour chart and run time against a 10s limit) and the Diff review component, where an agent's change to refunds.ts is accepted or rejected hunk by hunk" width="100%" />
  </picture>
</a>

<sub>The Agent dashboard block and the Diff review component, as they render on <a href="https://detentui.com?utm_source=github&utm_medium=readme">detentui.com</a>. Not mockups.</sub>

**Try one in 10 seconds:**

```bash
npx shadcn@latest add https://detentui.com/r/models
```

If Detent saves you time, a ⭐ on this repo helps other developers find it.

## What is Detent UI?

Detent UI is a React component library for AI products and SaaS apps. It covers the parts of an AI product that are hard to design well: the prompt that starts an agent, the run you watch, the approval before it acts, the review of what it changed, and the charts that say what moved.

- **Components** are single pieces: a prompt box, a model picker, a diff review, a forecast chart.
- **Blocks** are whole screens built from them: an agent dashboard, a support inbox, evals, code review.
- **Templates** are complete apps and landing pages to start from.

Everything installs with the [shadcn CLI](https://ui.shadcn.com/docs/cli). The TypeScript source lands in your project, takes your theme, and is yours to change. <!-- count:free -->25<!-- /count --> components and <!-- count:freeBlocks -->5<!-- /count --> blocks are free under the MIT licence; [Detent Pro](https://detentui.com/pro?utm_source=github&utm_medium=readme) adds the rest.

## Free and Pro

Start free. Pro unlocks the whole library.

| | Free | [Detent Pro](https://detentui.com/pro?utm_source=github&utm_medium=readme) |
| --- | --- | --- |
| Components | 25 | All 49 (24 more) |
| Blocks | 5 page sections | All 21 (16 more: app screens, flows and sections) |
| Templates | — | 2: the Detent agent app and the Dusk landing page |
| Licence | [MIT](LICENSE) | [Detent licence](https://detentui.com/licence?utm_source=github&utm_medium=readme): one person, unlimited personal and commercial projects, client work included, no redistribution |
| Price | Free | **$149 one-time** (plus tax where it applies), every update for life. [Get Pro](https://detentui.com/pro?utm_source=github&utm_medium=readme) |
| Install | `npx shadcn@latest add https://detentui.com/r/<name>` | `npx shadcn@latest add @detent-pro/<name>` with a Pro key ([setup](https://detentui.com/docs?utm_source=github&utm_medium=readme#pro)) |

Pro adds the agent screens (agent dashboard, agent chat with tool approvals, evals, code review, task to merge, incident, workflow, support inbox, voice mode, voice session), the data screens (data table, calendar, settings, onboarding, metered pricing, live features) and the advanced charts (radar, lasso scatter, dot histogram, funnel, revenue bridge, cash forecast, ask your data).

Pro source lives in a private repository. Without it, this repository still builds and runs: each Pro preview becomes a locked stand-in from `src/locked`.

[Explore Detent Pro →](https://detentui.com/pro?utm_source=github&utm_medium=readme)

## See it working

Every image below is a screenshot of the real piece. Click one to use it live.

### AI agent interfaces

<table>
  <tr>
    <td width="50%" valign="top">
      <a href="https://detentui.com/components/diff?utm_source=github&utm_medium=readme"><img src="assets/readme/diff.jpg" alt="Diff review component reviewing an AI agent's change to refunds.ts, with three hunks marked accepted, accepted and rejected" /></a>
      <br /><b><a href="https://detentui.com/components/diff?utm_source=github&utm_medium=readme">Diff review</a></b> · Free<br />
      <sub>Code an agent wants to change, reviewed hunk by hunk, unified or split.</sub>
    </td>
    <td width="50%" valign="top">
      <a href="https://detentui.com/components/models?utm_source=github&utm_medium=readme"><img src="assets/readme/models.jpg" alt="Model and effort picker listing Flash, Pro, Code and Max with time and cost per answer at Max effort" /></a>
      <br /><b><a href="https://detentui.com/components/models?utm_source=github&utm_medium=readme">Model &amp; effort</a></b> · Free<br />
      <sub>Pick a model and drag how hard it thinks; time and cost update as you drag.</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <a href="https://detentui.com/components/trace?utm_source=github&utm_medium=readme"><img src="assets/readme/trace.jpg" alt="Run waterfall showing a refund agent run of 9.18 seconds, half of it waiting on the user, with each step on its own time track" /></a>
      <br /><b><a href="https://detentui.com/components/trace?utm_source=github&utm_medium=readme">Run waterfall</a></b> · Pro<br />
      <sub>An agent run as one bar of where the time went, then every step in plain words.</sub>
    </td>
    <td width="50%" valign="top">
      <a href="https://detentui.com/components/voicenote?utm_source=github&utm_medium=readme"><img src="assets/readme/voicenote.jpg" alt="Voice note player with a dotted waveform at 0:13 of 0:17, 1.5x speed and a transcript that follows the voice" /></a>
      <br /><b><a href="https://detentui.com/components/voicenote?utm_source=github&utm_medium=readme">Voice note</a></b> · Free<br />
      <sub>A voice reply with a waveform that inks in and a transcript that follows word by word.</sub>
    </td>
  </tr>
</table>

<a href="https://detentui.com/components/diff?utm_source=github&utm_medium=readme"><img src="assets/readme/diff-review.gif" alt="Diff review playing: changed lines stream in, the view slides from unified to split, each hunk is accepted or rejected, and the change is applied" width="560" /></a>

<sub>Diff review playing through on its own: lines stream in, verdicts stamp down, the change is applied.</sub>

More: [Prompt box](https://detentui.com/components/prompt?utm_source=github&utm_medium=readme), [Prompt tray](https://detentui.com/components/prompt-tray?utm_source=github&utm_medium=readme), [Rewrite](https://detentui.com/components/rewrite?utm_source=github&utm_medium=readme), [Agent canvas](https://detentui.com/components/agent-canvas?utm_source=github&utm_medium=readme), [Agent wallet](https://detentui.com/components/agent-wallet?utm_source=github&utm_medium=readme), [Support chat](https://detentui.com/components/support-chat?utm_source=github&utm_medium=readme). All of them, by the job they do: [detentui.com/ai-agent-ui](https://detentui.com/ai-agent-ui?utm_source=github&utm_medium=readme).

### Charts that say what changed

<table>
  <tr>
    <td width="50%" valign="top">
      <a href="https://detentui.com/components/chart?utm_source=github&utm_medium=readme"><img src="assets/readme/chart.jpg" alt="Baseline line chart reading Since Sep 27, up $9,800 by Oct 8, or 19.4%, with the line above the baseline shaded blue" /></a>
      <br /><b><a href="https://detentui.com/components/chart?utm_source=github&utm_medium=readme">Baseline chart</a></b> · Free<br />
      <sub>Click any day and it becomes the baseline; the sentence reads again from there.</sub>
    </td>
    <td width="50%" valign="top">
      <a href="https://detentui.com/components/trend?utm_source=github&utm_medium=readme"><img src="assets/readme/trend.jpg" alt="Outlook chart with history as a line and the forecast as a widening band, reading By Oct 30, 17M to 26M tokens a day" /></a>
      <br /><b><a href="https://detentui.com/components/trend?utm_source=github&utm_medium=readme">Outlook chart</a></b> · Free<br />
      <sub>A forecast drawn as a band that widens where it is less certain.</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <a href="https://detentui.com/components/funnel?utm_source=github&utm_medium=readme"><img src="assets/readme/funnel.jpg" alt="Flow funnel from 48,200 visitors to 1,198 paid, with a headline saying a 36% trial rate adds 112 paying customers a month" /></a>
      <br /><b><a href="https://detentui.com/components/funnel?utm_source=github&utm_medium=readme">Flow funnel</a></b> · Pro<br />
      <sub>Pull a step wider and the headline says what a better rate is worth.</sub>
    </td>
    <td width="50%" valign="top">
      <a href="https://detentui.com/components/histogram?utm_source=github&utm_medium=readme"><img src="assets/readme/histogram.jpg" alt="Dot histogram of response times with 8.4% of requests slower than an 892ms target, the slow dots in red" /></a>
      <br /><b><a href="https://detentui.com/components/histogram?utm_source=github&utm_medium=readme">Dot histogram</a></b> · Pro<br />
      <sub>A distribution stacked from dots; drag the target and everything past it turns red.</sub>
    </td>
  </tr>
</table>

More: [Metric explainer](https://detentui.com/components/metric?utm_source=github&utm_medium=readme), [Revenue bridge](https://detentui.com/components/bridge?utm_source=github&utm_medium=readme), [Goal numerals](https://detentui.com/components/rings?utm_source=github&utm_medium=readme), [Shift](https://detentui.com/components/shift?utm_source=github&utm_medium=readme), [Lasso scatter](https://detentui.com/components/scatter?utm_source=github&utm_medium=readme), [Matchup radar](https://detentui.com/components/radar?utm_source=github&utm_medium=readme). All the charts, and when to use a charting library instead: [detentui.com/react-chart-components](https://detentui.com/react-chart-components?utm_source=github&utm_medium=readme).

### Whole screens

<table>
  <tr>
    <td width="50%" valign="top">
      <a href="https://detentui.com/blocks/support-inbox?utm_source=github&utm_medium=readme"><img src="assets/readme/support-inbox.jpg" alt="Support inbox block with conversations sorted by label and an AI-drafted reply to a customer asking about SSO" /></a>
      <br /><b><a href="https://detentui.com/blocks/support-inbox?utm_source=github&utm_medium=readme">Support inbox</a></b> · Pro<br />
      <sub>An inbox the AI has already sorted, with replies drafted from their sources.</sub>
    </td>
    <td width="50%" valign="top">
      <a href="https://detentui.com/blocks/evals?utm_source=github&utm_medium=readme"><img src="assets/readme/evals.jpg" alt="Evals block comparing prompt v12 against v13 case by case, with pass rate, time to answer, cost per answer and regressions" /></a>
      <br /><b><a href="https://detentui.com/blocks/evals?utm_source=github&utm_medium=readme">Evals</a></b> · Pro<br />
      <sub>A candidate prompt against the one in production, case by case, before it ships.</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <a href="https://detentui.com/blocks/code-review?utm_source=github&utm_medium=readme"><img src="assets/readme/code-review.jpg" alt="Code review block showing a pull request where the agent answers a review comment with a change" /></a>
      <br /><b><a href="https://detentui.com/blocks/code-review?utm_source=github&utm_medium=readme">Code review</a></b> · Pro<br />
      <sub>A pull request where the agent answers your comments with a change you apply in one press.</sub>
    </td>
    <td width="50%" valign="top">
      <a href="https://detentui.com/blocks/task-to-merge?utm_source=github&utm_medium=readme"><img src="assets/readme/task-to-merge.jpg" alt="Task to merge block with an issue's activity, the agent's changes, a passing test run and a deploy approval" /></a>
      <br /><b><a href="https://detentui.com/blocks/task-to-merge?utm_source=github&utm_medium=readme">Task to merge</a></b> · Pro<br />
      <sub>A task from plan to merged pull request, with one approval on the way.</sub>
    </td>
  </tr>
</table>

### Templates

<table>
  <tr>
    <td width="50%" valign="top">
      <a href="https://detentui.com/templates/detent?utm_source=github&utm_medium=readme"><img src="assets/readme/template-detent.jpg" alt="Detent agent app template with sessions in a sidebar and a thread where the agent reports tests passing and an opened pull request" /></a>
      <br /><b><a href="https://detentui.com/templates/detent?utm_source=github&utm_medium=readme">Detent</a></b> · App template · Pro<br />
      <sub>An AI agent workspace: sessions, a thread that shows its work, approvals, a composer with tools.</sub>
    </td>
    <td width="50%" valign="top">
      <a href="https://detentui.com/templates/dusk?utm_source=github&utm_medium=readme"><img src="assets/readme/template-dusk.jpg" alt="Dusk landing page template for a backend and security agent, headlined The backend agent for AI-built software" /></a>
      <br /><b><a href="https://detentui.com/templates/dusk?utm_source=github&utm_medium=readme">Dusk</a></b> · Landing page · Pro<br />
      <sub>A landing page for an AI agent product, in light and dark.</sub>
    </td>
  </tr>
</table>

## Why Detent UI

- **Finished, not started.** Each piece arrives with its states, real copy and motion worked out, so it looks right the first time it renders in your app.
- **One idea per piece.** A chart says what changed in a sentence above it. A diff is reviewed hunk by hunk. A model picker shows the cost of thinking harder before you send.
- **Motion that respects people.** Pieces animate with [Motion](https://motion.dev) and calm down under `prefers-reduced-motion` once you wrap your app in `MotionConfig`.
- **Your theme, your code.** Installed with the shadcn CLI, the source lives in your repo and reads your shadcn theme tokens in light and dark. The code is yours to read and change, not a dependency you work around.
- **Readable by coding agents.** An MCP server, `llms.txt` and a markdown copy of every page tell Cursor, Claude Code and others which piece to use and how.

## Get started

**Requirements:** React 19 and Tailwind CSS v4, in a project set up for shadcn (`npx shadcn@latest init`). We test on Next.js App Router; Vite with React works the same way.

Install a free component:

```bash
npx shadcn@latest add https://detentui.com/r/models
```

The source lands in `components/detent`. The first install also adds the Detent theme, and anything a piece depends on, such as `motion`, comes with it.

Use it:

```tsx
'use client'

import { useState } from 'react'
import { ModelPicker } from '@/components/detent/components/models/ModelPicker'
import type { Model, ModelValue } from '@/components/detent/components/models/ModelPicker'

// time is seconds per answer, cost is dollars per answer, at the middle effort
const models: Model[] = [
  { id: 'flash', name: 'Flash', blurb: 'For simple asks', time: 1.4, cost: 0.002, reasons: false },
  { id: 'pro', name: 'Pro', blurb: 'The everyday default', time: 4, cost: 0.012 },
  { id: 'max', name: 'Max', blurb: 'For hard problems', time: 11, cost: 0.06 },
]

export function ChooseModel() {
  const [value, setValue] = useState<ModelValue>({ model: 'pro', effort: 1 })
  return <ModelPicker models={models} value={value} onChange={setValue} />
}
```

Wrap your app once so motion calms down for people who ask their device for less of it:

```tsx
import { MotionConfig } from 'motion/react'

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <MotionConfig reducedMotion="user">{children}</MotionConfig>
      </body>
    </html>
  )
}
```

Any other piece installs the same way: `npx shadcn@latest add https://detentui.com/r/<name>`. Each component's page on [detentui.com](https://detentui.com/components?utm_source=github&utm_medium=readme) has its props, a working example and its install command. The full walkthrough is in [Get started](https://detentui.com/docs?utm_source=github&utm_medium=readme).

## The free catalogue

<!-- count:free -->25<!-- /count --> components and <!-- count:freeBlocks -->5<!-- /count --> blocks, MIT licensed for personal and commercial work.

<details>
<summary><b>AI chat and agent UI</b> · 11 components</summary>
<br />

| Component | What it does | Install name |
| --- | --- | --- |
| [Prompt box](https://detentui.com/components/prompt?utm_source=github&utm_medium=readme) | AI chat input whose tray slides out to say what the model is doing | `prompt` |
| [Prompt tray](https://detentui.com/components/prompt-tray?utm_source=github&utm_medium=readme) | Agent composer: files as pills above the text, a + menu for modes and files, a thinking glyph while it works | `prompt-tray` |
| [Model & effort](https://detentui.com/components/models?utm_source=github&utm_medium=readme) | AI model picker: choose a model, drag how hard it thinks, see the cost | `models` |
| [Diff review](https://detentui.com/components/diff?utm_source=github&utm_medium=readme) | Review an AI agent's code change hunk by hunk, unified or split | `diff` |
| [Rewrite](https://detentui.com/components/rewrite?utm_source=github&utm_medium=readme) | Select a phrase, say how it should read, accept the AI rewrite with Tab | `rewrite` |
| [Voice note](https://detentui.com/components/voicenote?utm_source=github&utm_medium=readme) | Audio player with a waveform that inks in and a transcript that follows | `voicenote` |
| [Buddy](https://detentui.com/components/buddy?utm_source=github&utm_medium=readme) | An animated face for your AI assistant, with moods that react to the user | `buddy` |
| [AI calendar](https://detentui.com/components/week?utm_source=github&utm_medium=readme) | Week calendar where you add events by typing, with a live draft and clash warnings | `week` |
| [Tool call](https://detentui.com/components/tool-call?utm_source=github&utm_medium=readme) | One line for each tool an agent calls, live, and it never shifts | `tool-call` |
| [Citation](https://detentui.com/components/citation?utm_source=github&utm_medium=readme) | Source numbers that open on the exact line they came from | `citation` |
| [Agent status](https://detentui.com/components/agent-status?utm_source=github&utm_medium=readme) | One small mark for idle, working, needs you, blocked and done | `agent-status` |

</details>

<details>
<summary><b>Charts and data visualisation</b> · 5 components</summary>
<br />

| Component | What it does | Install name |
| --- | --- | --- |
| [Baseline chart](https://detentui.com/components/chart?utm_source=github&utm_medium=readme) | Interactive line chart: click any day to compare everything against it | `chart` |
| [Outlook chart](https://detentui.com/components/trend?utm_source=github&utm_medium=readme) | Forecast chart drawn as a confidence band that thins where it's less certain | `trend` |
| [Metric explainer](https://detentui.com/components/metric?utm_source=github&utm_medium=readme) | KPI card: the number, its change in words and the drivers behind it | `metric` |
| [Goal numerals](https://detentui.com/components/rings?utm_source=github&utm_medium=readme) | Goal progress as soft bars with big percentages, flicked through by month | `rings` |
| [Shift](https://detentui.com/components/shift?utm_source=github&utm_medium=readme) | Analytics breakdown as a list, bars or change, every number animating to its place | `shift` |

</details>

<details>
<summary><b>Inputs and interactions</b> · 6 components</summary>
<br />

| Component | What it does | Install name |
| --- | --- | --- |
| [Popup](https://detentui.com/components/popup?utm_source=github&utm_medium=readme) | Radial context menu that opens around your finger: press, slide, let go | `popup` |
| [Phrase](https://detentui.com/components/phrase?utm_source=github&utm_medium=readme) | Settings written as one sentence, with words to pick and numbers to drag | `phrase` |
| [Rewind](https://detentui.com/components/rewind?utm_source=github&utm_medium=readme) | Textarea with history you can scrub back through, deleted words returning in colour | `rewind` |
| [Upload](https://detentui.com/components/upload?utm_source=github&utm_medium=readme) | File upload dropzone: files tip the folder open and fall in as sheets | `upload` |
| [Live list](https://detentui.com/components/livelist?utm_source=github&utm_medium=readme) | Real-time collaborative checklist, each item arriving with who added it | `livelist` |
| [Vault](https://detentui.com/components/vault?utm_source=github&utm_medium=readme) | Web3 deposit and withdraw card with every wallet and chain state handled | `vault` |

</details>

<details>
<summary><b>Text and background effects</b> · 3 components</summary>
<br />

| Component | What it does | Install name |
| --- | --- | --- |
| [Halo bands](https://detentui.com/components/halo?utm_source=github&utm_medium=readme) | Glow background that restarts at every curved edge and follows the pointer | `halo` |
| [Announcement pill](https://detentui.com/components/announce?utm_source=github&utm_medium=readme) | The badge above a hero headline, with a line of light that runs round it once | `announce` |
| [Slice text](https://detentui.com/components/slices?utm_source=github&utm_medium=readme) | Animated text: strips fly in, align into letters, then cut apart around the pointer | `slices` |

</details>

<details>
<summary><b>Free blocks</b> · 5 page sections</summary>
<br />

| Block | What it is | Install name |
| --- | --- | --- |
| [FAQ](https://detentui.com/blocks/faq?utm_source=github&utm_medium=readme) | FAQ section, searched as you type | `faq` |
| [Testimonials](https://detentui.com/blocks/testimonials?utm_source=github&utm_medium=readme) | Testimonial section with the numbers behind each quote | `testimonials` |
| [Integrations](https://detentui.com/blocks/integrations?utm_source=github&utm_medium=readme) | Integrations grid: your stack, through glass | `integrations` |
| [Sign in](https://detentui.com/blocks/sign-in?utm_source=github&utm_medium=readme) | Sign-in page: one press, or a code by email | `sign-in` |
| [Call to action](https://detentui.com/blocks/cta?utm_source=github&utm_medium=readme) | CTA section: one line, and an email field to start | `cta` |

</details>

## Built for AI coding agents

Detent is set up so Cursor, Claude Code, Codex, Copilot and other agents pick the right piece and install it with the right props, instead of guessing.

### Agent skills

Two free skills that teach your coding agent product UI taste, so the screens it builds stop looking AI-made. They work in Claude Code, Cursor, Codex, Copilot and any agent that reads skills.

```bash
npx skills add ds-spec/detent-ui
```

- **`detent`** builds and improves dashboards, agent consoles, settings, pricing and landing pages so they read as a product, not a template, and uses Detent's components where they fit.
- **`ui-review`** runs a read-only design crit: screenshots in light, dark and on a phone, every template tell with file and line, a score out of 16 and the three fixes that matter most.

Both live in [`skills/`](skills), MIT.

### MCP server

A remote MCP server at `https://detentui.com/mcp`. Your agent can search the catalogue by what you're building, read a piece's doc (when to use it, props, a working example) and get the exact install command. It's free, read-only, and there's nothing to run.

```bash
claude mcp add --transport http detent https://detentui.com/mcp
```

In Cursor, add it to `.cursor/mcp.json`:

```json
{
  "mcpServers": {
    "detent": { "url": "https://detentui.com/mcp" }
  }
}
```

Anywhere else, add the same URL as an HTTP server. Tools: `find`, `get`, `install`, `check_key`, and `plan` (whole-screen plans, with a Pro key). Setup details: [docs › Use the MCP server](https://detentui.com/docs?utm_source=github&utm_medium=readme#mcp).

### llms.txt, markdown and Context7

- **[llms.txt](https://detentui.com/llms.txt)** lists every component with the command that installs it.
- **Markdown pages:** add `.md` to any page address, like [detentui.com/components/diff.md](https://detentui.com/components/diff.md), for when to use it, props and a typed example.
- **Context7:** indexed at [context7.com/ds-spec/detent-ui](https://context7.com/ds-spec/detent-ui).

## Compatibility

| | |
| --- | --- |
| React | 19 |
| Styling | Tailwind CSS v4, shadcn theme tokens, light and dark |
| Framework | Next.js App Router (tested); Vite with React |
| Language | TypeScript |
| Animation | [Motion](https://motion.dev), installed with the pieces that use it |
| Install | shadcn CLI, from `https://detentui.com/r/<name>`; listed in the shadcn registry index as `@detent` |
| Browsers | Tailwind CSS v4's baseline: Safari 16.4+, Chrome 111+, Firefox 128+ |

## Questions

<details>
<summary><b>Is Detent UI free?</b></summary>
<br />

Yes. The <!-- count:free -->25<!-- /count --> components and <!-- count:freeBlocks -->5<!-- /count --> blocks listed above are free and MIT licensed, for personal and commercial projects. Detent Pro is a one-time purchase for the rest.

</details>

<details>
<summary><b>How is Detent UI different from shadcn/ui?</b></summary>
<br />

shadcn/ui gives you the primitives: buttons, dialogs, inputs. Detent builds on the same CLI and theme to give you the finished, interactive pieces an AI product needs, such as a prompt box, a model picker, diff review, agent screens and explained charts. They work side by side in the same project.

</details>

<details>
<summary><b>Does it handle chat state or call an AI model?</b></summary>
<br />

No. Detent draws the interface. Chat state, streaming and model calls stay in your code or a library like the AI SDK. The free pieces take plain props, so they work with any backend; the Pro Agent chat block is wired to the AI SDK's `useChat`.

</details>

<details>
<summary><b>Does it work without Next.js?</b></summary>
<br />

Yes. The components are React 19 with Tailwind CSS v4. Next.js is what we test on; Vite with React works the same way, with the install paths adjusted.

</details>

<details>
<summary><b>Does it support dark mode and reduced motion?</b></summary>
<br />

Yes. Every piece follows your shadcn theme in light and dark, and respects `prefers-reduced-motion` through Motion's `MotionConfig`.

</details>

## Run the site locally

This repository is the source of [detentui.com](https://detentui.com?utm_source=github&utm_medium=readme) and the free components.

```bash
git clone https://github.com/ds-spec/detent-ui.git
cd detent-ui
npm install
npm run dev
```

| Folder | What's in it |
| --- | --- |
| `src/lab` | The free components and blocks, their demos, and the motion they share |
| `src/catalog` | What every piece is, and the registry the shadcn CLI installs from |
| `src/site` | The website around them: gallery, pages and code browser |
| `src/app` | The Next.js routes |
| `skills` | The `detent` and `ui-review` agent skills |
| `assets/readme` | The images in this README, captured from the live pieces |

## Issues and contributing

Found a bug or something that feels off? [Open an issue](https://github.com/ds-spec/detent-ui/issues). Small, specific reports help most: what you did, what you expected, and what happened. For a fix, open a pull request against `main` with a short note on what changed and a screenshot if it's visual.

If Detent saved you time, a star helps other developers find it.

## Licence

The free components and this site's code are [MIT](LICENSE). Detent Pro has its own [licence](https://detentui.com/licence?utm_source=github&utm_medium=readme).

[Website](https://detentui.com?utm_source=github&utm_medium=readme) · [Components](https://detentui.com/components?utm_source=github&utm_medium=readme) · [Blocks](https://detentui.com/blocks?utm_source=github&utm_medium=readme) · [Templates](https://detentui.com/templates?utm_source=github&utm_medium=readme) · [Docs](https://detentui.com/docs?utm_source=github&utm_medium=readme) · [Changelog](https://detentui.com/changelog?utm_source=github&utm_medium=readme) · [X](https://x.com/next_gendev)
