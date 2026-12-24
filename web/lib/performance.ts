import { monthlyReturns, profitableWeeks, riskScore } from '@/data/performance'
import { deepestFalls } from './falls'
import { compound, isReturn, MONTHS } from './format'

export const years = Object.keys(monthlyReturns).map(Number).sort((a, b) => a - b)
export const latestYear = years[years.length - 1]
export const allMonths = years.flatMap((year) => monthlyReturns[year]).filter(isReturn)

export const firstMonth = monthlyReturns[years[0]].findIndex(isReturn)

/** The first month on record, e.g. "June 2020". */
export const recordStart = `${MONTHS[firstMonth]} ${years[0]}`

/** Running total in percent, starting from zero. */
export const runningTotal = (returns: number[]) => [0, ...returns.map((_, index) => compound(returns.slice(0, index + 1)))]

const lastTwoYears = allMonths.slice(-24)
const lastFiveYears = allMonths.slice(-60)
const latest = monthlyReturns[latestYear]
const latestMonths = latest.filter(isReturn)

/** The four headline numbers. The two returns are worked out from the monthly record. */
export const headline = {
  thisYear: {
    label: latest.length === 12 ? `Return in ${latestYear}` : 'Return this year',
    value: compound(latestMonths),
    note: `${MONTHS[latest.findIndex(isReturn)]} to ${MONTHS[latest.length - 1]} ${latestYear}`,
    months: latestMonths,
  },
  twoYears: {
    label: 'Return over two years',
    value: compound(lastTwoYears),
    note: 'Last 24 months, compounded',
    path: runningTotal(lastTwoYears),
  },
  risk: { label: 'Risk score', value: riskScore, max: 10, note: '7-day average, where 10 is riskiest' },
  weeks: {
    label: 'Profitable weeks',
    value: Math.round(profitableWeeks),
    note: `The other ${100 - Math.round(profitableWeeks)}% were not`,
  },
}

const total = compound(allMonths)
const averagePerYear = ((1 + total / 100) ** (12 / allMonths.length) - 1) * 100

/** The longer returns, worked out from the same monthly record. */
export const longTerm = {
  fiveYears: {
    label: 'Return over five years',
    value: compound(lastFiveYears),
    note: 'Last 60 months, compounded',
    path: runningTotal(lastFiveYears),
  },
  sinceStart: {
    label: `Return since ${recordStart}`,
    value: total,
    note: `${allMonths.length} months, compounded. About ${averagePerYear.toFixed(1)}% a year on average`,
    path: runningTotal(allMonths),
  },
}

/** Names a position in the running total, e.g. "Mar 2021". Position 0 is before the first month. */
function monthEnd(position: number): string {
  if (position === 0) return 'The start'
  const month = firstMonth + position - 1
  return `${MONTHS[month % 12].slice(0, 3)} ${years[0] + Math.floor(month / 12)}`
}

export const worstFalls = deepestFalls(allMonths, 3).map((fall) => ({
  depth: fall.depth,
  high: monthEnd(fall.high),
  low: monthEnd(fall.low),
  recovered: fall.recovered === null ? 'Not yet' : monthEnd(fall.recovered),
  /** Months from the low back to the old high. */
  monthsToRecover: fall.recovered === null ? null : fall.recovered - fall.low,
}))
