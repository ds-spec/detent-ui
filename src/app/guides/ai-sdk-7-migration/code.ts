/* Short excerpts only: what a reader types, never whole files. Every sample was typechecked against ai 7.0.153. */

export const INSTALL = `// terminal
npm install ai@latest @ai-sdk/react@latest @ai-sdk/openai@latest
npx @ai-sdk/codemod v7`

export const ROUTE6 = `// app/api/chat/route.ts
// AI SDK 6
const result = streamText({
  model,
  system: 'You are the support agent for Acme.',
  messages: await convertToModelMessages(messages),
  tools,
  stopWhen: stepCountIs(5),
  onFinish: ({ totalUsage }) => meter(totalUsage),
})

return result.toUIMessageStreamResponse({ originalMessages: messages })`

export const ROUTE7 = `// app/api/chat/route.ts
// AI SDK 7
import {
  createUIMessageStreamResponse,
  isStepCount,
  streamText,
  toUIMessageStream,
} from 'ai'

const result = streamText({
  model,
  instructions: 'You are the support agent for Acme.',
  messages: await convertToModelMessages(messages, { tools }),
  tools,
  stopWhen: isStepCount(5),
  onEnd: ({ usage }) => meter(usage), // every step now
})

return createUIMessageStreamResponse({
  stream: toUIMessageStream({
    stream: result.stream,
    originalMessages: messages,
  }),
})`

export const SAVED = `// app/api/chat/route.ts
const result = streamText({
  model,
  // only for histories your own server wrote
  allowSystemInMessages: true,
  messages: await convertToModelMessages(saved),
})`

export const CLIENT = `// app/chat/Tools.tsx
import { getToolName, isToolUIPart } from 'ai'

// isToolOrDynamicToolUIPart is gone in 7
const calls = message.parts.filter(isToolUIPart)
const names = calls.map((p) => getToolName(p))`

export const FROM5 = `// app/api/chat/route.ts
// AI SDK 5
const modelMessages = convertToModelMessages(messages)
if (isToolUIPart(part)) { /* static tools only */ }

// AI SDK 6 and 7
const modelMessages = await convertToModelMessages(messages)
if (isStaticToolUIPart(part)) { /* the same check as before */ }`

export const FROM5_CMD = `// terminal
npm install ai@^6 @ai-sdk/react@^3
npx @ai-sdk/codemod v6
# run the app, then
npm install ai@latest @ai-sdk/react@latest
npx @ai-sdk/codemod v7`
