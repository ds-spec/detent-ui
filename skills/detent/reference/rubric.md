# Scoring anchors

Score each dimension 0, 1 or 2 by matching what you see to the closest anchor. When a screen sits between two anchors, give the lower score and say what would earn the higher one. Each score needs one line of evidence.

Numbers in brackets are what `measure.mjs` reports, so a score can be checked.

**Count each finding once,** in the dimension it belongs to most. A KPI-card row is a missing lead, so it costs Hierarchy; in Restraint it is one tell among the others, not a zero on its own.

## 1. Job

- **2:** The first screen passes the kind's test in [kinds.md](kinds.md). Someone could do the job without scrolling.
- **1:** The job is possible, but it takes a scroll, a click into another view, or reading past something less important first.
- **0:** The first screen is about something else (a welcome banner, a grid of equal tiles, a hero with no product) and the job is below the fold or missing.

## 2. Hierarchy

- **2:** One thing clearly leads: the lead number, the headline, or the item at the top of the queue. Type sits on a short scale [6–9 distinct sizes on an app screen, none fractional], weights 400 and 500 with at most a few 600 [weights].
- **1:** A lead exists but competes with two or three things of the same weight, or the type scale has drifted [10–14 distinct sizes, or some fractional sizes, or 600/700 used for ordinary labels].
- **0:** Everything is the same weight (a row of equal cards, equal headings), or the type is all over the place [15+ distinct sizes].

## 3. Explanation

- **2 (app):** The lead number has its change in words and a sentence on why; secondary numbers say what they're compared with; charts have a sentence that answers their question.
- **2 (marketing):** The headline is specific to this product; each section shows the product doing a thing rather than describing it.
- **1:** Some numbers or sections explain; others are bare (a % chip, a chart with only a title, a stock phrase).
- **0:** Numbers with no comparison and no reason; copy that could be on any competitor's page.

## 4. Decisions

- **2 (app):** Whatever needs a person is on the first screen, in a short queue titled for them, each row with buttons named for the action and a reason in plain words. Or the screen honestly needs no decision and says so.
- **2 (marketing):** One primary next step, repeated at the end, named for what happens ("Start building", not "Submit").
- **1:** Decisions exist but are buried in a table, behind a menu, or use generic buttons ("Approve" ×5, "Learn more"). Marketing: two or three CTAs compete.
- **0:** The screen only displays when something clearly needs a person; or a marketing page has no clear next step.

## 5. Restraint

- **2:** No template tells on screen. At most one accent hue beyond green/red for state [accent hues: 1–3 counting state colours]. No colour-to-colour gradients in the product. Cards only where things are objects.
- **1:** One or two tells, or accent creep [4–5 hues], or every section in the same card [one card style ×8 or more].
- **0:** Three or more tells on screen, or the colour is everywhere [6+ hues, colour-to-colour gradients on surfaces, gradient text].

## 6. Craft

- **2:** Everything lines up. Cards in a row are the same height, spacing follows a rhythm (16px between cards, 24px between app sections, 56–80px between marketing sections), no text under 12px [under 12px: none], contrast passes [low contrast: none], nothing clipped [cut off: none].
- **1:** A few slips: one uneven row or one empty band beside a short column; up to about 10 low-contrast or under-12px elements, mostly one repeated style (one quiet grey used for timestamps); one clipped label.
- **0:** Slips across the screen: misaligned columns, several empty bands, grey text on grey wells, cramped and loose spacing together, or more than about 10 low-contrast or under-12px elements in several different styles.

Count styles, not elements: forty timestamps in one too-light grey is one slip with one fix.

## 7. Range

- **2:** Every data section has loading, empty and error states that keep its size; dark mode has no white boxes or unreadable text; at 390px the sidebar becomes a drawer, nothing scrolls sideways [no sideways scroll] and tap targets are 32px or more [tap targets: none].
- **1:** One of the three is weak: states missing in one section, dark mode with a few wrong surfaces, or the phone layout works but cramped.
- **0:** Two or more are missing or broken: spinners where layouts should be, dark mode not handled, the phone scrolls sideways.

## 8. Honesty

- **2:** Nothing invented about real people or companies. Proof is real, or a visible placeholder. Sample product data is fine when it's clearly sample and lives in one file. No demo controls left in the product.
- **1:** Borderline: a generic count with no source ("thousands of teams"), or a demo control in an internal screen.
- **0:** Made-up customer names with quotes, logo rows of real companies that aren't customers, compliance badges (SOC 2, ISO, HIPAA) without the certification, review scores or user counts with no source. Each one is a Fix first item.
