'use client'

import { useEffect, useState } from 'react'
import { siGithub, siLinear, siPostgresql } from 'simple-icons'
import { AgentStatus } from '@/lab/components/agent-status/AgentStatus'
import { ToolCall, type ToolCallState } from '@/lab/components/tool-call/ToolCall'
import { AppMark } from '@/lab/components/tool-call/AppMark'
import { Button } from '@/ui/Button'

/* One agent run with three tool calls, drawn only with the free tool call and agent status: a search that lands, a query
   that is slower than usual, and an issue that fails and can be retried. Replay runs it again. It is a UI demo: nothing
   is called, the timings are scripted, and the states are the four the PART snippet folds the AI SDK's seven into. */

type Run = { gh: ToolCallState; db: ToolCallState; lin: ToolCallState | null; tries: number }

const START: Run = { gh: 'running', db: 'running', lin: null, tries: 0 }
const GH = <AppMark path={siGithub.path} bg="#24292f" color="#fff" size={18} />
const PG = <AppMark path={siPostgresql.path} bg="#336791" color="#fff" size={18} />
const LIN = <AppMark path={siLinear.path} bg="#5e6ad2" color="#fff" size={18} />

export function TryToolCalls() {
  const [run, setRun] = useState<Run>(START)
  const [key, setKey] = useState(0)

  // the scripted run: search lands, then the query, then the issue fails on the first try
  useEffect(() => {
    const t = [
      setTimeout(() => setRun((r) => ({ ...r, gh: 'done' })), 900),
      setTimeout(() => setRun((r) => ({ ...r, db: 'done', lin: 'running' })), 2600),
      setTimeout(() => setRun((r) => ({ ...r, lin: r.tries === 0 ? 'error' : 'done' })), 3600),
    ]
    return () => t.forEach(clearTimeout)
  }, [key])

  const retry = () => {
    setRun((r) => ({ ...r, lin: 'running', tries: r.tries + 1 }))
    setTimeout(() => setRun((r) => ({ ...r, lin: 'done' })), 1100)
  }
  const replay = () => {
    setRun(START)
    setKey((k) => k + 1)
  }

  const busy = run.gh === 'running' || run.db === 'running' || run.lin === 'running' || run.lin === null
  const failed = run.lin === 'error'
  const status = failed ? 'blocked' : busy ? 'working' : 'done'
  const label = failed ? 'Triage bot hit an error' : busy ? 'Triage bot is working' : 'Triage bot is done'

  return (
    <div className="w-[440px] max-w-full rounded-[12px] bg-surface p-4 text-left shadow-[0_0_0_0.5px_var(--line-strong),0_12px_32px_-16px_rgb(0_0_0/0.18)]">
      <AgentStatus status={status} label={label} />
      <div className="mt-3 flex min-h-[156px] flex-col gap-1.5">
        <ToolCall
          tool="GitHub"
          icon={GH}
          running="Searching issues"
          done="Searched issues"
          target="“export drops last column”"
          state={run.gh}
          ms={840}
          typical={1200}
          input={[['repo', 'acme/web'], ['query', 'export csv column']]}
          output={[['matches', '3 issues'], ['closest', '#2291']]}
        />
        <ToolCall
          tool="Postgres"
          icon={PG}
          running="Querying exports"
          done="Queried exports"
          target="last 7 days"
          state={run.db}
          ms={2480}
          typical={900}
          input={[['table', 'exports'], ['where', 'format = csv']]}
          output={[['rows', '1,204'], ['failed', '37']]}
        />
        {run.lin ? (
          <ToolCall
            tool="Linear"
            icon={LIN}
            running="Creating issue"
            done="Created issue"
            failed="Couldn’t create issue"
            target="CSV export bug"
            state={run.lin}
            ms={run.lin === 'done' ? 960 : undefined}
            input={[['team', 'Web'], ['title', 'CSV export drops last column']]}
            output={[['issue', 'WEB-418'], ['status', 'Todo']]}
            error="Linear returned 429: rate limited. Nothing was created."
            retryLabel="Try again"
            onRetry={retry}
          />
        ) : null}
      </div>
      <div className="mt-3 flex min-h-7 items-center justify-between gap-3">
        <p className="text-[12px] leading-4 text-ink-3">UI demo · nothing is called · open a line to see what went in and out</p>
        {!busy ? (
          <Button size="sm" variant="ghost" onClick={replay}>
            Replay
          </Button>
        ) : null}
      </div>
    </div>
  )
}
