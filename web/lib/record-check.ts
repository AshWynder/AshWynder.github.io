/**
 * The shape of data/record.json and the rules it must pass. Kept free of imports
 * so the build and scripts/import-trades.mts share the same rules.
 */

/** Percent, January first. `null` marks a month before the account opened. */
export type Months = (number | null)[]

export const ASSET_CLASSES = [
  'ETFs',
  'Short volatility',
  'Commodities',
  'Stocks',
  'Crypto',
  'Indices',
  'Cash',
] as const
export type Share = { name: (typeof ASSET_CLASSES)[number]; share: number; note?: string }

export type Trade = {
  instrument: string
  market: string
  direction: 'Long' | 'Short'
  /** ISO date. */
  closed: string
  /** Percent of the amount invested. */
  result: number
}

export type Monthly = { years: Record<string, Months> }
export type Stats = {
  /** eToro's average over the last seven days. */
  riskScore: number
  profitableWeeks: number
  tradesLast12Months: number
  /** Percent of those trades that closed at a profit. */
  profitableTrades: number
  /** Percent, for the average winning trade. */
  averageProfit: number
  /** Percent, below zero, for the average losing trade. */
  averageLoss: number
  averageHoldingMonths: number
  /** Percent, below zero: eToro's yearly maximum drawdown. */
  largestDropPastYear: number
}
export type Portfolio = { marketsHeld: number; shares: Share[] }
export type Trades = { latest: Trade[] }

/** The most trades the site lists. */
export const LATEST_TRADES = 10

type Fields = Record<string, unknown>

function fail(message: string): never {
  throw new Error(`data/record.json: ${message}`)
}

function fields(value: unknown, where: string, required: string[], optional: string[] = []): Fields {
  if (typeof value !== 'object' || value === null || Array.isArray(value)) fail(`${where} should be an object.`)
  const found = Object.keys(value)
  for (const key of required) if (!found.includes(key)) fail(`${where} is missing "${key}".`)
  for (const key of found) {
    if (!required.includes(key) && !optional.includes(key)) {
      fail(`${where} has an unexpected field "${key}". Everything in this file is published, so only known fields are allowed.`)
    }
  }
  return value as Fields
}

function number(value: unknown, where: string, min: number, max: number, whole = false): number {
  if (typeof value !== 'number' || !Number.isFinite(value) || value < min || value > max || (whole && !Number.isInteger(value))) {
    fail(`${where} should be a ${whole ? 'whole ' : ''}number from ${min} to ${max}, but is ${JSON.stringify(value)}.`)
  }
  return value
}

function text(value: unknown, where: string): string {
  if (typeof value !== 'string' || value.trim() === '') fail(`${where} should be text.`)
  return value
}

function list(value: unknown, where: string): unknown[] {
  if (!Array.isArray(value) || value.length === 0) fail(`${where} should be a list with at least one entry.`)
  return value
}

export function isDate(value: unknown): value is string {
  if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false
  const date = new Date(value)
  return !Number.isNaN(date.getTime()) && date.toISOString().startsWith(value)
}

function pastDate(value: unknown, where: string, latest: string): string {
  if (!isDate(value)) fail(`${where} should be a date such as 2026-11-30, but is ${JSON.stringify(value)}.`)
  if (value > latest) fail(`${where} is ${value}, which is after ${latest}.`)
  return value
}

/** The last month that had finished by the end of `date`, counted from year 0. */
function lastFinishedMonth(date: string): number {
  const [year, month, day] = date.split('-').map(Number)
  const lastDay = new Date(Date.UTC(year, month, 0)).getUTCDate()
  return year * 12 + month - 1 - (day === lastDay ? 0 : 1)
}

const monthName = (index: number) => `${Math.floor(index / 12)}-${String((index % 12) + 1).padStart(2, '0')}`

function checkMonthly(group: Fields, asOf: string) {
  const years = group.years as Fields
  if (typeof years !== 'object' || years === null || Array.isArray(years)) fail('monthly.years should be an object.')
  const keys = Object.keys(years)
  if (keys.length === 0) fail('monthly.years is empty.')
  for (const key of keys) if (!/^20\d{2}$/.test(key)) fail(`monthly.years has "${key}", which is not a year.`)
  const first = Number(keys[0])
  const last = Number(keys[keys.length - 1])
  let started = false
  for (let year = first; year <= last; year++) {
    if (!(year in years)) fail(`monthly returns for ${year} are missing.`)
    const months = list(years[year], `monthly ${year}`)
    if (months.length > 12) fail(`monthly ${year} has ${months.length} months.`)
    if (year < last && months.length < 12) fail(`monthly ${year} has only ${months.length} of 12 months.`)
    months.forEach((value, index) => {
      const where = `monthly return for ${monthName(year * 12 + index)}`
      if (value === null) {
        if (started || year > first) fail(`${where} is null. That is only for months before the account opened.`)
        return
      }
      started = true
      number(value, where, -100, 1000)
    })
  }
  if (!started) fail('monthly returns are all null.')
  const end = last * 12 + (years[last] as unknown[]).length - 1
  const expected = lastFinishedMonth(asOf)
  if (end !== expected) {
    fail(`monthly returns end at ${monthName(end)}, but the last full month by ${asOf} is ${monthName(expected)}.`)
  }
}

