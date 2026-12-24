import benchmark from '@/data/benchmark.json'
import { deepestFalls } from './falls'
import { compound, MONTHS } from './format'
import { allMonths, firstMonth, recordStart, runningTotal, years } from './performance'

const FIVE_YEARS = 60

function fail(message: string): never {
  throw new Error(`data/benchmark.json: ${message}`)
}

const [, startYear, startMonth] = /^(\d{4})-(0[1-9]|1[0-2])$/.exec(benchmark.start) ?? fail('start should be a month such as 2020-06.')
const { returns } = benchmark
for (const value of returns) {
  // A broad fund has never moved this far in a month, so it is more likely a typing mistake.
  if (typeof value !== 'number' || Math.abs(value) > 35) fail(`${JSON.stringify(value)} is not a likely monthly return.`)
}

/** Months counted from year 0, so both records line up on the calendar. */
const accountStart = years[0] * 12 + firstMonth
const fundStart = Number(startYear) * 12 + Number(startMonth) - 1
const end = fundStart + returns.length
if (fundStart > accountStart) fail('starts after the account did.')
if (end > accountStart + allMonths.length) fail('has months the account has no return for yet.')
if (end - accountStart < FIVE_YEARS) fail(`covers only ${end - accountStart} of the account's months. It needs at least ${FIVE_YEARS}.`)

const name = (month: number, length?: number) => `${MONTHS[month % 12].slice(0, length)} ${Math.floor(month / 12)}`

function summary(values: number[]) {
  const total = compound(values)
  return {
    total,
    perYear: ((1 + total / 100) ** (12 / values.length) - 1) * 100,
    worstFall: deepestFalls(values, 1)[0]?.depth ?? 0,
    path: runningTotal(values),
  }
}

/** Both records from the same month to the last one SPY has reported. */
function period(label: string, start: number) {
  return {
    label,
    from: name(start),
    /** One for each point on the paths, which start at the end of the month before. */
    points: Array.from({ length: end - start + 1 }, (_, index) => name(start - 1 + index, 3)),
    account: summary(allMonths.slice(start - accountStart, end - accountStart)),
    fund: summary(returns.slice(start - fundStart)),
  }
}

/** Counted back from the end, so only the first entry can be shorter than 12 months. */
function eachYear() {
  const list = []
  for (let stop = end; stop > accountStart; stop -= 12) {
    const start = Math.max(stop - 12, accountStart)
    list.unshift({
      to: name(stop - 1, 3),
      months: stop - start,
      account: compound(allMonths.slice(start - accountStart, stop - accountStart)),
      fund: compound(returns.slice(start - fundStart, stop - fundStart)),
    })
  }
  return list
}

/** The account and SPY. The full record is always shown with the five years, because the start date changes who is ahead. */
export const comparison = {
  to: name(end - 1),
  periods: [period('Five years', end - FIVE_YEARS), period(`Since ${recordStart}`, accountStart)],
  years: eachYear(),
}
