import { monthlyReturns, profitableWeeks, riskScore } from '@/data/performance'
import { compound, isReturn, MONTHS } from './format'

export const years = Object.keys(monthlyReturns).map(Number).sort((a, b) => a - b)
export const latestYear = years[years.length - 1]
export const allMonths = years.flatMap((year) => monthlyReturns[year]).filter(isReturn)

/** The first month on record, e.g. "June 2020". */
export const recordStart = `${MONTHS[monthlyReturns[years[0]].findIndex(isReturn)]} ${years[0]}`

const lastTwoYears = allMonths.slice(-24)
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
    /** Running total in percent, starting from zero. */
    path: [0, ...lastTwoYears.map((_, index) => compound(lastTwoYears.slice(0, index + 1)))],
  },
  risk: { label: 'Risk score', value: riskScore, max: 10, note: '7-day average, where 10 is riskiest' },
  weeks: {
    label: 'Profitable weeks',
    value: Math.round(profitableWeeks),
    note: `The other ${100 - Math.round(profitableWeeks)}% were not`,
  },
}
