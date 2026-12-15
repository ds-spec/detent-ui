'use client'

import { useEffect, useState } from 'react'
import { siStripe } from 'simple-icons'
import { AgentStatus } from '@/lab/components/agent-status/AgentStatus'
import { ToolCall } from '@/lab/components/tool-call/ToolCall'
import { AppMark } from '@/lab/components/tool-call/AppMark'
import { Button } from '@/ui/Button'

/* A working approval built only from free pieces (agent status, tool call) and two plain buttons, the same parts the
   FREE snippet in code.ts uses. The states follow the AI SDK tool part: approval-requested, then output-available or
   output-denied. It is a UI demo: nothing is sent anywhere and no refund is made; the "refund" plays for a moment and lands.
   Real approval is enforced on the server (see the build section of the guide), never by a button alone. */

type Step = 'asking' | 'running' | 'done' | 'denied'

const STRIPE = <AppMark path={siStripe.path} bg="#635bff" color="#fff" size={18} />

export function TryApproval() {
  const [step, setStep] = useState<Step>('asking')

  useEffect(() => {
    if (step !== 'running') return
    const id = setTimeout(() => setStep('done'), 1400)
    return () => clearTimeout(id)
  }, [step])

  const status = step === 'asking' ? 'waiting' : step === 'running' ? 'working' : step === 'done' ? 'done' : 'idle'
  const label = step === 'asking' ? 'Support bot needs you' : step === 'running' ? 'Support bot is refunding' : step === 'done' ? 'Support bot is done' : 'Support bot was told no'

  return (
    <div className="w-[400px] max-w-full rounded-[12px] bg-surface p-4 text-left shadow-[0_0_0_0.5px_var(--line-strong),0_12px_32px_-16px_rgb(0_0_0/0.18)]">
      <AgentStatus status={status} label={label} />
      <div className="mt-3 min-h-[92px]">
        {step === 'asking' ? (
          <div>
            <p className="text-[15px] font-medium leading-[22px] tracking-[-0.01em] text-ink">Refund $86.40 to Dana Ruiz</p>
            <p className="mt-1 text-[13px] leading-[20px] text-ink-2">Order #4821 arrived damaged; photo attached. Under the $150 limit for damaged items.</p>
            <div className="mt-3 flex justify-end gap-2">
              <Button size="sm" onClick={() => setStep('denied')}>
                Deny
              </Button>
              <Button size="sm" variant="primary" onClick={() => setStep('running')}>
                Approve refund
              </Button>
            </div>
          </div>
        ) : step === 'denied' ? (
          <p className="text-[13px] leading-[20px] text-ink-2">Not refunded. The agent was told no and will reply to Dana without a refund.</p>
        ) : (
          <ToolCall
            tool="Stripe"
            icon={STRIPE}
            running="Refunding"
            done="Refunded"
            target="$86.40 to Dana"
            state={step === 'done' ? 'done' : 'running'}
            ms={1384}
            typical={1600}
            input={[['order', '#4821'], ['amount', '$86.40']]}
            output={[['refund', 're_3QhT9x…a71'], ['status', 'succeeded']]}
          />
        )}
      </div>
      <div className="mt-3 flex min-h-7 items-center justify-between gap-3">
        <p className="text-[12px] leading-4 text-ink-3">UI demo · no refund is made</p>
        {step === 'done' || step === 'denied' ? (
          <Button size="sm" variant="ghost" onClick={() => setStep('asking')}>
            Try again
          </Button>
        ) : null}
      </div>
    </div>
  )
}
