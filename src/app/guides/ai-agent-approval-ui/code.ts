/* Short excerpts only. The toolApproval shapes match the human-in-the-loop guide's samples, typechecked against ai 7.0.153. */

export const RISK = `// app/api/chat/route.ts
toolApproval: {
  // reads run on their own; these wait for a person
  sendEmail: 'user-approval',
  deleteRecord: 'user-approval',
  // money: small refunds go through, the rest wait
  refund: ({ amount }) =>
    amount > 50 ? 'user-approval' : undefined,
}`

/* The free example: an approval-requested refund part drawn with the free tool call and agent status plus shadcn's
   Button. Typechecked against ai 7.0.153 with a typed refund tool (UIToolInvocation<InferUITool<typeof refund>>). */
export const FREE = `// app/support/RefundPart.tsx
// p is the tool-refund part; addToolApprovalResponse comes from useChat
// Buttons only answer; the server checks who approved (#enforce)
if (p.state === 'approval-requested') {
  const answer = (approved: boolean) =>
    addToolApprovalResponse({ id: p.approval.id, approved })
  return (
    <div>
      <AgentStatus status="waiting" label="Support bot needs you" />
      <p>Refund {money(p.input.amount)} to {p.input.customer}</p>
      <Button variant="outline" onClick={() => answer(false)}>Deny</Button>
      <Button onClick={() => answer(true)}>Approve refund</Button>
    </div>
  )
}
if (p.state === 'output-denied') return <p>Not refunded.</p>
return (
  <ToolCall
    tool="Stripe"
    running="Refunding"
    done="Refunded"
    target={money(p.input?.amount) + ' to ' + p.input?.customer}
    state={p.state === 'output-available' ? 'done'
      : p.state === 'output-error' ? 'error' : 'running'}
  />
)`
