import { LIBRARIES } from '@/app/premium-shadcn-components/libraries'

/* Drawn product moments for the guide cards, after Vercel's bento: the visual sits top right, the words bottom left.
   Each one shows what the guide is about, with the same data the guide and the live demo use. */

/* An agent's run, the way the Agent chat block lists it: two reads done, then the refund waiting for a yes
   (amber waits for a person). Same language as the comparison card: one panel, fading in from the left. */
const STEPS: { what: string; via: string; done?: string }[] = [
  { what: 'Looked up order #4471', via: 'Shopify', done: '1.1s' },
  { what: 'Tracked the parcel', via: 'DHL', done: '0.8s' },
  { what: 'Checked the refund policy', via: 'Help center', done: '0.4s' },
]

export function ApprovalsArt() {
  return (
    <div aria-hidden className="pointer-events-none relative -mr-6 mb-8 [mask-image:linear-gradient(90deg,transparent,#000_30%)] sm:absolute sm:right-0 sm:top-7 sm:mb-0 sm:mr-0 sm:w-[56%] sm:max-w-[440px]">
      <RunPanel className="rounded-l-[10px]" />
    </div>
  )
}

/* The run itself, on its own: used inside the card above and, larger, as the guide's cover. */
export function RunPanel({ className = 'rounded-[10px]' }: { className?: string }) {
  return (
      <div className={`overflow-hidden bg-surface shadow-[0_0_0_1px_var(--line)] ${className}`}>
        <ul>
          {STEPS.map((r) => (
            <li key={r.what} className="grid grid-cols-[1fr_auto] items-center gap-4 px-4 py-2.5 text-[13px] shadow-[0_1px_0_var(--line)]">
              <span className="text-ink-2">
                {r.what} <span className="text-ink-3">· {r.via}</span>
              </span>
              <span className="tnum flex items-center gap-1.5 text-ink-3">
                <svg width="11" height="11" viewBox="0 0 12 12" className="text-ok">
                  <path d="M2.5 6.2 5 8.5l4.5-5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                {r.done}
              </span>
            </li>
          ))}
        </ul>
        <div className="bg-[color-mix(in_oklab,#d97706_7%,var(--surface))] px-4 py-3.5">
          <div className="flex items-center justify-between gap-4 text-[13px]">
            <span className="text-ink">
              Refund $86.00 to Lucía <span className="text-ink-3">· Stripe</span>
            </span>
            <span className="flex items-center gap-1.5 text-[12px] text-[#b45309]">
              <span className="size-1.5 rounded-full bg-[#d97706]" /> Needs you
            </span>
          </div>
          <div className="mt-3 grid grid-cols-2 gap-2 text-[12.5px]">
            <span className="rounded-[6px] bg-surface py-1.5 text-center text-ink-2 shadow-[0_0_0_1px_var(--line)]">Deny</span>
            <span className="rounded-[6px] bg-ink py-1.5 text-center text-surface">Approve</span>
          </div>
        </div>
      </div>
  )
}

/* The comparison: every library's price and how you pay, our row lit. Fades in from the left like a table seen in passing. */
export function ComparisonArt() {
  const rows = LIBRARIES.map((l) => ({ name: l.name, price: l.price.split(',')[0].replace(' for a year', '/yr').replace(' a month or $389 a year', '/mo'), once: l.model === 'One-time', ours: !!l.ours }))
  return (
    <div aria-hidden className="pointer-events-none relative -mr-6 mb-8 [mask-image:linear-gradient(90deg,transparent,#000_30%)] sm:absolute sm:right-0 sm:top-7 sm:mb-0 sm:mr-0 sm:w-[56%] sm:max-w-[440px]">
      <ul className="overflow-hidden rounded-l-[10px] bg-surface shadow-[0_0_0_1px_var(--line)]">
        {rows.map((r) => (
          <li key={r.name} className={`grid grid-cols-[1fr_auto_88px] items-center gap-4 px-4 py-2.5 text-[13px] shadow-[0_1px_0_var(--line)] last:shadow-none ${r.ours ? 'bg-[color-mix(in_oklab,var(--accent)_7%,var(--surface))]' : ''}`}>
            <span className={r.ours ? 'text-ink' : 'text-ink-2'}>{r.name}</span>
            <span className="tnum text-ink">{r.price}</span>
            <span className={`justify-self-start rounded-full px-2 py-0.5 text-[11.5px] ${r.ours ? 'bg-[var(--accent)] text-white' : 'bg-surface-2 text-ink-3'}`}>{r.ours ? 'Ours' : r.once ? 'Once' : 'Monthly'}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}

export const ART = { approvals: ApprovalsArt, comparison: ComparisonArt }
