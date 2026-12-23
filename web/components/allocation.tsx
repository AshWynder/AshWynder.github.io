'use client'

import { useRef, useState } from 'react'
import { useSeen } from '@/lib/use-seen'
import { Tag } from './tag'

type AllocationProps = {
  items: { name: string; share: number; note?: string; color: string }[]
  /** Keeps the heading order right wherever the chart is placed. */
  level?: 'h2' | 'h3'
  /** Sets the chart in a card with a prompt to hover. */
  framed?: boolean
}

const share = (value: number) => `${value.toFixed(1)}%`

/** Share by asset class. Pointing at a class picks it out in both the bar and the list. */
export function Allocation({ items, level: Heading = 'h2', framed = false }: AllocationProps) {
  const root = useRef<HTMLDivElement>(null)
  const seen = useSeen(root)
  const [active, setActive] = useState<string | null>(null)
  const current = items.find((item) => item.name === active)
  const dimmed = (name: string) => (active !== null && active !== name ? 'opacity-35' : '')

  return (
    <div
      ref={root}
      data-stat="ready"
      data-seen={seen || undefined}
      className={framed ? 'rounded-lg border border-rule bg-leaf p-5 sm:p-8' : ''}
      onPointerLeave={() => setActive(null)}
    >
      <div className="flex items-start justify-between gap-4">
        <div>
          <Heading className="font-serif text-2xl leading-snug">Where the money is</Heading>
          <p className="mt-1 text-[0.9375rem] text-quiet">Share of the portfolio by asset class</p>
        </div>
        {framed && (
          // A hint for mouse users only: the list already states every value.
          <span aria-hidden="true" className="mt-1.5 hidden shrink-0 sm:[@media(hover:hover)]:block">
            <Tag tone="gain">{current ? `${current.name} ${share(current.share)}` : 'Hover a class'}</Tag>
          </span>
        )}
      </div>

      {/* The table below carries the same values for assistive technology. */}
      <div aria-hidden="true" className={`stat-mark stat-wipe flex h-7 gap-0.5 ${framed ? 'mt-6' : 'mt-8'}`}>
        {items.map((item) => (
          <div
            key={item.name}
            onPointerEnter={() => setActive(item.name)}
            className={`rounded-[3px] transition-opacity duration-150 ${dimmed(item.name)}`}
            style={{ flexGrow: item.share, flexBasis: 0, background: item.color }}
          />
        ))}
      </div>

      <table className="mt-6 w-full text-[0.9375rem]">
        <caption className="sr-only">Portfolio allocation by asset class</caption>
        <thead className="sr-only">
          <tr>
            <th scope="col">Asset class</th>
            <th scope="col">Share</th>
          </tr>
        </thead>
        <tbody>
          {items.map((item, index) => (
            <tr
              key={item.name}
              onPointerEnter={() => setActive(item.name)}
              className={`border-b border-rule ${framed ? 'last:border-b-0' : ''}`}
            >
              <th scope="row" className={`text-left font-normal transition-opacity duration-150 ${framed ? 'py-3.5' : 'py-3'} ${dimmed(item.name)}`}>
                <span className={`flex gap-3 ${framed ? 'items-center' : 'items-baseline'}`}>
                  <span
                    aria-hidden="true"
                    className={`size-2.5 shrink-0 ${framed ? 'rounded-[3px]' : 'rounded-[2px]'}`}
                    style={{ background: item.color }}
                  />
                  <span>
                    <span className="font-semibold">{item.name}</span>
                    {item.note && <span className="block text-sm text-quiet">{item.note}</span>}
                  </span>
                </span>
              </th>
              <td
                className={`text-right tabular-nums transition-opacity duration-150 ${framed ? 'align-middle text-lg font-semibold' : 'py-3 align-baseline font-medium'} ${dimmed(item.name)}`}
                // The first two classes wear their colour.
                style={framed && index < 2 ? { color: `color-mix(in oklab, ${item.color} 70%, var(--ink))` } : undefined}
              >
                {share(item.share)}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
