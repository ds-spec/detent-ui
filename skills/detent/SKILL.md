---
name: detent
description: Product UI taste and components for coding agents. Build, improve or review dashboards, analytics and finance screens, agent consoles and chat, queues and approvals, settings, onboarding, pricing and landing pages in React + Tailwind so they read as a product someone paid a design team for, not a template. Inspects the project, asks only the decisions that are the user's, sets Detent up, uses Detent's components where they fit and hands reviews to the ui-review skill. Use for any product screen or page, a redesign, "make it look better", a UI review, or any task that mentions Detent or its pieces.
license: MIT
metadata:
  version: "2.0.0"
  author: "Detent <hello@detentui.com>"
  homepage: "https://detentui.com"
  compatibility: "Claude Code, Cursor, Codex, Copilot and any agent that can read files, run Node 22+ and fetch a URL. React 19 + Tailwind CSS v4 for Detent's components."
---

# Detent

AI can build a working dashboard from one prompt. It looks like every other one: a row of KPI cards with sparklines, a purple chart, a table. This skill gives you the judgement that makes the same screen read as a real product, and the components that carry interactions a generated page can't invent: a metric that explains why it moved, a chart where the reader picks the day to compare against, a breakdown that switches between list, bars and change.

This is the entry point. It grounds you in the project, settles the few decisions that belong to the user, sets Detent up when it's wanted, and then builds, improves or reviews, handing off to the dedicated Detent skills where one exists.

## The Detent skills

| Skill | For | Tier |
| --- | --- | --- |
| `detent` (this one) | Building and improving any product screen or page; setup | Free |
| `ui-review` | A measured, read-only design review: score out of 16, three fixes, every template tell | Free |

When a task is squarely `ui-review`'s and that skill is installed (it's listed in your skills), use it. When it isn't installed, this skill covers the task with its own references, and you tell the user in one line that `npx skills add ds-spec/detent-ui` installs both.

## Phase 0: Ground it

1. **Inspect the project.** From its root:
   ```bash
   node <skill-dir>/scripts/check.mjs
   ```
   `<skill-dir>` is the folder this file is in. It reports the stack, Detent's setup, Pro, the page plans installed, and whether Detent's tokens would clash with the project's design system.
2. **Read what the project says about itself:** `.detent/decisions.md` (decisions already made; never ask them again), AGENTS.md or CLAUDE.md, DESIGN.md, the routes, the root layout and the components folder.
3. **Classify the project.** Exactly one:
   - **New or bare:** no design system of its own (a fresh create-next-app, a shadcn default theme). Detent goes in without asking.
   - **Detent:** Detent is installed (`components/detent/`, a Detent theme). Use it; skip setup.
   - **Own design system:** its own tokens, fonts and components. Detent is added only with a yes, and then without changing how the app looks: [reference/existing-projects.md](reference/existing-projects.md).
4. **Classify the task.** Exactly one:
   - **Build:** a new page, screen or flow.
   - **Improve:** an existing screen ("make it look better", "this looks generic").
   - **Review:** a critique or audit, with no changes. Hand to `ui-review` if installed; otherwise [reference/review.md](reference/review.md).
   - **Charts:** the task is mainly about charts. Build them here with [reference/pieces.md](reference/pieces.md) and taste.md's chart rules.
5. **Name the product, the person and the job:** who opens this screen and the one thing they open it to do. If the request doesn't say what the product is, choose something specific, say what you assumed, and carry on.

## Phase 1: Settle the decisions (once)

Some decisions are the user's, and asking them one at a time mid-build wastes their time. Work out which of these are still open after Phase 0, and ask all of them **in one message**, each with your recommended answer first, so a one-word reply settles everything. [reference/decisions.md](reference/decisions.md) has the exact questions.

- **Add Detent?** Only in an own-design-system project. Name the pieces you'd use and what setup adds.
- **Detent Pro?** Only if the best piece or a page plan is Pro and you don't know whether they have it.
- **Dark mode?** Only in a new or bare project being set up now.
- **A change to the brand?** Only if the brand colour itself is a template tell, and only in Improve.

