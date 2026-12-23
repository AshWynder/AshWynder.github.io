'use client'

import { useId, useState } from 'react'
import type { Update } from '@/data/journal'
import { formatDate } from '@/lib/format'
import { Tag } from './tag'

/** Reviews are green; notes about a position or a mistake are brass. */
const tagTone = (tag: string) => (tag === 'Monthly review' ? 'gain' : 'loss')

/** One update. The lead sits open on the page; the others are cards that start closed. */
export function UpdateEntry({ update, lead = false }: { update: Update; lead?: boolean }) {
  const [open, setOpen] = useState(lead)
  const bodyId = useId()
  const tone = tagTone(update.tag)

  return (
    <article
      className={`flex flex-col items-start ${lead ? 'h-full' : 'grow rounded-lg border border-[color-mix(in_oklab,var(--sage)_70%,var(--rule))] bg-leaf p-5 sm:p-6'}`}
    >
      <p className="flex flex-wrap items-center gap-2 text-[0.8125rem] font-medium leading-normal">
        <time dateTime={update.date}>{formatDate(update.date)}</time>
        <Tag tone={tone}>{update.tag.toLowerCase()}</Tag>
      </p>
      <h3
        className={
          lead
            ? 'mt-3 max-w-[20ch] font-serif text-[clamp(1.75rem,2.6vw,2.125rem)] leading-[1.25]'
            : 'mt-2 font-serif text-[1.375rem] leading-[1.3] [text-wrap:wrap]'
        }
      >
        {update.title}
      </h3>
      <p className={lead ? 'mt-4 max-w-[54ch] text-lg leading-relaxed' : 'mt-3 max-w-[54ch] text-base text-quiet'}>
        {update.excerpt}
      </p>
      <p id={bodyId} hidden={!open} className="mt-4 max-w-[54ch] text-base text-quiet">
        {update.body}
      </p>
      <div className={lead ? 'mt-auto pt-4' : '-mb-2.5 mt-auto pt-1'}>
        <button
          type="button"
          aria-expanded={open}
          aria-controls={bodyId}
          onClick={() => setOpen((value) => !value)}
          className={`group flex min-h-11 text-[0.9375rem] font-semibold text-forest ${lead ? 'items-end' : 'items-center'}`}
        >
          <span className="border-b border-current pb-0.5 leading-tight group-hover:border-b-2 group-hover:pb-px">
            {open ? 'Show less' : 'Read more'}
          </span>
          <span className="sr-only">: {update.title}</span>
        </button>
      </div>
    </article>
  )
}
