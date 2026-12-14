'use client'

import Link from 'next/link'
import { ArrowUpRight } from '@/lab/icons'
import { LivePlate } from '@/site/LivePlate'
import { wellOf } from '@/site/wells'
import type { Tone } from '@/site/home/lights'
import { buttonLook } from '@/ui/look'

/* One live piece per pattern, the same plate the home library uses: the piece working, its name, Free or Pro, and Open. */
export function Plate({ id, name, pro = false, tone = 'blue', h = 'h-[420px]' }: { id: string; name: string; pro?: boolean; tone?: Tone; h?: string }) {
  return (
    <LivePlate
      id={id}
      well={wellOf(tone)}
      className={`my-9 lg:-mx-28 ${h}`}
      caption={
        <div className="flex shrink-0 items-center gap-4 px-4 pb-3 pt-4">
          <p className="min-w-0 flex-1 truncate text-[15px] leading-6 tracking-[-0.01em] text-ink">
            {name}
            <span className="text-ink-3"> · {pro ? 'Pro' : 'Free, MIT'}</span>
          </p>
          <Link href={`/components/${id}`} {...buttonLook({ variant: 'secondary', size: 'sm', trail: true, extra: 'group/open shrink-0' })}>
            Open
            <ArrowUpRight size={12} className="transition-transform duration-150 group-hover/open:-translate-y-px group-hover/open:translate-x-px" />
          </Link>
        </div>
      }
    />
  )
}
