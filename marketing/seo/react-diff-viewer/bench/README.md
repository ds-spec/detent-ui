# React diff viewer render test (Dec 7, 2026)

Numbers used in `/guides/react-diff-viewer`. Each library renders the same slice of TypeScript's `lib.dom.d.ts` in split view, set up as its README's quick start shows.

- Fixtures: `node gen.mjs` (needs `typescript` installed, or `LIB_DOM=path`). 500 lines / 12 hunks, 5,000 lines / 125 hunks, 5,000 lines with every 4th line changed (`5000h`).
- `npm i --legacy-peer-deps` (react-diff-viewer only installs on React 19 with that flag), `npx vite build`, `npx vite preview --port 5399`.
- `RUNS=5 SIZES=500,5000,5000h node run.mjs` drives headless Chromium (Brave's binary here; change `executablePath`). One fresh page load per run.
- Ready = `root.render` to the last DOM change (1.5 s of quiet ends a run). Longest frame = longest Long Animation Frame after `root.render` (frames under 50 ms are not reported).
- `node summarize.mjs results-500-5000-5000h.json` prints medians.

Machine: Apple M4, 16 GB, macOS 27.0.1, Chromium 158.0.8127.92.

The `.txt` endings keep these files out of the Detent repo's typecheck and lint. Drop them when you copy the folder out to run it.
