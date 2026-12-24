'use client'

import { type CSSProperties, useRef } from 'react'
import { percent } from '@/lib/format'
import { useSeen } from '@/lib/use-seen'
import { lossText, tableHead, TableFrame } from './table-frame'
import { Tag } from './tag'

type WorstFallsProps = {
  /** Deepest first. */
  falls: { depth: number; high: string; low: string; recovered: string; monthsToRecover: number | null }[]
}

/** The deepest falls on record and how long each took to win back. Bars are drawn against the deepest. */
export function WorstFalls({ falls }: WorstFallsProps) {
  const root = useRef<HTMLDivElement>(null)
  const seen = useSeen(root)
  const deepest = falls[0].depth

  return (
    <div
      ref={root}
      data-stat="ready"
      data-seen={seen || undefined}
      className="bg-paper rounded-lg border border-rule p-5 max-sm:-mx-3 max-sm:px-3 sm:p-6"
    >
      <div className="flex items-start justify-between gap-4">
        <div>
          <h2 className="font-serif text-2xl leading-snug">The worst falls</h2>
          <p className="mt-1 text-[0.9375rem] text-quiet">From a high to the low that followed</p>
        </div>
        <Tag
          tone="loss"
          square
          className="mt-1.5 shrink-0 whitespace-nowrap border border-[color-mix(in_oklab,var(--loss)_35%,transparent)] font-mono"
        >
          Max {percent(deepest)}
        </Tag>
      </div>

      <TableFrame
        className="mt-6"
        note="Measured between month ends. Falls within a month can be deeper. Green tags count the months from low to recovery."
      >
        <table className="w-full whitespace-nowrap text-[0.8125rem] tabular-nums max-[359px]:text-xs sm:text-sm">
          <caption className="sr-only">The deepest falls between month ends, deepest first</caption>
          <thead>
            <tr className={`${tableHead} text-left`}>
              <th scope="col" className="py-2.5 pl-2.5 pr-2 font-semibold sm:pl-4 sm:pr-4 xl:w-[32%]">Fall</th>
              <th scope="col" className="py-2.5 pr-2 font-semibold">High</th>
              <th scope="col" className="py-2.5 pr-2 font-semibold">Low</th>
              <th scope="col" className="py-2.5 pr-2.5 text-right font-semibold sm:pr-4">Recovered</th>
            </tr>
          </thead>
          <tbody className="sm:font-mono">
            {falls.map((fall, index) => (
              <tr key={fall.low} className="border-b border-rule">
                <th scope="row" className="py-3 pl-2.5 pr-2 text-left font-semibold sm:pl-4 sm:pr-4" style={lossText}>
                  {percent(fall.depth)}
                  <span
                    aria-hidden="true"
                    className="mt-1.5 block h-1.5 w-full max-w-24 overflow-hidden rounded-full bg-[color-mix(in_oklab,var(--sage)_30%,transparent)]"
                  >
                    <span
                      className="stat-mark stat-wipe block h-full rounded-full bg-loss"
                      style={{ width: `${(fall.depth / deepest) * 100}%`, '--order': index * 6 } as CSSProperties}
                    />
                  </span>
                </th>
                <td className="py-3 pr-2">{fall.high}</td>
                <td className="py-3 pr-2 text-quiet">{fall.low}</td>
                <td className="py-3 pr-2.5 text-right sm:pr-4">
                  <span className="inline-flex flex-col items-end gap-1 sm:flex-row sm:items-center sm:gap-2">
                    {fall.recovered}
                    {fall.monthsToRecover !== null && (
                      <Tag tone="gain" square>
                        <span aria-hidden="true">{fall.monthsToRecover}m</span>
                        <span className="sr-only">
                          , {fall.monthsToRecover} {fall.monthsToRecover === 1 ? 'month' : 'months'} after the low
                        </span>
                      </Tag>
                    )}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </TableFrame>
    </div>
  )
}
