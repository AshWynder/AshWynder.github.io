'use client'

import { type CSSProperties, useRef, useState } from 'react'
import { formatDate, percent } from '@/lib/format'
import type { Trade } from '@/lib/record-check'
import { useSeen } from '@/lib/use-seen'
import { Tag } from './tag'

const filters: { label: string; matches: (trade: Trade) => boolean }[] = [
  { label: 'All', matches: () => true },
  { label: 'Gains', matches: (trade) => trade.result > 0 },
  { label: 'Losses', matches: (trade) => trade.result < 0 },
]


/** The trades table in a card, narrowed by outcome. */
export function TradeLedger({ trades }: { trades: Trade[] }) {
  const card = useRef<HTMLDivElement>(null)
  const seen = useSeen(card)
  const [selected, setSelected] = useState(filters[0])

  const shown = trades.filter(selected.matches)
  // One scale for every row, so filtering never redraws a bar.
  const largest = Math.max(...trades.map((trade) => Math.abs(trade.result)), 0.01)
  const winRate = Math.round((trades.filter((trade) => trade.result > 0).length / trades.length) * 100)

  return (
    <div ref={card} data-stat="ready" data-seen={seen || undefined} className="rounded-lg border border-[color-mix(in_oklab,var(--sage)_70%,var(--rule))] bg-leaf p-5 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3 border-b border-rule pb-4">
        <div role="group" aria-label="Filter trades" className="flex flex-wrap gap-1.5">
          {filters.map((filter) => (
            <button
              key={filter.label}
              type="button"
              aria-pressed={filter === selected}
              onClick={() => setSelected(filter)}
              className="min-h-9 rounded-[4px] bg-[color-mix(in_oklab,var(--rule)_45%,var(--leaf))] px-3 text-sm font-semibold text-ink transition-colors duration-150 hover:bg-rule aria-pressed:bg-forest aria-pressed:text-on-forest"
            >
              {filter.label} ({trades.filter(filter.matches).length})
            </button>
          ))}
        </div>
        <p className="text-sm font-medium">
          Win rate: {winRate}% of the {trades.length} trades listed
        </p>
      </div>
      <p role="status" className="sr-only">
        {selected !== filters[0] && `Showing ${shown.length} of ${trades.length} trades`}
      </p>

      <table className="w-full text-[0.9375rem]">
        <caption className="sr-only">Recent trades</caption>
        <thead>
          <tr className="border-b border-rule text-left text-sm">
            <th scope="col" className="py-3 pr-4 font-semibold">Instrument</th>
            <th scope="col" className="hidden py-3 pr-4 font-semibold md:table-cell">Direction</th>
            <th scope="col" className="hidden py-3 pr-4 font-semibold md:table-cell">Closed</th>
            <th scope="col" className="hidden py-3 pr-4 font-semibold md:table-cell">Outcome</th>
            <th scope="col" className="py-3 text-right font-semibold">Result</th>
          </tr>
        </thead>
        <tbody>
          {shown.map((trade, index) => (
            <tr key={trades.indexOf(trade)} className="border-b border-rule last:border-b-0">
              <th scope="row" className="py-3.5 pr-4 text-left font-normal">
                <span className="block text-base font-semibold">{trade.instrument}</span>
                <span className="block text-sm text-quiet">{trade.market}</span>
                {/* The hidden columns fold in here on small screens. */}
                <span className="mt-2 flex flex-wrap items-center gap-1.5 md:hidden">
                  <Direction direction={trade.direction} />
                  <Outcome result={trade.result} />
                </span>
                <span className="mt-1.5 block text-sm text-quiet md:hidden">
                  Closed <Closed date={trade.closed} />
                </span>
              </th>
              <td className="hidden py-3.5 pr-4 md:table-cell">
                <Direction direction={trade.direction} />
              </td>
              <td className="hidden whitespace-nowrap py-3.5 pr-4 text-quiet md:table-cell">
                <Closed date={trade.closed} />
              </td>
              <td className="hidden whitespace-nowrap py-3.5 pr-4 md:table-cell">
                <Outcome result={trade.result} />
              </td>
              <td className="py-3.5">
                <Result value={trade.result} largest={largest} order={index * 4} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

function Closed({ date }: { date: string }) {
  return (
    <time dateTime={date} className="tabular-nums">
      {formatDate(date)}
    </time>
  )
}

function Outcome({ result }: { result: number }) {
  if (result === 0) return <Tag tone="neutral">Break-even</Tag>
  return result > 0 ? <Tag tone="gain">Profit</Tag> : <Tag tone="loss">Loss</Tag>
}

function Direction({ direction }: { direction: Trade['direction'] }) {
  return (
    <Tag tone={direction === 'Long' ? 'gain' : 'loss'} square>
      <svg viewBox="0 0 12 12" className="size-2.5" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
        <path d={direction === 'Long' ? 'M2 10 10 2M4 2h6v6' : 'M2 2l8 8M10 4v6H4'} />
      </svg>
      {direction}
    </Tag>
  )
}

/** Gains fill the track from the left and losses from the right, so colour is never the only cue. */
function Result({ value, largest, order }: { value: number; largest: number; order: number }) {
  const color = value === 0 ? 'var(--ink)' : value < 0 ? 'var(--series-2)' : 'var(--series-1)'
  return (
    <span className="flex flex-col-reverse items-end gap-2 sm:flex-row sm:items-center sm:justify-end sm:gap-3">
      <span aria-hidden="true" className="flex h-2 w-16 overflow-hidden rounded-full bg-[color-mix(in_oklab,var(--rule)_75%,var(--leaf))]">
        <span
          className={`stat-mark stat-grow-x rounded-full ${value < 0 ? 'ml-auto origin-right' : 'origin-left'}`}
          style={{ '--order': order, width: `${(Math.abs(value) / largest) * 100}%`, background: color } as CSSProperties}
        />
      </span>
      <span className="min-w-14 text-right text-base font-semibold tabular-nums" style={{ color }}>
        {percent(value)}
      </span>
    </span>
  )
}
