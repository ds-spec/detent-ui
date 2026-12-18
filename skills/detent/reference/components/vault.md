# Vault — Detent

> A web3 deposit card that covers the whole trip: connect a wallet, pick a token, drag to an amount that clicks into 25%, half and max, then watch it go from signing to confirmed on-chain, with a clear reason if it is declined or fails.

Canonical: https://detentui.com/components/vault
Last updated: 2026-12-18

## About

A web3 deposit card that covers the whole trip: connect a wallet, pick a token, drag to an amount that clicks into 25%, half and max, then watch it go from signing to confirmed on-chain, with a clear reason if it is declined or fails.

## When to use

- Use it for: Depositing to or withdrawing from a crypto vault or savings product.
- Don't use it for: Card checkout or fiat bank transfers.

## Placement

Centred in a deposit page or a modal, about 380 wide. Wire `onSubmit` to your wallet and return the outcome.

## For agents

Prompt to give a coding agent: "Add Detent's Vault to this project. Fetch https://detentui.com/components/vault.md and follow its "For agents" steps."

1. Check package.json: Detent needs React 19 and Tailwind CSS v4. If either is missing or older, stop and tell the user.
2. If the project root has no components.json, run `npx shadcn@latest init --defaults --yes` there.
3. Install it from the project root: `npx shadcn@latest add https://detentui.com/r/vault`
4. Make sure the root layout (in Next.js, app/layout.tsx) wraps its children once in `<MotionConfig reducedMotion="user">` from motion/react. Add it only if it is not there.
5. Import `Vault` from `@/components/detent/components/vault/Vault` and render it where the user asked, sized and placed as the Placement section says. Start from the Example below, keep its layout, and swap in the project's real data.
6. If the project has no real data for it yet, put clearly marked placeholders in one content file. Never invent customer quotes, names or numbers and present them as real.
7. Detent pieces are client components. If you pass them functions (format, onChange, render props), do it from a client component; a server page can only pass plain data, so load the data on the server and hand it to a small client wrapper.
8. Use the Detent theme tokens (like bg-surface, text-ink, text-ink-3) for anything you draw around it, and className where the piece takes one. Don't rewrite its motion or internals.
9. Run the project's typecheck (for example `npx tsc --noEmit`; on a fresh Next.js project run `npx next typegen` first, or it can't find types like LayoutProps). If you can run the app, open the page at a desktop and a phone width and check it renders with no console errors.
10. If AGENTS.md or CLAUDE.md has no Detent section yet, add the block from https://detentui.com/agents.md so later tasks pick the right pieces.
11. Tell the user what you added, where, and anything they still need to fill in.

## Details

- Pick SOL, ETH or USDT, or pass your own `tokens` with prices, wallet and vault balances.
- Drag the slider or tap the amount to type it. Max keeps a little back for network fees and says so.
- Shows the vault balance before and after, the connected wallet, the fee and what the deposit earns at your `apy`.
- `onSubmit` returns `ok`, `declined` or `failed`; each gets its own status line, and success links the transaction.

## Install

Free, MIT licensed.

```bash
npx shadcn add https://detentui.com/r/vault
```

Needs React 19 and Tailwind CSS v4. The source lands in components/detent; import it from `@/components/detent/components/vault/Vault`.

## Looks like

![Vault](https://detentui.com/components/vault/opengraph-image)

This is the example below, rendered. The live, interactive version is at https://detentui.com/components/vault.

## Example

A working example that typechecks against the installed piece. Keep its layout as a starting point and swap the sample data for the project's real data. Outer wrappers like `size-full` or a dark background come from the demo stage: give the parent a real size, or drop them.

```tsx
'use client'

import { useState } from 'react'
import { Vault } from '@/components/detent/components/vault/Vault'
import type { Result } from '@/components/detent/components/vault/Vault'
import { IRIS } from '@/components/detent/lib/iris'

export function VaultExample() {
  const [next, setNext] = useState<Result>('ok')
  const [k, setK] = useState(0)
  return (
    <div style={IRIS} className="flex size-full flex-col items-center justify-center gap-4 p-4">
      <Vault
        key={k}
        onSubmit={(p) => {
          
          return next
        }}
      />
      <div className="flex items-center gap-2 text-[12px] text-[var(--i-t3)]">
        Next result
        <span role="radiogroup" aria-label="Next result" className="flex rounded-full bg-[var(--i-tray)] p-0.5">
          {(['ok', 'declined', 'failed'] as const).map((r) => (
            <button key={r} type="button" role="radio" aria-checked={next === r} onClick={() => setNext(r)} className={`h-7 rounded-full px-2.5 capitalize transition-colors ${next === r ? 'bg-[var(--i-sheet)] text-[var(--i-t1)] shadow-[0_0_0_0.5px_var(--i-edge)]' : 'hover:text-[var(--i-t1)]'}`}>
              {r === 'ok' ? 'Success' : r}
            </button>
          ))}
        </span>
        <button type="button" onClick={() => setK((v) => v + 1)} className="rounded-full px-2 py-1 font-medium text-[var(--i-t2)] hover:text-[var(--i-t1)]">
          Reset
        </button>
      </div>
    </div>
  )
}
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `tokens` | `Token[]` | `TOKENS` | The tokens on offer with their price, wallet and vault balances, step, decimals, fee and explorer. |
| `wallet` | `string` | `'7xKX…9fQa'` | The connected wallet address, shortened. |
| `walletName` | `string` | `'Phantom'` | The wallet app's name, used in Connect and signing text. |
| `connected` | `boolean` | `false` | Whether the wallet starts connected. |
| `apy` | `number` | `6.2` | The yearly rate used to show what a deposit earns. |
| `onSubmit` | `(p: { mode: Mode; token: string; amount: number }) => Promise<Result> \| Result` |  | Runs the deposit or withdrawal and returns ok, declined or failed. |

## Keyboard shortcuts

| Keys | Action |
| --- | --- |
| Arrows | Change the amount |
| Home / End | Lowest / highest |

## Motion and accessibility

- Wrap your root layout once in `<MotionConfig reducedMotion="user">` from motion/react; every Detent piece then respects reduced motion.
- Style it through the Detent theme tokens and `className`, not by editing internals first.

Every Detent piece, with when to use each: https://detentui.com/llms.txt · Agent rules to paste into AGENTS.md: https://detentui.com/agents.md

## Related
- [All components](https://detentui.com/components)
- [Pro](https://detentui.com/pro)
