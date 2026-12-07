# SEO brief: "react diff viewer" (Dec 7, 2026)

Draft article: `marketing/seo/react-diff-viewer/article.md`. Nothing is published, committed or added to `src/catalog/guides.ts`.

## 0. How this was researched, and what's missing

- **Live Google** (US, English, logged-out, in the BrowserOS neo browser): autocomplete through Google's suggest endpoint for about 50 seed queries; full page-1 results for 7 queries. Google started showing its "unusual traffic" check after that, so I stopped and did not try to get around it.
- **npm registry + npm downloads API + GitHub API**: version, publish date, peer dependencies, licence, weekly downloads and repo activity for every library named.
- **Search Console** (detentui.com, Nov 3 to Dec 5, read-only): 91 clicks, 425 impressions, average position 12.3. Of the 91 clicks, 48 came from branded queries ("detent ui", "detent", "detentui"). Non-branded queries had at most 4 impressions each, and none mention diff. So the site has almost no non-branded search traffic yet, and no existing page competes for this keyword.
- **Not available:** no keyword tool (Ahrefs, Semrush, Keyword Planner). **So there is no real search volume, KD or CPC below.** Every demand or difficulty figure is my estimate and labelled that way.
- Read on the site first: home, /components (all 43 via llms.txt), /blocks (19), /templates (2), /docs, /pro, /guides and its 4 articles, `src/catalog/guides.ts`, `src/catalog/guide.ts`, `research/seo-aeo-geo-2026-11.md`, `marketing/aeo-baseline.md`.

## 1. Who the site is for

Technical founders and small agencies building AI products with coding agents, mostly English-speaking. No analytics access here; recommend **US / global English** (Google `gl=us`), same as the earlier AEO baseline. Existing guides cover AI Elements (2), human-in-the-loop approvals, and premium shadcn libraries. Nothing on the site covers diff viewers outside the `/components/diff` product page.

## 2. Shortlist of 5

Volume, KD and CPC: **not available** (no tool). "Demand" and "Difficulty" are my estimates from autocomplete depth, page-1 makeup and npm downloads.

| # | Primary keyword | Intent | Demand signal (real data) | Demand (estimate) | Difficulty (estimate) | Who ranks now | Detent fit |
|---|---|---|---|---|---|---|---|
| 1 | **react diff viewer** (+ "alternative", "component") | Choosing a library | 10 autocomplete variants incl. *alternative, component, npm, demo, continued, github*; "react 19" in related searches; react-diff-viewer 394k + fork 1.56M weekly npm downloads | Medium | Medium for the head term, **low for "alternative"** | npm, GitHub, the 2020 demo page, StackBlitz, shadcn.io AI block; AI Overview | Free Diff review; Pro Code review block |
| 2 | shadcn diff viewer | Find a shadcn component | 3 autocomplete variants (*viewer, view, code diff*) | Low | Medium: 7 shadcn registries already have pages | shadcn.io tool, assistant-ui, shoogle, shadcn-ui-blocks, reui, drift-ui | Diff review |
| 3 | llm agent trace viewer | Find a tool / UI | "agent trace viewer", "llm agent trace viewer", "agent traces ui" | Low | High: MLflow, Hugging Face, LangSmith, Datadog, OpenSearch docs | Observability platforms | Run waterfall (Pro), a weak match for platform intent |
| 4 | ai agent ui components / examples | Browse libraries | 10 variants (*design, framework, components, template, examples, library*) | Medium-high | High | shadcn AI Elements, assistant-ui, prompt-kit, aicss, Reddit | Broad; overlaps the AI Elements alternatives guide |
| 5 | copilotkit alternatives | Comparison | 7 variants (*open source, reddit, free, ag-ui*) | Low-medium | Medium: G2, StackShare, AlternativeTo, Reddit, AI Overview | Directories | Detent covers UI only, not CopilotKit's runtime; would cannibalise `/guides/ai-elements-alternatives` |

## 3. Winner: "react diff viewer"

Scored on the brief's weights (H = strong, M = medium, L = weak):

| | Intent match | Topical relevance | SERP beatable | Demand | Differentiation | Internal links | Commercial |
|---|---|---|---|---|---|---|---|
| react diff viewer | H | H | M (head) / H (alternative) | M | H | H | M |
| shadcn diff viewer | H | H | M | L | M | H | M |
| llm agent trace viewer | L | M | L | L | M | M | M |
| ai agent ui components | M | H | L | M-H | L | H | H |
| copilotkit alternatives | M | M | M | L-M | L | M | L |

