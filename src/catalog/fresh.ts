import { RELEASES } from './trust'

/* A piece is New for two weeks after it first appears in the changelog (RELEASES). Launching it there is the only
   step: nothing is typed by hand, and the tag comes off by itself. A later release that lists the piece again (an
   update, not a launch) doesn't restart the clock, because only the first appearance counts, and a release
   marked update (pieces that shipped before the changelog listed them) launches nothing. */

export const NEW_DAYS = 14

/** Judged against the day the site was built, not the visitor's clock, so the server and browser agree on the
    order (New first) and a prerendered page never jumps after load. Each deploy moves the day forward. */
const TODAY = Date.parse(`${process.env.NEXT_PUBLIC_BUILT_DAY ?? RELEASES[0].date}T00:00:00Z`)

const DAY = 86_400_000

/** The day each page first appeared in the changelog, keyed by its href. */
const LAUNCHED = new Map<string, number>()
for (const r of RELEASES) {
  if (r.update) continue
  for (const it of r.items) {
    if (!it.href) continue
    const at = Date.parse(`${r.date}T00:00:00Z`)
    const was = LAUNCHED.get(it.href)
    if (was === undefined || at < was) LAUNCHED.set(it.href, at)
  }
}

/** Whether the page at this href launched within the last NEW_DAYS days. */
export function isNew(href: string, now = TODAY) {
  const at = LAUNCHED.get(href)
  return at !== undefined && now - at < NEW_DAYS * DAY
}


/** The list with its New pieces moved to the front, newest first; everything else keeps its order. */
export function newFirst<T>(items: readonly T[], href: (item: T) => string): T[] {
  const day = (x: T) => (isNew(href(x)) ? (LAUNCHED.get(href(x)) ?? 0) : -1)
  return items.map((x, i) => ({ x, i, d: day(x) })).sort((a, b) => b.d - a.d || a.i - b.i).map((r) => r.x)
}
