# Detent decisions

Every decision the owner has made about Detent, in one place. Newest word wins: when a later decision replaces an earlier one, the earlier one is marked **replaced**. Open questions are listed at the end.

Last updated: 2026-12-05.

---

## 1. What Detent is

| Date | Decision |
|---|---|
| Nov 20 | **Product-level UI library.** Components, whole screens and blocks, consistent enough to design a real product with. affectUI is the reference for breadth and signature moments. Inspired, never copied. |
| Nov 20 | **Lead with AI and data-heavy pieces.** The ~59 simple pieces in `src/catalog/unlisted.ts` stay unlisted. Don't relist them to pad the count. |
| Nov 20 | Charts stay strong but are **not the lead**. *(Replaces "charts are the wedge", decided earlier the same day.)* |
| Nov 20 | The generative-UI chat demo is **rejected** in its chat form. Don't push it again unless the owner raises it. |
| Nov 21 | **The promise: no designer needed.** A founder sees the screens and feels they don't need a product designer. Every screen ships the designer's decisions: every state, real copy, props for their data, tokens for their brand, guidance on when to use it. |
| Dec 3 | **Detent sells AI product systems, not components.** A system is a shared data model, screens, states and parts. The ten: agent execution, human approval, tool visibility, multi-agent collaboration, conversation/context, permissions, activity logs, usage/billing, knowledge, evals/observability. |
| Dec 3 | **Dev-centric.** Systems are typed, event-driven and backed by adapters. They are not end-user demo apps. System 02 is Knowledge, System 03 is Agent Collaboration. |
| Dec 3 | **Full stack with a thin backend.** Every block ships UI, a hook, the typed model, one working AI SDK route and a simple default backend (in-memory, pgvector as a recipe), all behind an adapter. Packaged like aisdkagents.com, but competing on depth and craft, not block count. |
| Dec 5 | **The open-source starter is the agent layer, not a workspace.** It ships everything around a founder's agents: who's working, what needs a yes, what they did, handoffs, runs and cost, as typed, adapter-backed systems a founder drops into their own AI product. The main demo world is **an AI support product's admin**: agents answer tickets, refund, escalate and file bugs while operators approve risky actions, so founders see their own kind of product. The founder's-crew world (Lumen: Home, Crew, Inbox) stays as the second example that proves the layer is reusable. Calendar and Docs are dropped. Free on GitHub: core agent visibility. Pro on detentui.com: Runs, Rules, Usage, Activity with undo, Review, Live run. *(Replaces the Tandem workspace brief, approved earlier the same day.)* |
| Dec 5 | **A design-QA tool leads, and Detent supports it.** A separate product with its own brand (not Detent): it checks the UX and UI of AI-built apps (free open-source CLI and skill, paid GitHub app that reviews every PR against a DESIGN.md). It is the lead product and the source of MRR. Detent supports it: where a report finds a UI problem Detent solves, it points there, labelled as the same team's product, always beside the plain fix, so the reviewer stays trusted. That's how Detent grows. Track referrals from the QA tool to Detent. Playbook: Nevo David (Postiz); research in the doc "What SaaS to Build Next". |
| Dec 5 | **The design-QA tool is named Crito** ("crit", the design critique, + "o"). `crito.dev` and `crito.sh` were unregistered, and the GitHub name and npm package `crito` were free, so the CLI can be `npx crito check`. The starting budget is the domain only. *(Uxo was considered and dropped: UXO also means unexploded ordnance, and the npm name is taken.)* |
| Dec 5 | **Crito ships the Postiz way: a paid hosted version from day one.** Round one is the free open-source skill file and CLI plus a paid, hosted PR reviewer with a card-required trial capped to a few reviews. Hosting starts on free tiers; AI review cost is paid per use, first from the owner's $100 Anthropic credits, then from revenue. Code lives in `~/Developer/crito`, its own repo. Build order (Nevo): skill file, then CLI, then README, website (pricing + signup), then the hosted reviewer. *(A GitHub Action in the customer's CI behind a license key was considered and dropped: it is self-hosting with a paywall, the opposite of Nevo's "make the cloud worth more than self-hosting".)* |
| Dec 5 | **The free repo must feel complete on its own.** Three free screens reads as a teaser, not a product, so the open-source starter ships more than core visibility. The Pro screens (Activity with undo, Live run, Review) are built into the demo under a "Pro" sidebar group so they can be seen and judged. *(Replaces "Free on GitHub: core agent visibility" in the row above.)* |
| Dec 5 | **Detent has its own MCP server** at `detentui.com/mcp`, on the site's Worker: remote, stateless, no AI calls on our side. v1 tools: find, get, install, plan (Pro), check_key. Free for everyone; Pro pieces show with a one-line pitch, and a key on the connection opens plans. Code still installs through the shadcn CLI. Next: review, then add_system with the starter. Usage plan and limits in `MCP.md`. *(Replaces "use shadcn's MCP now, build ours with the starter", suggested earlier the same day.)* |
| Dec 5 | **Cloudflare Workers Paid, $5 a month.** The Free plan's 100k requests a day was 63% used, and going over takes the whole site down until 00:00 UTC. Paid has no daily cap: 10M requests a month included, then $0.30 per million. A $10 spending limit blocks runaway usage, with email alerts at $1 and $5. Images and icons are served as static assets so they don't count. |

