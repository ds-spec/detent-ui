/* Short excerpts only: what a reader types, never whole files. Every sample was typechecked against ai 7.0.153 and
   @ai-sdk/react 4.0.157. */

export const STATUS = `// app/agent/useAgentStatus.ts
const { status, messages } = useChat()

const waiting = messages.at(-1)?.parts.some(
  (p) => isToolUIPart(p) && p.state === 'approval-requested',
)

const state = waiting
  ? 'waiting' // amber: it needs a person
  : status === 'submitted' || status === 'streaming'
    ? 'working'
    : status === 'error'
      ? 'blocked'
      : 'done'`

export const TOOLS = `// app/agent/ToolLines.tsx
const calls = message.parts.filter(isToolUIPart).map((p) => ({
  name: getToolName(p),
  live: p.state === 'input-streaming' || p.state === 'input-available',
  failed: p.state === 'output-error',
}))`

export const SOURCES = `// app/agent/Sources.tsx
// on the route: toUIMessageStream({ stream, sendSources: true })
const sources = message.parts
  .filter((p) => p.type === 'source-url')
  .map((p) => ({ url: p.url, title: p.title }))`

export const USAGE = `// app/api/agent/route.ts
toUIMessageStream({
  stream: result.stream,
  originalMessages: messages,
  // the run's tokens ride along on the message, for the meter
  messageMetadata: ({ part }) =>
    part.type === 'finish' ? { usage: part.totalUsage } : undefined,
})`
