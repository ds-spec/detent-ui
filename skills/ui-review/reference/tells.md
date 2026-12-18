# The template tells

Each of these shows up in almost every AI-built screen and reads as "generated" at thumbnail size. For each: how it looks, how to confirm it (the `tells.mjs` id or the `measure.mjs` line), why it reads as a template, and the standard fix. Use the fix as a starting point and make it exact for the screen in front of you.

A tell is only a tell when it's on screen and unasked for. If the brief asks for it by name, it isn't one.

## Layout

### KPI-card row
**Looks like:** four to six equal cards across the top, each with a label, a big number, a coloured % chip and often a sparkline.
**Confirm:** `measure.mjs` → "KPI-card row"; `tells.mjs` → `sparkline`, `card` volume.
**Why it reads generated:** every number has the same weight, so nothing leads, and none of them says why it moved.
**Fix:** one lead number (40–52px, weight 400, tight tracking, tabular figures), its change in words under it, one sentence on why, then the drivers with their signed share right-aligned. At most two secondary numbers in small tiles, with the change in words. The rest moves into a table or goes.

### The same card everywhere
**Looks like:** every section is the same white rounded card with the same soft shadow, often nested.
**Confirm:** `measure.mjs` → "Surfaces" (one style ×8 or more, or nested cards).
**Why:** cards stop meaning "this is an object" when everything is one.
**Fix:** keep cards for objects (a plan, a key, a chart, a run). Settings and long forms become sections on the page: a label column, fields beside it, a hairline between sections. Remove cards inside cards.

### Repeated section layout
**Looks like:** icon, heading, two lines, three times in a row, then again further down.
**Confirm:** the full-page screenshot.
**Why:** a page built from one component reads as filled in, not designed.
**Fix:** each section shows the product doing one thing, in a layout chosen for that thing. Cut sections that only restate.

### Numbered markers
**Looks like:** 01 / 02 / 03 on things that aren't steps.
**Confirm:** `tells.mjs` → `numbered`.
**Fix:** remove them, or keep them only for a real sequence the reader follows in order.

## Colour

### Saturated indigo, violet or purple
**Looks like:** purple charts filling the middle of the screen, purple buttons, purple chips.
**Confirm:** `tells.mjs` → `purple`; `measure.mjs` → accent hues around 240–280°.
**Why:** it's the default accent of the tools that generate these screens.
**Fix:** one accent for the primary action and the lead metric, greys for everything else, green and red only for change and state. If purple is the brand, keep it but use it in those two places only.

### Colour-to-colour gradients and gradient text
**Looks like:** a purple-to-blue button, a gradient headline word, a gradient card fill.
**Confirm:** `tells.mjs` → `gradient`, `gradient-text`; `measure.mjs` → gradients.
**Not a tell:** fades and masks to transparent, a hairline that fades at its ends, a skeleton shimmer, a grey-to-grey shade on an avatar.
**Fix:** flat colour. A headline gets emphasis from words and weight, not a gradient.

### Glows, blobs and faint grids
**Looks like:** a lavender glow behind the hero, a blurred colour blob, a dot or line grid fading out behind content.
**Confirm:** `tells.mjs` → `glow`, `grid-bg`.
**Fix:** remove. If the hero needs depth, show the product larger.

### Red on metrics that are fine
**Looks like:** red sparklines or red % chips on numbers where down is good (cost, latency, churn) or the change is noise.
**Confirm:** the screenshot; read what each number means.
**Fix:** say the change in words; colour only a change that is good or bad for the reader, in the direction that's good or bad for this number.

## Type and copy

### ALL-CAPS tracked eyebrows
**Looks like:** "FEATURES", "HOW IT WORKS" in small spaced caps above every heading.
**Confirm:** `tells.mjs` → `eyebrow`; `measure.mjs` → uppercase tracked eyebrows.
**Fix:** remove; the heading carries the section. A quiet sentence-case label is fine where a label is needed.

### Two-tone headline that only restates
**Looks like:** "Every model in one place. Pay for the thinking you use." with the second line in grey saying the same thing again.
**Confirm:** read it.
**Fix:** one line. Two tones only when the second clause adds something new.

