# MCP install — Detent

> The page every company with an MCP server needs. Pick an editor and the exact config for it appears, choose remote or local and this project or everywhere, then copy: the card lights up in that editor's colour and waits until it connects.

Canonical: https://detentui.com/components/mcp
Last updated: 2026-12-18

## About

The page every company with an MCP server needs. Pick an editor and the exact config for it appears, choose remote or local and this project or everywhere, then copy: the card lights up in that editor's colour and waits until it connects.

## When to use

- Use it for: The install page for an MCP server: pick an editor, get its exact config, copy it.
- Don't use it for: Products without an MCP server.

## Placement

Centred on the MCP or integrations page, about 460 wide and 560 tall. It is the page’s main action, so keep the rest of the page quiet around it.

## For agents

Prompt to give a coding agent: "Add Detent's MCP install to this project. Fetch https://detentui.com/components/mcp.md and follow its "For agents" steps. It's a Detent Pro piece: if the @detent-pro registry isn't set up here yet, do https://detentui.com/pro-setup.md first."

1. Check package.json: Detent needs React 19 and Tailwind CSS v4. If either is missing or older, stop and tell the user.
2. If the project root has no components.json, run `npx shadcn@latest init --defaults --yes` there.
3. This is a Pro piece. If components.json has no "@detent-pro" registry, or .env.local has no DETENT_PRO_KEY, follow https://detentui.com/pro-setup.md first. If the user has no Pro key, don't install it: tell them it needs Detent Pro and what it would add (this page's About), and only offer a free piece from https://detentui.com/agents.md if one genuinely does the same job.
4. Install it from the project root: `npx shadcn@latest add @detent-pro/mcp`
5. Make sure the root layout (in Next.js, app/layout.tsx) wraps its children once in `<MotionConfig reducedMotion="user">` from motion/react. Add it only if it is not there.
6. Import `McpInstall` from `@/components/detent/components/mcp/McpInstall` and render it where the user asked, sized and placed as the Placement section says. Start from the Example below (required props: `name`, `slug`, `url`, `icon`, `clients`), keep its layout, and swap in the project's real data.
7. If the project has no real data for it yet, put clearly marked placeholders in one content file. Never invent customer quotes, names or numbers and present them as real.
8. Detent pieces are client components. If you pass them functions (format, onChange, render props), do it from a client component; a server page can only pass plain data, so load the data on the server and hand it to a small client wrapper.
9. Use the Detent theme tokens (like bg-surface, text-ink, text-ink-3) for anything you draw around it, and className where the piece takes one. Don't rewrite its motion or internals.
10. Run the project's typecheck (for example `npx tsc --noEmit`; on a fresh Next.js project run `npx next typegen` first, or it can't find types like LayoutProps). If you can run the app, open the page at a desktop and a phone width and check it renders with no console errors.
11. If AGENTS.md or CLAUDE.md has no Detent section yet, add the block from https://detentui.com/agents.md so later tasks pick the right pieces.
12. Tell the user what you added, where, and anything they still need to fill in.

## Details

- Real setup for Cursor (with one-click install), Claude Code, Claude, Windsurf and Zed, built from your `url`, `slug` and `name`.
- Remote signs in with OAuth. Pass `pkg` and `envVar` to offer Local too, where the config runs your package with an API key.
- `onCreateKey` lets people make a key right in the card; it lands masked in the config and copies in full.
- This project or Everywhere changes the file and flags, and greys out for editors that only read a global config.
- Drive `status` from your server to show Waiting and then Connected with your `tools` count. Follows light and dark and reduced motion.

## Install

Part of Detent Pro. The `@detent-pro` registry must be in components.json and `DETENT_PRO_KEY` set in .env.local first: https://detentui.com/pro-setup.md

```bash
npx shadcn add @detent-pro/mcp
```

Needs React 19 and Tailwind CSS v4. The source lands in components/detent; import it from `@/components/detent/components/mcp/McpInstall`.

## Looks like

