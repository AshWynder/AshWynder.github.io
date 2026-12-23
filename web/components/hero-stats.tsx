import { averageHoldingMonths, monthlyReturns, marketsHeld, tradesLast12Months } from '@/data/performance'
import { isReturn } from '@/lib/format'
import { allMonths, recordStart, years } from '@/lib/performance'
import { DataNote } from './data-note'
import { StatCard } from './stat-card'
import { Blocks, PublishedMonths, Ticks } from './stat-drawings'

/** How the office works, in counted figures. */
export function HeroStats() {
  const tradesPerMonth = Math.round(tradesLast12Months / 12)
  // Without the portfolio there are three cards, so the first takes a whole row.
  const first = marketsHeld === null ? 'col-span-2 sm:col-span-1 lg:col-span-2' : 'col-span-2 sm:col-span-1'
  return (
    <div className="shell pb-14 [--card:var(--leaf)] lg:pb-20">
      <dl className="grid grid-cols-2 gap-3 border-t border-rule pt-14 sm:grid-cols-1 sm:gap-4 lg:grid-cols-2 lg:pt-20">
        <StatCard
          tone="forest"
          label="Months published"
          value={allMonths.length}
          suffix={` of ${allMonths.length}`}
          note={`Every month since ${recordStart}`}
          className={first}
        >
          <PublishedMonths
            years={years.map((year) => ({
              year,
              start: monthlyReturns[year].findIndex(isReturn),
              months: monthlyReturns[year].length,
            }))}
          />
        </StatCard>
        <StatCard
          tone="tint"
          label="Average holding time"
          value={averageHoldingMonths}
          decimals={Number.isInteger(averageHoldingMonths) ? 0 : 1}
          suffix=" months"
          note="One bar for each month"
          className="col-span-2 sm:col-span-1"
        >
          <Ticks total={Math.ceil(averageHoldingMonths)} filled={averageHoldingMonths} />
        </StatCard>
        <StatCard
          label="Trades a month"
          value={tradesPerMonth}
          note={`${tradesLast12Months} in the last 12 months`}
          className={marketsHeld === null ? 'col-span-2 sm:col-span-1' : ''}
        >
          <Blocks total={tradesPerMonth} filled={tradesPerMonth} />
        </StatCard>
        {marketsHeld !== null && (
          <StatCard label="Markets held" value={marketsHeld} note="Shares, funds and other assets">
            <Blocks total={marketsHeld} filled={marketsHeld} />
          </StatCard>
        )}
      </dl>
      <div className="mt-6">
        <DataNote
          groups={{
            monthly: ['months published'],
            stats: ['holding time', 'trades'],
            portfolio: ['markets held'],
          }}
        />
      </div>
    </div>
  )
}
