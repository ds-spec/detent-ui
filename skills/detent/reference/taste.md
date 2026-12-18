# Product taste

The judgement that separates a product screen someone paid a design team for from a well-made template. It works in any React + Tailwind project, with or without Detent installed. Where Detent's theme is installed, use its tokens (named in brackets); otherwise use the project's own.

These rules come from blind tests: the same request built by a plain agent and by an agent with Detent, judged by reviewers who didn't know which was which. The plain pages were competent and forgettable. The pages that won did the things below.

## 1. The first screen is the product

Judge every page by its first screen at 1440×900, before any scroll. Someone opens it to do one thing. That thing is on the first screen, ready to act on.

- **App screens:** one status line under the title that says the state of things in words ("6 agents live · Billing failing on annual downgrades since Nov 19 · 4 waiting on you"), then the lead number, why it moved, and whatever needs a person right now (approvals, failures, alerts, overdue items), each with its action buttons on the row. Someone on call acts without scrolling.
- **Pricing pages:** every plan's name, price and button above the fold, under one headline.
- **Landing pages:** the promise, the product working, one call to action.
- No large empty areas. If a column runs short of the one beside it, fill it with the next most useful thing (a stat, a short list, the next section), never padding or a stretched card.
- **Settings and forms:** a status line, anything that needs an admin (a join request, an idle key, a card about to expire) with its buttons, then the sections in the order people use them.
- On data pages (dashboards, analytics, reports), show the shape of the data on the first screen, not only numbers: one chart or one set of bars.

## 2. Explain, don't display (app screens)

A row of numbers with sparklines tells nobody anything. Lead with one number, then say in plain words what moved it.

- One lead number, large (40–52px, regular weight, tight tracking, tabular figures). Its change in words under it: "down 276 on the 30 days before". Then one sentence on why: "Failures fell mostly because zendesk timeouts now retry with backoff."
- Under that, the drivers: each cause on a row with its name, a quiet note on what happened, and its signed share of the change, right-aligned.
- A percentage that changes moves in points: "up 1.7 pts", never "up 1.7%" next to "121% more".
- Secondary numbers go in at most two small stat tiles, with the change in words ("+6.5% vs the 30 days before"). Not four, not six.
- Sample data tells one believable story: something shipped mid-period and moved the lead number; the sentence and the drivers say so. Values vary (weekday rhythm, one peak, one dip). Never flat, never every bar full height.

## 3. Things that need a person sit next to the data (app screens)

Most generated dashboards only display. Products ask for decisions.

- A short queue titled for the person ("Waiting on you", "Needs you"), each row saying what the system wants to do in plain words, why it needs a person (the rule it hit), where it came from ("Zendesk #93112") and how long it has waited, in quiet text.
- Buttons name the action, not the kind of action: "Approve refund", "Reject document", "Accept anyway", never a column of identical "Approve" buttons. The secondary action is a ghost button, the primary a solid one.
- Acting on a row removes it with an Undo, and the count updates in the title and the navigation.
- When the queue is empty, it says so and shows the last decision made.

## 4. The template tells

These appear in almost every AI-built screen. Each one reads as "generated" at thumbnail size. Don't use them unless the brief asks for them by name.

- A row of four to six KPI cards, each with a sparkline and a coloured % chip.
- Saturated indigo or purple bar and area charts filling the middle of the screen; red sparklines on metrics that are fine.
- A lavender glow or faint grid behind the hero; a row of three checkmark reassurances under the toggle.
- An announcement pill ("New: …") put above a headline by default. Use one only for real news (a new plan, yearly billing) and never let it push the main buttons below the fold.
- A two-tone headline whose grey second line only restates the first ("Every model in one place. Pay for the thinking you use."). Two tones are fine when the second clause adds something new.
- A "Most popular" badge with a purple glow on the middle plan.
- Every section the same rounded white card with the same soft shadow. Cards are for things that are objects (a plan, a key, a chart). Settings and long forms read better as sections on the page: a label column on the left, the fields on the right, a hairline between sections.
- ALL-CAPS tracked eyebrows above headings; numbered markers (01 / 02 / 03) on things that aren't a sequence; "→" appended to every button.
- The same sentence shape on two cards ("Since X, up N by Y"), or a stock verdict ("A long shot.") reused across pages.
- Demo chrome left in the product: a "Preview data state" switcher, a "Sample data" badge on a public marketing page.

## 5. Nothing invented about real people

Never make up customer names, companies, quotes, logos, compliance badges (SOC 2, ISO), review scores or user counts, on any page. They read as fake to anyone who looks, and they are a legal risk once shipped. Where a page needs proof, leave a clearly marked placeholder ("Your first customer quote goes here") or use a neutral id (acct_5a4a2f), and tell the user what to fill in. Sample product data (plans, metrics, runs) is fine as long as it lives in one file marked as sample.

## 6. Type, colour, space

- Small, quiet UI type: 12px labels, 13px for UI text, table rows and buttons, 14px body in cards, 15px for sentences that explain. Weight 400 or 500 only. Big numbers are the only large type on an app screen.
- Marketing headlines: 40–64px, regular weight, tracking around -0.045em, centred or left with intent, one line where possible. Nothing on a marketing page under 13px.
- One accent colour for the lead metric and the primary action [`text-dt-accent`]. Green and red only for change and state. Everything else greys [`text-ink`, `text-ink-2`, `text-ink-3`].
- Text sits on a white surface [`bg-surface`], never grey on grey. Grey wells [`bg-surface-2`] are for tracks, hovers and trays.
- Cards: 22px radius, 20–28px padding, a hairline edge rather than a heavy shadow [`shadow-[var(--dt-card-edge)]`]. Sheets inside cards 16px; buttons 7px; pills full.
- 16px between cards, 24px between sections of an app, 56–80px between marketing sections. Cards sharing a row are the same height.
- Tables: 36px header in quiet 12px, 40px rows, tabular numbers right-aligned, no zebra stripes, no vertical rules.

## 7. Words

- Name things by what the person does, not how the system is built: "Approve refund", not "Submit".
- Every headline and title written for this product. No stock phrases, no filler adjectives.
- At most two generated sentences (a chart's or a metric's reading) on the first screen; each kind of chart once per page.
- Read every sentence as a newcomer would. If it states a change twice, mixes points and percent, or needs the chart to make sense, rewrite it.
- Errors say what happened and what to do, never "Something went wrong". Empty states invite the next action.

## 8. Motion

- 150–200ms on colour and opacity, buttons press to `scale: 0.97`, nothing bounces, nothing moves on its own.
- Motion answers an action: a decided row slides out, a number rolls to its new value, a view switch moves items to their new places instead of redrawing.
- Respect reduced motion (`<MotionConfig reducedMotion="user">` from motion/react, once at the root).

## 9. States

Every section has loading, empty and error states that keep its exact size, so nothing jumps when data arrives. Loading is a skeleton of the real layout, not a spinner. Error names the failure and offers Try again. Check light and dark, and a 390px phone, where the sidebar becomes a drawer and nothing scrolls sideways.