### Stock phrases
**Looks like:** supercharge, seamless, unlock, elevate, revolutionise, next level, in today's fast-paced world.
**Confirm:** `tells.mjs` → `stock-copy`.
**Fix:** say what the product does for whom, in words only this product could use.

### The same sentence shape twice
**Looks like:** two cards that both read "Since X, up N by Y", a stock verdict ("A long shot.") reused across pages.
**Confirm:** read the generated sentences on the page together.
**Fix:** at most two generated sentences on the first screen; vary them by what each one is saying, not by template.

### Arrows on every button
**Looks like:** "Get started →", "Learn more →", "Read the docs →".
**Confirm:** `tells.mjs` → `arrow`.
**Fix:** a button names its action and needs no arrow. Keep an arrow only where it means "goes somewhere else".

### Sparkles for AI
**Looks like:** ✨ or a sparkles icon next to anything the model does; "AI-powered" labels.
**Confirm:** `tells.mjs` → `sparkles`.
**Fix:** name what it does ("Draft reply", "Summarise this run"). The product is AI; it doesn't need a badge for it.

### Generic errors
**Looks like:** "Something went wrong", "An error occurred".
**Confirm:** `tells.mjs` → `generic-error`.
**Fix:** what happened and what to do, with a Try again: "Couldn't load runs: the API timed out. Try again."

## Marketing furniture

### Announcement pill by default
**Looks like:** a "✨ New: …" pill above the headline that announces nothing in particular.
**Confirm:** `tells.mjs` → `announce`.
**Fix:** use one only for real news, and never let it push the main buttons below the fold.

### "Most popular" with a glow
**Looks like:** the middle plan lifted, with a purple glowing badge.
**Confirm:** `tells.mjs` → `popular`.
**Fix:** mark the recommended plan by position and a quiet label, or by making it the plan for the volume the visitor entered.

### Three checkmark reassurances
**Looks like:** "✓ No credit card ✓ Cancel anytime ✓ Free forever" under every CTA.
**Fix:** one line, once, where the doubt actually arises (under the pricing CTA).

### Invented proof
**Looks like:** customer quotes with names and photos, a logo row of well-known companies, SOC 2 / ISO / HIPAA badges, "Trusted by 10,000+ teams", ★★★★★ 4.9/5.
**Confirm:** `tells.mjs` → `proof`, `fake-names`; ask whether each is real when you can't tell.
**Why it matters most:** anyone who checks sees it's fake, and once shipped it's a legal risk.
**Fix:** always Fix first. Replace with a clearly marked placeholder ("Your first customer quote goes here") and tell the user what to fill in.

### Demo chrome
**Looks like:** a "Preview data" switcher, a "Sample data" badge on a public page, a mock-data banner.
**Confirm:** `tells.mjs` → `demo-chrome`.
**Fix:** remove from anything a customer sees; keep sample data in one marked file.

## Charts

### Pie and donut charts
**Confirm:** `tells.mjs` → `pie`.
**Fix:** a ranked list with bars (a breakdown), unless there are two or three parts of one whole and the share is the point.

### A chart with no question
**Looks like:** a chart titled with the metric's name only ("Revenue"), several series in rainbow colours, a legend to decode, gridlines everywhere.
**Confirm:** `measure.mjs` → charts (hues, gridlines, legend).
**Fix:** a sentence that answers the chart's question above it, one series at full strength and the rest in grey, labels on the lines instead of a legend, at most a few hairline gridlines.

## Volume tells

These are fine in small amounts and a tell in bulk. `tells.mjs` reports the count and the files with the most.

- `shadow-heavy`: `shadow-lg` and up on many surfaces. Use a hairline edge on cards; keep shadows for things that float (menus, popovers, dialogs).
- `round-heavy`: `rounded-2xl`/`3xl` on everything. Pick radii by size: large cards ~20px, sheets inside them ~16px, buttons ~7px, pills full.
- `bold`: bold and heavier weights. Hierarchy comes from size and grey level; weights 400 and 500 do almost everything.
- `card`: many `<Card>` wrappers. See "The same card everywhere".
- `raw-colour`: hard-coded palette colours instead of the project's tokens. Not visible on its own, but it's why dark mode breaks and accents creep.