![MCP install](https://detentui.com/components/mcp/opengraph-image)

This is the example below, rendered. The live, interactive version is at https://detentui.com/components/mcp.

## Example

A working example that typechecks against the installed piece. Keep its layout as a starting point and swap the sample data for the project's real data. Outer wrappers like `size-full` or a dark background come from the demo stage: give the parent a real size, or drop them.

```tsx
'use client'

import { useState } from 'react'
import { McpInstall } from '@/components/detent/components/mcp/McpInstall'
import type { McpClient, McpStatus } from '@/components/detent/components/mcp/McpInstall'

// Use each editor's real logo as the icon (simple-icons has most of them).
const clients: McpClient[] = [
  { id: 'cursor', label: 'Cursor', icon: <span>C</span> },
  { id: 'claude-code', label: 'Claude Code', tint: '#D97757', icon: <span>✳</span> },
  { id: 'windsurf', label: 'Windsurf', tint: '#14b8a6', icon: <span>W</span> },
]

export function ConnectPage() {
  // Drive status from your server: 'waiting' after a copy, 'connected' once the editor first calls in.
  const [status, setStatus] = useState<McpStatus>('idle')
  return (
    <div className="w-[460px] max-w-full">
      <McpInstall
        name="Northwind"
        slug="northwind"
        url="https://mcp.northwind.dev/mcp"
        description="Your Northwind projects, deploys and logs"
        icon={<img src="/logo.svg" alt="" />}
        clients={clients}
        tools={10}
        status={status}
        onCopy={() => setStatus('waiting')}
      />
    </div>
  )
}
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `name` (required) | `string` |  | Your server's name, shown in the title and configs. |
| `slug` (required) | `string` |  | The key your server is saved under in each editor's config. |
| `url` (required) | `string` |  | The remote server's URL. |
| `icon` (required) | `ReactNode` |  | Your logo, shown in the dark tile. |
| `description` | `string` |  | One line on what the server gives access to. |
| `clients` (required) | `McpClient[]` |  | The editors to offer: an id, a label, an icon and an optional tint for the copy glow. |
| `tools` | `number` |  | How many tools the server exposes, shown once connected. |
| `client` | `McpClientId` |  | The editor to show, when you control it. Pair with onClientChange. |
| `defaultClient` | `McpClientId` |  | The editor to start on when you don't control it. |
| `onClientChange` | `(id: McpClientId) => void` |  | Called with the editor a person picks. |
| `status` | `McpStatus` |  | idle, waiting or connected. Drive it from your server; left out, copying sets waiting. |
| `onCopy` | `(id: McpClientId) => void` |  | Called with the editor when the config is copied or Add to Cursor is pressed. |
| `auth` | `string` | `'OAuth'` | How the remote server signs in, shown in the header. |
| `pkg` | `string` |  | Your npm package. Set it to offer a Local option that runs it with npx. |
| `envVar` | `string` |  | The environment variable the local server reads its key from. |
| `apiKey` | `string` |  | A key to put in the local config. |
| `onCreateKey` | `() => string \| Promise<string>` |  | Makes a key when "Create one" is pressed; return it and it lands in the config. |
| `defaultTransport` | `McpTransport` | `'remote'` | Start on remote or local. |
| `defaultScope` | `McpScope` | `'global'` | Start on this project or everywhere. |

## Keyboard shortcuts

| Keys | Action |
| --- | --- |
| Arrows | Move between editors |

## Motion and accessibility

- Wrap your root layout once in `<MotionConfig reducedMotion="user">` from motion/react; every Detent piece then respects reduced motion.
- Style it through the Detent theme tokens and `className`, not by editing internals first.

Every Detent piece, with when to use each: https://detentui.com/llms.txt · Agent rules to paste into AGENTS.md: https://detentui.com/agents.md

## Related
- [AI Coding Agent UI Components for React](https://detentui.com/ai-coding-agent-ui)
- [All components](https://detentui.com/components)
- [Pro](https://detentui.com/pro)
