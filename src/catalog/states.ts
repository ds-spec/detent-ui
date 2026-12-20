export type PinTone = 'live' | 'warn' | 'done' | 'rest' | 'danger'
export type PinState = { id: string; label: string; line: string; group?: string; tone?: PinTone }

export const STATES: Record<string, PinState[]> = {
  'agent-chat': [
    { id: 'empty', label: 'Empty', line: 'A new chat with its starters', tone: 'rest' },
    { id: 'running', label: 'Running', line: 'The agent is looking up the order', tone: 'live' },
    { id: 'approval', label: 'Needs approval', line: 'A refund waits for your yes', tone: 'warn' },
    { id: 'done', label: 'Done', line: 'The refund went through and the answer is in', tone: 'done' },
    { id: 'error', label: 'Error', line: 'The chat route couldn’t be reached', tone: 'danger' },
  ],
  'task-to-merge': [
    { id: 'running', label: 'Running', line: 'The agent is changing three files', tone: 'live' },
    { id: 'review', label: 'Needs approval', line: 'The staging deploy waits for your yes', tone: 'warn' },
    { id: 'ready', label: 'Ready to merge', line: 'The PR is open and every check passed', tone: 'done' },
    { id: 'merged', label: 'Merged', line: 'The PR is merged into main', tone: 'done' },
    { id: 'stopped', label: 'Stopped', line: 'You said no to the deploy', tone: 'rest' },
  ],
  evals: [
    { id: 'running', label: 'Running', line: 'Half the cases have run', tone: 'live' },
    { id: 'review', label: 'Regressions found', line: 'Two cases got worse and need a look', tone: 'warn' },
    { id: 'blocked', label: 'Blocked', line: 'A real regression stops the release', tone: 'danger' },
    { id: 'ready', label: 'Ready to ship', line: 'Every regression is reviewed', tone: 'done' },
    { id: 'shipped', label: 'Shipped', line: 'The new version is live', tone: 'done' },
  ],
  'voice-session': [
    { id: 'idle', label: 'Idle', line: 'Ready, before the call starts', group: 'Call', tone: 'rest' },
    { id: 'listening', label: 'Listening', line: 'Maya is talking and her words are still settling', group: 'Call', tone: 'live' },
    { id: 'thinking', label: 'Thinking', line: 'Her turn ended and Harbor is working', group: 'Call', tone: 'live' },
    { id: 'speaking', label: 'Speaking', line: 'Harbor answers word by word', group: 'Call', tone: 'live' },
    { id: 'interrupted', label: 'Interrupted', line: 'Maya cut in and the unsaid words stay as ghosts', group: 'Moments', tone: 'warn' },
    { id: 'misheard', label: 'Misheard', line: 'Road noise drowned Maya out, so Harbor gently asks again', group: 'Moments', tone: 'rest' },
    { id: 'confirm', label: 'Confirm', line: 'Harbor checks a card number it wasn’t sure of', group: 'Moments', tone: 'warn' },
    { id: 'silence', label: 'Silence', line: 'No reply, so the field drains and Harbor asks again', group: 'Moments', tone: 'warn' },
    { id: 'handoff', label: 'Handoff', line: 'Maya waits for Omar, who gets the whole call', group: 'Moments', tone: 'live' },
    { id: 'hold', label: 'On hold', line: 'Omar is picking up, and a steady beat says the line is still open', group: 'Moments', tone: 'live' },
    { id: 'ended', label: 'Ended', line: 'Nobody answered the re-prompt, so Harbor ended the call', group: 'Ends', tone: 'rest' },
    { id: 'error', label: 'Connection lost', line: 'The line dropped while Stripe was still checking', group: 'Errors', tone: 'danger' },
    { id: 'error-mic', label: 'Mic blocked', line: 'The browser denied the microphone', group: 'Errors', tone: 'danger' },
    { id: 'error-model', label: 'Model failed', line: 'The model didn’t answer in time', group: 'Errors', tone: 'danger' },
  ],
  'template-ivo': [
    { id: 'loading', label: 'Loading', line: 'Each page in its own shape, before the data lands', tone: 'rest' },
    { id: 'empty', label: 'Empty', line: 'A new workspace with nothing in it yet', tone: 'rest' },
    { id: 'error', label: 'Error', line: 'The data couldn’t be reached', tone: 'danger' },
    { id: 'limit', label: 'At the limit', line: 'Ivo paused at the monthly limit, with its work waiting', tone: 'warn' },
  ],
  'template-detent': [
    { id: 'empty', label: 'New session', line: 'A fresh session with nothing asked yet', tone: 'rest' },
    { id: 'plan', label: 'Plan', line: 'The agent’s plan waits for your yes', tone: 'warn' },
    { id: 'running', label: 'Running', line: 'The agent is editing the lookup', tone: 'live' },
    { id: 'approval', label: 'Needs approval', line: 'A test run waits for your yes', tone: 'warn' },
    { id: 'done', label: 'Done', line: 'Tests pass, the PR is open, and it asks how to ship', tone: 'done' },
    { id: 'stopped', label: 'Stopped', line: 'The agent couldn’t be reached mid-run', tone: 'danger' },
  ],
}

export const statesOf = (id: string): PinState[] => STATES[id] ?? []