## 2. Who it's for

| Date | Decision |
|---|---|
| Nov 20 | **Buyers are founders, not designers.** Technical founders and small agencies building AI-native products with AI coding tools, who need the product to look funded fast. Copy is written for them. |
| Nov 20 | Prioritise templates, AI screens and data views. Generic SaaS screens (settings, billing, pricing, calendar) are low priority. Keep one or two try-me showpieces like Glyph, because they pull the first install. |
| Nov 21 | **Screens that sell:** approvals scaled to risk, review of AI changes, agent queue, live run view, activity log with undo, usage and budget. Chat, reasoning and sources are free elsewhere, so they're the shell, not the product. |
| Nov 20 | **Screens must read instantly.** Write the one sentence a screen answers before building it. Pick product worlds founders recognise (an AI product's admin, usage, conversations, billing) over niche ops dashboards. Tech-oriented worlds only, no commerce. |

## 3. Design direction

### Principles
- **Quietly exceptional.** Restraint, composition, typography, intentional whitespace, strong hierarchy. See `DESIGN_PHILOSOPHY.md`.
- **Bar:** Linear and Devin for product UI (Nov 21). design.interfere.com for design-system finish (Dec 3). The owner's 35-pin dashboards board for AI product fragments (Nov 21).
- **References teach feel, never layout.** Take tracking, tone and tightness. A literal rebuild of a reference layout was reverted on Dec 4.
- **Every piece needs a signature moment** (Nov 20): a familiar diagram as the whole idea, one object that travels to show cause, a short story that plays by itself, labels instead of sentences, one number that rolls. No big sentence-headline template.
- **One subtle material detail per surface** (Cal.ai, Nov 20): edge light that follows the pointer, a living mark while working, a dot moment on a key action. Detent's own version, never Cal's.
- **No glow, no sparkle, no "AI-ish" visuals, no cards inside cards, no dark console look.**

### Product screens
- **Light mode.** Colour only for status: blue working, amber needs you, green done. At most one blue button per screen. *(From the dashboard-design skill, Nov 21.)*
- **Linear is the spacing source** (measured Dec 4): rows 36px, group bands 36px, header and toolbar 44px each, no big page title, row titles 12–13px at 500, meta 12px grey, panel body 13/20, property columns fill wide screens. 14–16px product type reads as a marketing page.
- **Small type is the bar:** 12–13px body.
- **Clean rows** (Obvious, Dec 3): one line per row, a grey section label with a lighter count, full-bleed hairlines, actions on hover (always visible on touch), detail sheets that dock and make room.
- **AI work is folded** (Dec 3): result first, the process in one line that opens ("Worked for 12 sec ›"), one visual per step, each fact shown once, no dense half-width columns, space reserved so nothing jumps, one animation at a time.
- **Real content:** real names, numbers, units and brand logos. Never lorem or fake KPIs.

### Foundation tokens (locked Dec 4)
| Token | Decision |
|---|---|
| Accent | **Blue only.** Light #3d6dff, dark #5b8cff. For selection, focus, live and yours. Orange leaves the system. |
| Greys | **Cool zinc** everywhere. The product's warm greys and brown hairlines go. |
| Font | **Inter**, cv11 and ss03 on, tracking by size: 12px 0, 13px −0.006em, 14px −0.009em, 16px −0.012em, 18px −0.015em, 24px −0.022em. Medium and semibold get extra tightening. No tabular-nums on text with hyphens. Geist Mono stays for labels until decided. *(Replaces Geist site-wide and SF Pro from the dashboard-design skill. Inter was first chosen for Ask your data on Dec 3.)* |
| Radius | **One scale:** chip 4, control 6, menu and panel 8, outer frame 12, switches are pills, data marks 1–2px. Never 0px, never bubbly. Registration ticks and hairlines stay square. *(Replaces the site's 10/14/22/28 and the product's 7/10/12/16.)* |
| Button | **28 / 32 / 36** tall (sm / md / lg) with 12 / 13 / 14px text, decided Dec 4. sm and md grow to 36 under a coarse pointer, lg to 40. Four variants: primary (one per view), secondary (the default), ghost (toolbars, rows, menus), danger (a red wash, never default focus). Built at `/foundation/button`. *(Replaces 32 / 36 / 44.)* |
| Primitives | Dec 4: every control the website uses gets a primitive and a `/foundation` page with a live spec specimen, states, rules and tokens: Button, Input (with Textarea and Field), Segmented, Tabs, Switch, Checkbox, Kbd, Tooltip, Spinner, Menu, Dialog. Inputs share the Button heights. Switch and checkbox "on" is ink, not blue. Tooltips replace the browser's `title`. Menus: radius 8, 28px rows at radius 6. Dialogs: radius 12, max 400 wide. Primitives live in `src/ui/` (`buttonLook()` in `src/ui/look.ts` puts the Button look on links, server-safe), styles in `src/app/primitives.css` inside `@layer components`, pages in `src/site/foundation/primitives/`. Dec 4: the website moved onto the locked tokens and the primitives' look (see "Not yet applied" below for what's left). |
| Weights | 400 and 500 only inside components *(from the dashboard-design skill; not yet formally locked on /foundation)*. |
| Finish | Interfere-level: 0.5px hairlines, layered soft shadows, two-tone label chips (dim label, bright value), keyboard hints in tertiary grey, dark tooltips with an inner ring. No glowing gradient edge. |

### Owner-owned pieces
- **The prompt box** belongs to the owner. Don't redesign `PromptBox`.

## 4. Characters and bots

| Date | Decision |
|---|---|
| Nov 28 | Bots are built on a Grok Bot-style engine: morphing polar silhouettes, 3D yaw/pitch gaze, state as a pose over time, and the body becomes the status glyph. Our own shapes and glyphs, never Grok's. |

## 5. Accounts, checkout and Pro

| Date | Decision |
|---|---|
| Nov 3 | **Login is Better Auth on Turso** (`auth_` tables): email link, GitHub, Google. Not Supabase. |
| Nov 3 | **Sign in before checkout.** Every Buy goes through `/checkout/<plan>`, then to Dodo with the email prefilled and locked and the account id in metadata. Guest checkout later added: the guest gives an email first and the payment is locked to it. |
| Nov 3 | **Pro access uses Detent's own `dtnt_` API keys**, made on /account. Not Dodo licence keys. |
| Nov 3 | **Team plan with seats: eventually, not now.** Build it on the same tables (Better Auth organization plugin). |
| Nov | **Pro is $99.** India pays $99 like everyone else; no India price. Black Friday was $69 until Dec 1. `/pricing` redirects to `/pro`. |
| Dec 7 | **India pays $99 with GST inside.** Visitors in India (`cf-ipcountry`) go to the India product (`INDIA_PRODUCT`), which is tax inclusive in Dodo: $99 total, ~$83.90 to us before fees. Everyone else keeps $99 + local tax. India was 0 of 8 at Dodo when GST was added at the last step. Check after 14 days. |

## 6. Studio (work with us)

| Date | Decision |
|---|---|
| Nov 27 | Studio sells design-and-build projects: landing page, product UI, and the two together. |
| Nov 27 | **Founding prices** (limited spots): landing page $2,099, product UI $4,199, landing + product $5,599. List prices $2,999 / $5,999 / $7,999. Half up front. |
| Dec | **Revision rounds:** 2 for a landing page, 3 for product UI and the bundle. **No refunds once design starts.** |
| Dec | "Work with us" is back in the navbar and menu with a New tag. `/studio` is live. |

## 7. Parked, not deleted

- **15 chart prototypes** in `src/app/preview/charts-parked/` (gitignored), all approved on Nov 20. Promote one at a time, each with a signature moment. Free tier: bar, sparklines, calendar, bullet, uptime. The rest are Pro.
- **UI that AI can render** (Nov 20): schemas a model can call, progressive rendering from streaming JSON, built-in approve/edit/undo. The direction was approved; the chat demo form was rejected.

## 8. How we work

- **Agree the concept in words before building anything big.** Answering setup questions isn't a go-ahead. A small ask means a small change.
- **Idea questions get ideas, not code.** Research, then a brief. Ask before writing code.
- **Build one piece at a time myself**, not batched to parallel agents.
- **Measure alignment** with getBoundingClientRect before calling it aligned.

---

## Still open

- **Free / Pro split of the starter** (proposed Dec 5, not yet approved): free = Home, Tickets, Crew, Runs, Rules, Usage plus the engine (world file, adapters, AI SDK approvals, keyless demo); Pro = Activity with undo, Live run, Review, more worlds, production adapters (Postgres, auth).

On `/foundation` (see `src/site/foundation/data.ts`):
- **Type scale:** which steps stay out of 87 sizes in use. Do the half sizes (12.5, 13.5…) go? How many display sizes? One scale or separate site and product scales? Apple-style or Geist-style names?
- **Weights:** formally lock 400/500 (code has 469 semibold uses).
- **Ink steps:** three, or four with quiet? Widen the gap between ink-2 and ink-3 in dark.
- **AI rainbow:** do the five AI hues stay anywhere?
- **Catalog family tints:** keep them for tags?
- **Hardcoded colours:** what happens to the 2,138 hex values.
- **Surfaces:** how many of the 16 names stay.
- **Elevation:** which of the shadow tokens stay.
- **Motion:** how many of the seven springs.
- **Labels:** one mono label size and one tracking value.

Applied Dec 4 (uncommitted at the time): Inter site-wide, one radius scale (tokens plus ~425 hardcoded radii in `src/site` and `src/app`), cool greys including `.pro-app`, one blue, the side-shell button fills (`BTN` in `src/site/shell/side.ts`) and home `PILL_*` on the primitive look, the main CTAs on `buttonLook()`, form fields on the Input look, five native `title` tooltips on `<Tooltip>`.

Not yet applied:
- Badges and tags (Pro, Required, counts) are still pills; the scale says chips are 4px.
- Hand-built dialogs (search palette, buy gate, key dialog) and the user menu keep their own behaviour; only their radius moved.
- `src/lab` (the components Detent sells) and `src/app/preview` were left alone.
- 2,138 hardcoded hex colours, including the oranges.
- `--font-geist` is no longer loaded; a few `/preview` prototypes that name it fall back to the system font.