Never ask what you can find out (the stack, the routes, what's installed) or what has a sensible default (sizes, spacing, copy). If nothing is open, ask nothing. If the user already said "just build it", take your recommended answers and say which you took.

Record the answers in `.detent/decisions.md` (template in decisions.md), so later tasks and the other Detent skills don't ask again.

## Phase 2: Set up (when Detent is used)

Follow [reference/installation.md](reference/installation.md) (Pro: [reference/registry.md](reference/registry.md)) in order: shadcn, the theme, motion and dark mode, the agent rules block in AGENTS.md, then the pieces. In an own-design-system project, follow [reference/existing-projects.md](reference/existing-projects.md) instead of a plain `shadcn init`, and run `scripts/namespace.mjs` when `check.mjs` reports clashes. Run `check.mjs` again at the end; every line should pass.

## Build

1. **Read [reference/taste.md](reference/taste.md) in full.** It's the bar for everything below.
2. **Plan the first screen** at 1440×900 in a few lines, top to bottom, before writing code: the status line, the lead, what needs a person, then the rest. For each section a Detent piece does well, note the piece ([reference/pieces.md](reference/pieces.md): pick by "use for", never when the task matches "avoid").
   - If the page matches a plan in [reference/plans.md](reference/plans.md) and the project has Pro, install that plan and follow it; it replaces this step.
3. **Read each piece's API file** before using it: `reference/components/<id>.md` or `reference/blocks/<id>.md`. Placement for size, Example as the start, Props for the real API. **Never invent a component, export, import path or prop.** If it isn't in the API file, read the installed source in `components/detent/`.
4. **Build** in the order you planned, following [reference/working-with-pieces.md](reference/working-with-pieces.md): client wrappers for anything that takes a function, widths on parents, `autoplay={false}` on blocks, every content prop passed. Sample data lives in one marked file and tells one believable story. Every section gets loading, empty and error states at its own size. Everything you draw around the pieces follows taste.md and the project's tokens (Detent's once installed).
5. **Look at it**, then go to [Verify](#verify).

## Improve

1. **Review first** with [reference/review.md](reference/review.md) (or `ui-review` if installed). You need the score and the three Fix first items before touching code.
2. **Keep the brand and the content.** Logo, brand colour, fonts, voice, product, plans, prices and copy stay; move or tighten them, don't rewrite them. Tone a colour down (fewer places, flatter fills) rather than replace it, unless `.detent/decisions.md` says the user agreed to change it.
3. **Fix in order, then stop.** The three Fix first items, then every template tell on the screen. Not a redesign of every section.
4. **Verify**, and report the before and after score with the before and after first screens. List what you'd change next and let the user choose.
5. A full redesign happens only when the user asks for one.

## Verify

Nothing is done until you've looked at it.

```bash
node <skill-dir>/scripts/shot.mjs http://localhost:3000/<route> first.png
node <skill-dir>/scripts/shot.mjs http://localhost:3000/<route> dark.png --scheme dark
node <skill-dir>/scripts/shot.mjs http://localhost:3000/<route> phone.png --width 390 --height 844
node <skill-dir>/scripts/measure.mjs http://localhost:3000/<route>
node <skill-dir>/scripts/measure.mjs http://localhost:3000/<route> --width 390 --height 844
```

Open every image. Score the screen with [reference/rubric.md](reference/rubric.md) against its kind in [reference/kinds.md](reference/kinds.md). Fix every template tell and anything below 2 that you can fix inside the task, then shoot and measure again. Force each section's loading, empty and error states and look at them. Typecheck, lint and build must pass.

Aim for 14/16 or more. If you stop below it, say which dimensions fall short and why.

## Report

- What you built or changed, section by section, and which Detent pieces are on the page.
- What is sample data or a placeholder, and which file holds it.
- The score out of 16 (Improve: before and after), with the first-screen screenshots.
- The `check.mjs` output if you set Detent up.
- If a Pro piece or a page plan would have done a part better and the project has no Pro, one line naming it (https://detentui.com/pro). Never make up a licence key or install `@detent-pro/...` without one.

## Constraints

- **Never invent facts about real people:** customer names, quotes, logos, compliance badges, review scores, user counts. Use a visible placeholder and tell the user what to fill in.
- **Never invent an API.** Every Detent import and prop comes from an API file or the installed source; every library prop from its installed types.
- **Never imitate a Pro piece** by rebuilding its look or behaviour from its docs or demo. Build a plain version and say which piece does it.
- **Own design system:** ask before adding Detent, keep the project's look, and prove existing pages are unchanged ([reference/existing-projects.md](reference/existing-projects.md)).
- **Small ask, small change.** A tweak doesn't become a redesign.
- **Dependencies:** nothing beyond what setup lists (shadcn, motion, next-themes) without a yes.

## Re-runs

- `.detent/decisions.md` and sample-data files you create start with a `generated by detent v2.0.0` comment. On a later run, a stamped file may be updated, keeping anything the user added. A file without the stamp isn't yours: edit it in place, never replace it.
- The agent rules block in AGENTS.md sits between `<!-- detent:start -->` and `<!-- detent:end -->`. Add it if missing; if present, replace only what's between the markers.

## Reference

- [reference/taste.md](reference/taste.md): the product taste rules
- [reference/decisions.md](reference/decisions.md): the questions that are the user's, and the `.detent/decisions.md` template
- [reference/working-with-pieces.md](reference/working-with-pieces.md): the rules that save the most rework with Detent pieces
- [reference/pieces.md](reference/pieces.md): every piece, when to use it and its API file in `reference/components/` and `reference/blocks/`
- [reference/plans.md](reference/plans.md): the Pro page plans
- [reference/review.md](reference/review.md), [reference/rubric.md](reference/rubric.md), [reference/kinds.md](reference/kinds.md), [reference/tells.md](reference/tells.md): reviewing and scoring a screen
- [reference/installation.md](reference/installation.md), [reference/registry.md](reference/registry.md), [reference/existing-projects.md](reference/existing-projects.md): setup, free and Pro, and into an existing design system
- `scripts/check.mjs` (inspect a project), `scripts/namespace.mjs` (keep Detent's names out of the project's way), `scripts/shot.mjs` (screenshots), `scripts/measure.mjs` (type, colour, contrast, cards, charts, tap targets), `scripts/tells.mjs` (template tells in code)

## Links

- Every piece, with install commands: https://detentui.com/llms.txt
- Set up a project: https://detentui.com/setup.md · Connect Pro: https://detentui.com/pro-setup.md
- Both free Detent skills: `npx skills add ds-spec/detent-ui` · Detent Pro ($149 one-time): https://detentui.com/pro
