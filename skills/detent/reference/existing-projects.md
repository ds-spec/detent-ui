# Detent in a project that already has a design system

Most projects already have colours, fonts and components. Detent has to fit in without changing any of them. The rule: **after you add Detent, every page that existed before looks exactly the same.**

## 1. Look before you install

```bash
node <skill-dir>/scripts/check.mjs
```

It reports the React and Tailwind versions, what Detent setup exists, whether the project is shadcn-themed, which of Detent's token names the project already uses, how the project goes dark, and the project's own accent. Read it all before changing anything. Also read the global stylesheet and two or three existing components, so what you write around the pieces looks like the project, not like a new app.

## 2. Don't run `shadcn init` in a project with its own stylesheet

`shadcn init` rewrites the global stylesheet: it adds shadcn's colour variables and overwrites any the project already has with the same names (`--accent`, `--muted`, `--primary`, `--border`…). In a project with its own brand that silently replaces the brand colour.

- If `components.json` exists, skip init.
- If it doesn't and the project has its own stylesheet, write `components.json` by hand instead. That is all `shadcn add` needs:

  ```json
  {
    "$schema": "https://ui.shadcn.com/schema.json",
    "style": "new-york",
    "rsc": true,
    "tsx": true,
    "tailwind": { "config": "", "css": "src/app/globals.css", "baseColor": "neutral", "cssVariables": true, "prefix": "" },
    "iconLibrary": "lucide",
    "aliases": { "components": "@/components", "utils": "@/lib/utils", "ui": "@/components/ui", "lib": "@/lib", "hooks": "@/hooks" }
  }
  ```

  Set `tailwind.css` to the real global stylesheet and the aliases to the project's import alias (check `tsconfig.json` paths; without `src/`, the stylesheet is usually `app/globals.css`).
- Only run init in a new project, or when the user agrees to shadcn's colours.

After any shadcn command, look at `git diff` on the global stylesheet. The only change should be one `@import` of `detent.css`. If anything else changed, put the project's own values back.

## 3. Keep Detent's names out of the project's way

Install the theme and the pieces, then run:

```bash
node <skill-dir>/scripts/namespace.mjs
```

It does three things inside `components/detent/` only, and never touches the project's own files:

- **Clashing names.** Detent's tokens use short names (`--surface`, `--line`, `--bg`, `--danger`…). Any the project also defines get a `dt-` prefix in Detent's copy (`--dt-surface`, `bg-dt-surface`, `text-dt-ink`), so they can't recolour the app.
- **Borrowed colours.** In a shadcn-themed project, Detent follows the project's shadcn colours (`--background`, `--muted`, `--accent`…) so it matches. In a project that uses those names for something else (a text colour called `--muted`, a brand colour called `--accent`), Detent uses its own values instead.
- **Dark mode.** Detent goes dark with `.dark` or `data-theme="dark"`. If the project goes dark with the system (`prefers-color-scheme`), Detent follows that too.

It records what it did in `.detent/namespace.json`. **Run it again after every Detent piece you install**: new pieces arrive with the original names.

Then `check.mjs` again: the design-system section should be all ticks.

## 4. Build in the project's language

- Use the project's own components, tokens, spacing and type for everything around the pieces. Use Detent's tokens (`bg-surface` or `bg-dt-surface` after namespacing) only inside or right next to a piece, where matching the piece matters more.
- Keep the project's accent as the accent. Don't introduce Detent's.
- Match the project's patterns: its data fetching, its state, its file layout, its naming. A Detent piece is a component like any other in the codebase.
- Never edit a piece's internals to restyle it. Use its props, then its `className`, and only then its source.

## 5. Prove nothing else changed

Screenshot two or three pages that existed before, in light and dark, before you start and again at the end, and compare them. They should be identical. Then screenshot the new work.

```bash
node <skill-dir>/scripts/shot.mjs http://localhost:3000/ before.png
node <skill-dir>/scripts/shot.mjs http://localhost:3000/ before-dark.png --scheme dark
```
