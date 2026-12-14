'use client'

import { useEffect, useState } from 'react'
import { siIntercom, siShopify, siStripe } from 'simple-icons'
import { ToolCall } from '../components/tool-call/ToolCall'
import type { ToolCallState } from '../components/tool-call/ToolCall'
import { AppMark } from '../components/tool-call/AppMark'
import { useBench } from '@/lab/demos/bench'

export function ToolCallDemo() {
  const b = useBench()
  const [touched, setTouched] = useState(false)
  const [lookup, setLookup] = useState<ToolCallState>('running')
  const [reply, setReply] = useState<ToolCallState>('error')

  useEffect(() => {
    if (touched && lookup === 'done') return
    const id = setTimeout(() => setLookup((s) => (s === 'running' ? 'done' : 'running')), lookup === 'running' ? 1500 : 2600)
    return () => clearTimeout(id)
  }, [lookup, touched])

  useEffect(() => {
    if (reply !== 'running') return
    const id = setTimeout(() => setReply('done'), 1200)
    return () => clearTimeout(id)
  }, [reply])

  return (
    <div className="flex h-[400px] w-[420px] max-w-full items-start justify-center p-4 pt-10" onPointerDown={() => setTouched(true)} onKeyDown={() => setTouched(true)}>
      <div className="flex w-[380px] max-w-full flex-col items-start gap-2">
        <ToolCall
          tool="Stripe"
          icon={<AppMark path={siStripe.path} bg="#635bff" color="#fff" size={18} />}
          running="Refunding"
          done="Refunded"
          target="$38.00 to Maya Chen"
          state="done"
          ms={428}
          typical={520}
          input={[['charge', 'ch_3QhT2c…8f2'], ['amount', '$38.00'], ['reason', 'late delivery']]}
          output={[['refund', 're_3QhT9x…a71'], ['status', 'succeeded'], ['lands in', '5–10 business days']]}
          onOpenChange={b.on('onOpenChange')}
        />
        <ToolCall
          tool="Shopify"
          icon={<AppMark path={siShopify.path} bg="#5e8e3e" color="#fff" size={18} />}
          running="Looking up order"
          done="Looked up order"
          target="#4821"
          state={lookup}
          ms={312}
          typical={1100}
          input={[['order', '4821']]}
          output={[['status', 'Fulfilled'], ['carrier', 'DHL Express'], ['tracking', 'JD0142 8831 GB']]}
        />
        <ToolCall
          tool="Intercom"
          icon={<AppMark path={siIntercom.path} bg="#1f6bff" color="#fff" size={18} />}
          running="Sending reply"
          done="Sent reply"
          failed="Couldn’t send reply"
          target="to Maya Chen"
          state={reply}
          ms={236}
          typical={900}
          error="The conversation is closed. Reopen it, then retry."
          onRetry={b.on('onRetry', () => setReply('running'))}
          input={[['conversation', 'conv_8812'], ['as', 'Lumen']]}
          output={[['message', 'msg_55120'], ['delivered', 'yes']]}
        />
      </div>
    </div>
  )
}
