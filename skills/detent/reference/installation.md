# Install Detent

Detent installs with the shadcn CLI as source files the project owns, under `components/detent/` (or `src/components/detent/` in a `src` project). There is no package to import from and nothing to keep in sync: edit the files like the rest of the app.

Run `node <skill-dir>/scripts/check.mjs` first. It reports what is already set up, what is missing and whether Detent's tokens would clash with the project's own. Then do only the steps it says are missing, in this order.

## Requirements

- React 19 and Tailwind CSS v4 (`tailwindcss` 4.x with `@import "tailwindcss"` in the global stylesheet). Next.js is what Detent is tested on; Vite + React works the same way with the paths below adjusted.
- Tailwind v3 or React 18: stop and tell the user. Detent's styles are written for v4's `@theme`, and pieces use React 19 APIs. Don't try to backport.

## 1. shadcn

If the project root has no `components.json`:

- **A new or bare project:** `npx shadcn@latest init --defaults --yes`.
- **A project with its own stylesheet and colours:** don't run init; it overwrites the project's own colour variables. Write `components.json` by hand as [existing-projects.md](existing-projects.md) shows.

Then open the global stylesheet (Next.js: `app/globals.css` or `src/app/globals.css`). If init wrote `--font-sans: var(--font-sans)` (a variable pointing at itself, so the app font stops applying), set it to the font variable the root layout defines, for example `var(--font-geist-sans)`. Same for `--font-mono`.

## 2. The theme

```bash
npx shadcn@latest add https://detentui.com/r/theme
```

It adds `components/detent/detent.css` and imports it from the global stylesheet. Every piece draws with its tokens and utilities (`bg-surface`, `text-ink`, `text-ink-3`, `shadow-raised`, `text-footnote`…).

**In a project with its own design system**, run `check.mjs` again right after this step. If it lists clashes, follow [existing-projects.md](existing-projects.md) before installing any piece.

## 3. Motion and dark mode

- Pieces animate with `motion`. If it isn't in package.json, `npm i motion`. Wrap the root layout's children once in `<MotionConfig reducedMotion="user">` from `motion/react` (a small client component if the layout is a server component).
- Detent goes dark from a `.dark` class or `data-theme="dark"` on `<html>`. If the project already handles its theme (next-themes or its own script), leave it. Otherwise install `next-themes` and wrap the children in `<ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>`, with `suppressHydrationWarning` on `<html>`.

## 4. Agent rules

Fetch https://detentui.com/agents.md and append it to `AGENTS.md` (or `CLAUDE.md`) at the project root. If a block between `<!-- detent:start -->` and `<!-- detent:end -->` is already there, replace it. Later sessions then pick the right pieces without this skill.

## 5. Pieces

```bash
npx shadcn@latest add https://detentui.com/r/<id>
npx shadcn@latest add @detent-pro/<id>
```

The second form is for Pro pieces and needs the registry in [registry.md](registry.md). Before using a piece, read its API file in `reference/components/<id>.md` (blocks: `reference/blocks/<id>.md`). After each install in a project that was namespaced, run `node <skill-dir>/scripts/namespace.mjs` again.

## 6. Check

- `node <skill-dir>/scripts/check.mjs` reports everything as set up.
- `npx tsc --noEmit` passes.
- A page with one piece renders in light and dark (`node <skill-dir>/scripts/shot.mjs <url> out.png --scheme dark`).
