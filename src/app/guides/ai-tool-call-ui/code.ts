/* Short excerpts only, typechecked against ai 7.0.153 (see the ToolPart check in the branch notes). The state names are the
   UIToolInvocation union in ai's index.d.ts: input-streaming, input-available, approval-requested, approval-responded,
   output-available, output-error, output-denied. */

export const STATE = `// app/agent/state.ts
import type { DynamicToolUIPart, ToolUIPart } from 'ai'

type Part = ToolUIPart | DynamicToolUIPart

// the seven AI SDK states, folded into the four a person needs
export function lineState(p: Part) {
  switch (p.state) {
    case 'output-available': return 'done'
    case 'output-error': return 'error'
    case 'approval-requested': return 'asking'
    case 'output-denied': return 'denied'
    default: return 'running' // input-streaming, input-available, approval-responded
  }
}`

export const PART = `// app/agent/ToolPart.tsx
import { getToolName, type DynamicToolUIPart, type ToolUIPart } from 'ai'
import { ToolCall } from '@/components/detent/tool-call'

// how each of your tools reads as a sentence
const WORDS: Record<string, [tool: string, running: string, done: string]> = {
  searchDocs: ['Docs', 'Searching', 'Searched'],
  createIssue: ['Linear', 'Creating issue', 'Created issue'],
}

export function ToolPart({ p }: { p: ToolUIPart | DynamicToolUIPart }) {
  const name = getToolName(p) // MCP tools arrive as dynamic-tool parts
  const [tool, running, done] = WORDS[name] ?? [name, 'Running', 'Ran']
  if (p.state === 'approval-requested') return <Ask p={p} />
  if (p.state === 'output-denied') return <p>Not run: {p.approval.reason ?? 'declined'}</p>
  return (
    <ToolCall
      tool={tool}
      running={running}
      done={done}
      state={p.state === 'output-available' ? 'done'
        : p.state === 'output-error' ? 'error' : 'running'}
      input={fields(p.input)}
      output={p.state === 'output-available' ? fields(p.output) : undefined}
      error={p.state === 'output-error' ? p.errorText : undefined}
    />
  )
}`

export const LIST = `// app/agent/Message.tsx
import { isToolUIPart } from 'ai'

// tool calls render in order, where they happened in the reply
{message.parts.map((p, i) =>
  isToolUIPart(p) ? <ToolPart key={p.toolCallId} p={p} />
    : p.type === 'text' ? <Markdown key={i}>{p.text}</Markdown>
    : null
)}`
