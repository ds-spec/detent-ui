'use client'

import { BLOCK_VIEWS } from '@pro'
import { Window } from '@/site/blocks/Studio'

/* The real Agent chat block, playing the refund that waits for a yes, in a quiet frame like the essay's figures. */
export function Demo() {
  const View = BLOCK_VIEWS['agent-chat']
  return (
    <div className="rounded-[6px] bg-surface-2 p-3 sm:p-6">
      <div className="h-[clamp(480px,46vw,680px)]">
        <Window title="Harbor Support">{View ? <View /> : null}</Window>
      </div>
    </div>
  )
}
