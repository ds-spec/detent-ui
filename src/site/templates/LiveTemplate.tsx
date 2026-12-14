'use client'

import { TemplateView } from '@pro'
import { statesOf } from '@/catalog/states'
import { usePinnedState } from '../pinned'

export function LiveTemplate({ id }: { id: string }) {
  const { state } = usePinnedState(statesOf(`template-${id}`).map((s) => s.id))
  return <TemplateView id={id} state={state ?? undefined} />
}
