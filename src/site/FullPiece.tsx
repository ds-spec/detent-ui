'use client'

import type { ComponentType } from 'react'
import { BLOCK_VIEWS } from '@pro'
import { DEMOS } from '@/catalog/demos'
import { statesOf } from '@/catalog/states'
import { Fit } from './Fit'
import { usePinnedState } from './pinned'

export function FullPiece({ kind, id }: { kind: 'components' | 'blocks'; id: string }) {
  if (kind === 'blocks') return <FullBlock id={id} />
  const Demo = DEMOS[id]
  return (
    <div className="relative h-dvh bg-bg text-ink">
      <Fit pad={48} max={1.6} min={0.5}>
        {Demo && <Demo />}
      </Fit>
    </div>
  )
}

function FullBlock({ id }: { id: string }) {
  const View = BLOCK_VIEWS[id] as ComponentType<{ state?: string; at?: number }> | undefined
  const { state, at } = usePinnedState(statesOf(id).map((s) => s.id))
  return <div className="h-dvh bg-bg text-ink">{View && (state ? <View key={state} state={state} at={at} /> : <View />)}</div>
}
