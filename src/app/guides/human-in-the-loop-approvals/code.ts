/* Short excerpts only: the lines that matter, not whole files. Each is cut from a version typechecked against AI SDK 7.0. */

export const ROUTE = `// app/api/chat/route.ts
refund: tool({
  description: 'Refund an order to the card it was paid with',
  inputSchema: z.object({ orderId: z.string(), amount: z.number() }),
  needsApproval: true, // the model can ask; only a person can run it
  execute: async ({ orderId, amount }) => stripe.refund(orderId, amount),
}),`

export const CLIENT = `// app/support/Chat.tsx
const { messages, addToolApprovalResponse } = useChat({
  sendAutomaticallyWhen: lastAssistantMessageIsCompleteWithApprovalResponses,
})

// a refund waiting for a person
if (p.type === 'tool-refund' && p.state === 'approval-requested') {
  addToolApprovalResponse({ id: p.approval.id, approved: true })
}`

export const DETENT = `// app/support/Agent.tsx
refund: {
  risk: 'high', // money takes a second press
  reason: 'Moves money',
  confirm: (i: { amount: number }) => \`Refund \${money(i.amount)}\`,
},`
