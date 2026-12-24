import type { CSSProperties } from 'react'
import { averageLoss, averageProfit, profitableTrades, tradesLast12Months } from '@/data/performance'
import { percent } from '@/lib/format'
import { tradeSummary } from '@/lib/trade-summary'
import { Reveal } from './reveal'

const order = (index: number) => ({ '--order': index }) as CSSProperties

/** The win rate is always shown with the average profit and loss, because alone it flatters. */
export function TradeStats() {
  const largest = Math.max(averageProfit, -averageLoss) || 1
  const counts = [
    { label: 'Trades', value: String(tradesLast12Months) },
    { label: 'Closed at a profit', value: `${profitableTrades.toFixed(1)}%` },
  ]
  const averages = [
    { label: 'Average profit', value: averageProfit, color: 'bg-gain' },
    { label: 'Average loss', value: averageLoss, color: 'bg-loss' },
  ]
  return (
    <div>
      <h2 className="font-serif text-2xl leading-snug">How the trades turned out</h2>
      <p className="mt-1 text-[0.9375rem] text-quiet">The last 12 months</p>
      <Reveal className="mt-6 rounded-[2px] border border-rule bg-paper px-5 py-5 sm:px-6">
        <dl className="grid grid-cols-2 gap-x-6 gap-y-5">
          {counts.map(({ label, value }, index) => (
            <div key={label} className="stat-mark stat-fade" style={order(index * 8)}>
              <dt className="text-[0.9375rem] text-quiet">{label}</dt>
              <dd className="mt-1 text-3xl font-semibold leading-none tracking-[-0.02em]">{value}</dd>
            </div>
          ))}
          {averages.map(({ label, value, color }, index) => (
            <div key={label} className="stat-mark stat-fade col-span-2" style={order(16 + index * 14)}>
              <dt className="float-left text-[0.9375rem] text-quiet">{label}</dt>
              <dd>
                <span className="block text-right font-semibold tabular-nums">{percent(value)}</span>
                <span aria-hidden="true" className="mt-1.5 block h-3">
                  <span
                    className={`stat-mark stat-wipe block h-full rounded-r-[3px] ${color}`}
                    style={{ ...order(20 + index * 14), width: `${(Math.abs(value) / largest) * 100}%` }}
                  />
                </span>
              </dd>
            </div>
          ))}
        </dl>
      </Reveal>
      <p className="mt-4 text-sm text-quiet">{tradeSummary(profitableTrades, averageProfit, averageLoss)}</p>
    </div>
  )
}