**Why this one.**
- **Real demand:** Google autocompletes ten variants, and npm shows about 2 million weekly downloads across the two packages people search by name. Those downloads mean a lot of people install the package; how many search for it is still an estimate.
- **Weak, stale page 1:** for "react diff viewer alternative", no result on page 1 answers the question. The results are a 4-year-old Reddit thread about JSON, npmtrends, desktop diff tools, AlternativeTo for Diffchecker, and SourceForge. For "react diff viewer" itself, page 1 is package pages plus a demo page last updated for the 2020 release. There is no editorial comparison.
- **A real problem to solve:** the most-searched package is broken on React 18 and 19. Its peer dependencies stop at React 16, and the last release was May 2020. Google's own AI Overview says so, so readers are already looking for what to switch to.
- **Detent's angle:** nobody on page 1 covers reviewing AI-written changes hunk by hunk, which is exactly what the free Diff review does. It links cleanly to the free component (`/components/diff`), the Pro `code-review` and `task-to-merge` blocks, and the approvals guide.
- **No cannibalisation:** `/components/diff` is a product page for "AI code diff review component". The article targets the library-choice query and links to it.

**Risks.** The head term "react diff viewer" is navigational (people want the npm page), so the realistic target is "alternative", "react 19", "component" and AI Overview citations, not position 1 for the head term. The domain is young (Detent appeared on 0 of 15 test queries on Dec 2). No ranking is guaranteed.

## 4. SERP analysis (Google US, Dec 7, 2026)

**"react diff viewer"**, top results in order: npmjs react-diff-viewer (2020) · GitHub packages mirror (superblocksteam) · praneshravi.in demo · npmjs react-diff-viewer-continued · **AI Overview** (recommends the continued fork; table of the fork, @git-diff-view/react and the original) · jsDelivr (@alexbruf fork) · aeolun.github.io docs · unpkg · StackBlitz · shadcn.io "Code Diff Viewer AI Block". Related searches: *react-diff-viewer-continued, example, react-diff-view npm, github, **react 19**, **alternative**, alexbruf, continued github*.

**"react diff viewer alternative"**: Reddit r/reactjs (2022, about JSON diff; Google marks "Missing: alternative") · npmtrends · diffcheck.io (desktop tools) · dev.to online diff checkers · npm-compare.com · SourceForge · npm fork · AlternativeTo (Diffchecker) · altbox. PAA: only generic questions ("best git difftool", "how do I view a diff file").

**"react diff viewer component"**: npm original · GitHub fork · demo page · jsDelivr · GitHub packages · react-diff-view npm · unpkg · shadcn.io AI block · safeguard.sh security post on react-diff-view.

**"shadcn diff viewer"** (for comparison): shadcn.io text tool · assistant-ui Diff Viewer · shoogle · shadcn-ui-blocks · shadcnregistry · reui · shadcn.io changelog · drift-ui.

**What the SERP satisfies:** finding the package and its install line. **What's missing:** a dated comparison; which libraries take a patch and which take strings; React 19 status; licence (Pierre is Apache-2.0); CDN and CSP issues with Monaco; Tailwind conflicts; anything about accept and reject for AI-written code. Only the AI Overview mentions @git-diff-view. **Nobody mentions @pierre/diffs**, even though it has 6.7M weekly downloads and ships `diffAcceptRejectHunk`. **Authority:** npm and GitHub are very high authority, but they answer a different question. The editorial slots are filled by weak or off-topic pages.

## 5. Strategy and outline

- **Primary:** react diff viewer
- **Secondary:** react diff viewer alternative · react-diff-viewer-continued · react diff viewer component · react diff viewer react 19 · react-diff-view · git diff view react · monaco diff editor react · ai code diff review
- **Long-tail answered:** react-diff-viewer peer dependency error React 18 / 19; diff two JSON objects in React; accept or reject hunks in React; diff viewer for git patch in React
- **Entities:** jsdiff, Monaco Editor, CodeMirror, Shiki, Emotion, Tailwind CSS, shadcn/ui, Web Workers, unified diff, hunk, npm peerDependencies
- **Intent:** "Which React diff library should I install today, and does it work on React 19?" Secondary: "How do I let someone accept or reject an AI's change?"
- **Angle:** dated, sourced facts (npm and GitHub, Dec 7), organised by *input format* (strings vs patch) and *job* (view, edit, review AI changes), with a code path from two strings to an accept/reject review and back to a file. The code was run and typechecked.
- **Outline:** short answer → which one to use (table) → the seven side by side (table) → why react-diff-viewer breaks → one section per library → Monaco and CodeMirror → reviewing an AI agent's diff (with code) → things that decide it quickly → sources.
- **Questions answered:** Is react-diff-viewer maintained? Does it work with React 19? What replaces it? Which takes a git patch? Which can edit? Which can accept/reject hunks? Which is not MIT? How do I diff JSON?