function checkStats(group: Fields) {
  number(group.riskScore, 'stats.riskScore', 1, 10, true)
  number(group.profitableWeeks, 'stats.profitableWeeks', 0, 100)
  number(group.tradesLast12Months, 'stats.tradesLast12Months', 0, 100000, true)
  number(group.profitableTrades, 'stats.profitableTrades', 0, 100)
  number(group.averageProfit, 'stats.averageProfit', 0, 100000)
  number(group.averageLoss, 'stats.averageLoss', -1000, 0)
  number(group.averageHoldingMonths, 'stats.averageHoldingMonths', 0, 1200)
  number(group.largestDropPastYear, 'stats.largestDropPastYear', -100, 0)
}

function checkPortfolio(group: Fields) {
  number(group.marketsHeld, 'portfolio.marketsHeld', 0, 10000, true)
  const names = new Set<string>()
  let total = 0
  for (const entry of list(group.shares, 'portfolio.shares')) {
    const item = fields(entry, 'an allocation entry', ['name', 'share'], ['note'])
    const name = text(item.name, 'an allocation name')
    if (!(ASSET_CLASSES as readonly string[]).includes(name)) {
      fail(`allocation has "${name}". Use one of: ${ASSET_CLASSES.join(', ')}.`)
    }
    if (names.has(name)) fail(`allocation lists ${name} twice.`)
    names.add(name)
    total += number(item.share, `allocation for ${name}`, 0, 100)
    if (item.note !== undefined) text(item.note, `allocation note for ${name}`)
  }
  if (Math.abs(total - 100) > 1.0001) fail(`allocation adds up to ${Number(total.toFixed(2))}%, not 100%.`)
}

function checkTrades(group: Fields, asOf: string) {
  const latest = list(group.latest, 'trades.latest')
  if (latest.length > LATEST_TRADES) fail(`trades.latest has ${latest.length} trades. The most is ${LATEST_TRADES}.`)
  latest.forEach((entry, index) => {
    const where = `trade ${index + 1}`
    const trade = fields(entry, where, ['instrument', 'market', 'direction', 'closed', 'result'])
    text(trade.instrument, `${where} instrument`)
    text(trade.market, `${where} market`)
    if (trade.direction !== 'Long' && trade.direction !== 'Short') fail(`${where} direction should be "Long" or "Short".`)
    pastDate(trade.closed, `${where} closed date`, asOf)
    number(trade.result, `${where} result`, -1000, 100000)
  })
}

const groups = {
  monthly: { keys: ['years'], check: checkMonthly },
  stats: {
    keys: [
      'riskScore',
      'profitableWeeks',
      'tradesLast12Months',
      'profitableTrades',
      'averageProfit',
      'averageLoss',
      'averageHoldingMonths',
      'largestDropPastYear',
    ],
    check: checkStats,
  },
  portfolio: { keys: ['marketsHeld', 'shares'], check: checkPortfolio },
  trades: { keys: ['latest'], check: checkTrades },
}
/** These may be null, which hides them from the site. */
const OPTIONAL_GROUPS = ['portfolio', 'trades']

export type GroupName = keyof typeof groups
type Dated<T> = T & { asOf: string }
export type SiteRecord = {
  monthly: Dated<Monthly>
  stats: Dated<Stats>
  portfolio: Dated<Portfolio> | null
  trades: Dated<Trades> | null
}

/** Returns the record if it passes. Otherwise throws with a plain message, which stops the build. */
export function checkRecord(input: unknown, today = new Date().toISOString().slice(0, 10)): SiteRecord {
  const names = Object.keys(groups) as GroupName[]
  const record = fields(input, 'the file', names)
  for (const name of names) {
    if (record[name] === null && OPTIONAL_GROUPS.includes(name)) continue
    const { keys, check } = groups[name]
    const group = fields(record[name], name, ['asOf', ...keys])
    check(group, pastDate(group.asOf, `${name}.asOf`, today))
  }
  return input as SiteRecord
}
