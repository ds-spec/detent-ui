/* Short excerpts only: the lines that matter, not whole files. Each is cut from a version typechecked against AI SDK 7.0 (7.0.153). */

export const ROUTE = `// app/api/chat/route.ts
const tools = {
  lookupOrder, // reads only: runs as usual
  refund: tool({
    description: 'Refund an order to the card it was paid with',
    inputSchema: z.object({ orderId: z.string(), amount: z.number() }),
    execute: ({ orderId, amount }) => stripe.refund(orderId, amount),
  }),
}

const result = streamText({
  model,
  messages: await convertToModelMessages(messages, { tools }),
  tools,
  // the model can ask; only a person can run it
  toolApproval: {
    refund: { type: 'user-approval', reason: 'Moves money' },
  },
})`

export const MIGRATE = `// app/api/chat/route.ts
// AI SDK 6: on the tool (deprecated in 7)
refund: tool({ ..., needsApproval: true })

// AI SDK 7: on the call
toolApproval: { refund: 'user-approval' }

// a rule moves too: only refunds over $50 need a person
toolApproval: {
  refund: ({ amount }) =>
    amount > 50 ? 'user-approval' : undefined,
}`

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
