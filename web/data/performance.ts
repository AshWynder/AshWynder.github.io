/**
 * The figures the site shows, all from data/record.json. The portfolio and the
 * trades are null until they are filled in there, and the sections that need them
 * stay hidden. See docs/updating-data.md.
 */
import { checked } from '@/lib/record'
import { ASSET_CLASSES, type GroupName, type Share } from '@/lib/record-check'

const { monthly, stats, portfolio } = checked

/** The date each group was taken from eToro. */
export const asOf: Record<GroupName, string | null> = {
  monthly: monthly.asOf,
  stats: stats.asOf,
  portfolio: portfolio?.asOf ?? null,
  trades: checked.trades?.asOf ?? null,
}

export const monthlyReturns = monthly.years
export const {
  riskScore,
  profitableWeeks,
  tradesLast12Months,
  profitableTrades,
  averageProfit,
  averageLoss,
  averageHoldingMonths,
  largestDropPastYear,
} = stats
export const marketsHeld = portfolio?.marketsHeld ?? null
export const trades = checked.trades && [...checked.trades.latest].sort((a, b) => b.closed.localeCompare(a.closed))

const colors: Record<Share['name'], string> = {
  ETFs: 'var(--series-1)',
  'Short volatility': 'var(--series-5)',
  Commodities: 'var(--series-2)',
  Stocks: 'var(--series-3)',
  Crypto: 'var(--series-6)',
  Indices: 'var(--series-4)',
  Cash: 'var(--series-rest)',
}

/** Always in the same order, so a class keeps its place and colour from month to month. */
export const allocation =
  portfolio &&
  portfolio.shares
    .filter((item) => item.share > 0)
    .sort((a, b) => ASSET_CLASSES.indexOf(a.name) - ASSET_CLASSES.indexOf(b.name))
    .map((item) => ({ ...item, color: colors[item.name] }))
