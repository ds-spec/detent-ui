# Review a screen

Use this to review a screen when the `ui-review` skill isn't installed, in Improve before changing anything, and on your own work before saying a build is done. It's the same method as `ui-review`, shortened. A review is read-only unless the user asked for fixes.

## 1. Classify and name the job

Pick the screen's kind from [kinds.md](kinds.md) (data, work, agent, settings, landing, pricing, entry) and write the job in one sentence: who opens it and the one thing they do.

## 2. Capture

```bash
node <skill-dir>/scripts/shot.mjs <url> first.png
node <skill-dir>/scripts/shot.mjs <url> full.png --full
node <skill-dir>/scripts/shot.mjs <url> dark.png --scheme dark
node <skill-dir>/scripts/shot.mjs <url> phone.png --width 390 --height 844
node <skill-dir>/scripts/measure.mjs <url>
node <skill-dir>/scripts/measure.mjs <url> --width 390 --height 844
node <skill-dir>/scripts/tells.mjs <the screen's source files>
```

Look at every image. Force each data section's loading, empty and error states and look at those too. If you can't take screenshots, say so and mark every finding *(unverified)*.

## 3. Score

Score the eight dimensions 0–2 with the anchors in [rubric.md](rubric.md): Job, Hierarchy, Explanation, Decisions, Restraint, Craft, Range, Honesty. One line of evidence each.

- **14–16:** "Reads as a paid product"
- **9–13:** "Good template"
- **0–8:** "Generated"

Invented proof (Honesty 0) or a first screen that can't do its job (Job 0) caps the verdict at "Good template".

## 4. Report

```text
<Screen> · <kind> · <verdict> (<score>/16)
Job: <one sentence>

Fix first
1. <element> (<file:line>): <now> → <exact change>. <S/M/L>
2. …
3. …

Template tells: <each, with where> (fixes in tells.md)
Keep: <one or two things that work>
```

Three Fix first items at most, ranked by how far each moves the verdict for its effort. Each names the element, what it is now with evidence, and exactly what to change it to. Keep the brand. Under 300 words unless the user asked for more.

## 5. On your own work

Run this on every page you build before reporting it. Fix every Fix first item and every tell, capture again, and include the score and the before/after in your report.