## 7. SEO package

| Field | Value |
|---|---|
| SEO title | React Diff Viewer: 7 Libraries Compared for React 19 (2026) |
| H1 | React Diff Viewer: 7 Libraries Compared for React 19 |
| Slug | `/guides/react-diff-viewer` |
| Meta description (148 chars) | react-diff-viewer is unmaintained. Seven React diff viewers compared: input format, React 19 support, licence, and which to use for AI code review. |
| Guides card `short` / `line` | "React diff viewers" / "Seven libraries for showing a diff in React, which still work on React 19, and how to review an AI's change." |
| topic / minutes / art | Comparisons / 8 / `comparison` (existing art; a new `diff` art is optional) |
| Canonical | `https://detentui.com/guides/react-diff-viewer` (the site's `page()` helper sets it) |
| Structured data | `BreadcrumbList` + `TechArticle`, same as the other guides. No FAQPage, because the article has no FAQ section. |
| Image | The guides `opengraph-image.tsx` pattern. Alt: "Seven React diff viewer libraries compared by input, React 19 support and licence". Optional in-page visual: a live `DiffReview` demo in the AI review section, as the approvals guide does with its Demo. |
| Internal links (all return 200 today) | `/components/diff`, `/blocks/code-review` (Pro), `/blocks/task-to-merge` (Pro), `/guides/human-in-the-loop-approvals`. Add a link **to** the new guide from `/components/diff` ("Comparing diff libraries?") and from `/guides/ai-elements-alternatives`. |
| External references | npm pages of all 7 packages, the 4 GitHub repos, diffs.com/docs, codemirror.net merge reference, jsdiff (all checked; npmjs.com returns 403 to curl but works in a browser) |
| After publishing | Add to `GUIDES` in `src/catalog/guides.ts` (feeds /guides, the sitemap, RSS and llms.txt), add a "Cite this site for" line in llms.txt, and request indexing in Search Console. |

**To publish:** the repo publishes guides as TSX pages (`src/app/guides/<slug>/page.tsx` with Section, Rail and shiki code, plus an entry in `GUIDES`). The draft is markdown so nothing goes live by accident. Turning it into the page is a straightforward port that follows `ai-elements-alternatives/page.tsx`.

## 8. QA (done)

- Every number re-checked against its source on Dec 7. The download window is stated, and so is the caveat that counts include transitive installs.
- The jsdiff code was run with 2 hunks in all accept/reject combinations; accepting both reproduces the new file exactly. Typechecked with `tsc --strict`.
- Removed: bundle-size claims (not measured), Pierre's "300× faster than Shiki" (their benchmark, and about their beta highlighter, not diffing), star counts, and any claim of hands-on performance testing.
- Detent appears in one section and one row, where it fits. It is never ranked first, and the other options in that section come first.
- No FAQ, no generic conclusion.

## 9. Up to 3 future topics (no overlap)

1. **"LLM trace viewer in React"**: keep for later. Page 1 is observability platforms (MLflow, LangSmith, Hugging Face), so for now pitch the Run waterfall through a dev.to or X post, not a guide.
2. **"React funnel chart" / "shadcn funnel chart"**: flagged in the Nov 19 research as weak competition, and Detent has Flow funnel. Check the live SERP first.
3. **"AI model selector UI" (with reasoning effort)**: autocomplete shows *ai model selector ui* and *reasoning effort openai/claude*. Detent's free Model & effort piece fits, and nothing on the site targets it.

## 10. Second pass (Dec 7, after review)

- **Competitor found after the first SERP check:** Wingo UI, "React Diff Viewer in React 19: Split, Unified, Word Diffs" (Oct 16, 2026). It covers 3 libraries plus its own Pro viewer, with an npm facts table and whole-file accept/reject. It has no Pierre, no editors, no TypeScript or performance data, and no per-hunk review.
- **Added to the page:** a features block (views, highlighting, large diffs, styling, last commit; all seven ship types), our own render test, a disclosure that Detent is ours, and the corrected original-package facts (`ERESOLVE` on React 19; last commit Apr 2022; still renders when forced in).
- **Render test:** harness and raw results in `bench/` (7 libraries × 3 cases × 5 fresh loads, headless Chromium 158, Apple M4). Medians are in the page's `SPEED` table.
- **Links into the page:** `/components/diff` (a line from `GuideFor`, driven by `pieces`/`ask` in `GUIDES`) and `/guides/ai-elements-alternatives`.
