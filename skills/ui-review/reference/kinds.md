# Kinds of screen

Classify every screen into exactly one kind before judging it. The kind sets the first-screen test (dimension 1, Job) and adds checks to the rest. When a screen mixes kinds (a dashboard with a chat panel), pick the kind of its main job and check the second kind's section as well.

All first-screen tests are at 1440×900, before any scroll.

## data: dashboards, analytics, reports, finance

Someone opens it to learn how something is doing and whether to act.

**First-screen test:** a status line in words that says how things stand, one lead number with its change in words and why it moved, the shape of the data (one chart or one set of bars), and anything that needs a person.

Extra checks:
- How many numbers on the first screen have the same visual weight? More than three at the same size is no lead.
- Is the change written in words ("up 276 on the 30 days before"), or only a coloured % chip?
- Percentages that change are said in points: "up 1.7 pts", not "up 1.7%".
- Charts: one question each, a sentence that answers it, colour only for meaning. Count the hues `measure.mjs` reports per chart.
- Each kind of chart appears once per page.
- The period is visible, and so is what it's compared with.

## work: queues, inboxes, approvals, tables, run lists

Someone opens it to get through items.

**First-screen test:** the items, sorted so the most urgent is first, with the actions on each row, and the count of what's left in the title.

Extra checks:
- Buttons name the action ("Approve refund"), not the kind of action ("Submit", "Confirm").
- Each row says why it's there and how long it has waited, in quiet text.
- Acting on a row removes it with an Undo; the count updates.
- Empty queue: says so and shows the last thing decided. It isn't a big illustration.
- Tables: header about 36px in quiet 12px, rows about 40px, numbers right-aligned in tabular figures, no zebra stripes, no vertical rules.
- Bulk actions appear only when something is selected.

## agent: chat, agent runs, copilots, AI composers

Someone opens it to ask an AI to do something and watch it get done.

**First-screen test:** the composer is reachable without scrolling, and the current or last run is readable: what it did, what it's doing now, what it needs from the person.

Extra checks:
- The composer: Enter sends, Shift+Enter breaks a line, typing isn't locked while the model answers, there's a way to stop.
- Work the agent did is folded into steps with a one-line summary each, not dumped as raw JSON or logs.
- Anything the agent wants to do that needs approval sits in the thread with buttons named for the action.
- Proof is inline: a diff, a source, a screenshot, a link to what changed.
- No sparkle icons, no "AI-powered" labels, no glow around the input.
- The column width doesn't jump as text streams (watch it at two moments).

## settings: settings, account, billing, forms

Someone opens it to change one thing and leave.

**First-screen test:** a line that says the state ("Pro plan · renews Dec 14 · 3 of 5 seats"), anything that needs an admin (a join request, an expiring card, an idle key) with its buttons, then the sections in the order people use them.

Extra checks:
- Sections on the page with a label column on the left and fields on the right, a hairline between them, not a stack of identical cards.
- Each field says what it does in plain words; destructive actions are separated and named for what they destroy.
- Save behaviour is clear: auto-save with a quiet confirmation, or one Save per section. Never a Save button the person has to scroll to find.
- Errors sit next to the field and say how to fix it.

## landing: home pages, product pages, feature pages

A stranger opens it to decide if this is for them.

**First-screen test:** the promise in one specific line, the product working (not a stock illustration), and one call to action.

Extra checks:
- The headline says what the product does for whom. "The AI platform for modern teams" fails; anything that could sit on a competitor's page fails.
- One primary CTA on the first screen. Two is the limit (start, and a quieter secondary); three competing is a finding.
- Proof is real or marked as a placeholder. Logo rows, quotes and counts without a source are Honesty 0.
- Sections don't repeat the same layout (icon, heading, two lines) more than once.
- Nothing under 13px on a marketing page.

## pricing

Someone opens it to pick a plan.

**First-screen test:** every plan's name, price and button above the fold, under one headline.

Extra checks:
- The difference between plans is readable in one glance: what you get more of, not a 30-row checkmark grid first.
- The recommended plan is marked by position or a quiet label, not a glowing "Most popular" badge.
- Annual/monthly toggle: the prices change in place, the saving is stated once.
- Usage-based pricing lets the person put in their own volume.
- FAQ answers the real objections (refunds, seats, what happens at the limit).

## entry: sign in, sign up, onboarding, empty first-run

Someone opens it to get in or get started.

**First-screen test:** the one action to get in (or the first step) with nothing competing.

Extra checks:
- The fewest fields that work. Social sign-in first if offered.
- Onboarding says how many steps, and every step can be skipped or come back to unless it's required.
- The first empty state of the product invites the first real action and shows what it'll look like full.
- Errors say what happened and what to do ("That code expired. We sent a new one to ana@…").
