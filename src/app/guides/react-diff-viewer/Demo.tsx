'use client'

import { DiffReview } from '@/lab/components/diff/DiffReview'
import type { Hunk } from '@/lab/components/diff/DiffReview'

/* The free Diff review itself, complete and waiting: the guide ends on reviewing a change an agent wrote, so the cover
   is that review, ready to take A and R. Same refund change as the piece's own demo. */
const HUNKS: Hunk[] = [
  {
    id: 'limits',
    scope: 'LIMITS',
    o: 12,
    n: 12,
    lines: [
      ['ctx', 'export const LIMITS = {'],
      ['del', '  windowDays: 30,'],
      ['add', '  windowDays: 45,'],
      ['ctx', '  autoRefundMax: 150,'],
      ['del', '  approvalOver: 1000,'],
      ['add', '  approvalOver: 500,'],
      ['ctx', '}'],
    ],
  },
  {
    id: 'refund',
    scope: 'refund(order)',
    o: 28,
    n: 28,
    lines: [
      ['ctx', 'export function refund(order: Order) {'],
      ['del', '  if (order.damaged) return hold(order)'],
      ['add', '  if (order.damaged && isSmall(order)) {'],
      ['add', "    return issue(order, 'damaged')"],
      ['add', '  }'],
      ['ctx', '  return review(order)'],
    ],
  },
  {
    id: 'approval',
    scope: 'needsApproval(order)',
    o: 41,
    n: 43,
    lines: [
      ['ctx', 'function needsApproval(order: Order) {'],
      ['del', '  return order.total > 1000'],
      ['add', '  return order.total > LIMITS.approvalOver'],
      ['ctx', '}'],
    ],
  },
]

export function Demo() {
  return <DiffReview title="Apply the Q3 refund rules" file="src/billing/refunds.ts" hunks={HUNKS} size={{ w: 640, h: 520 }} />
}
