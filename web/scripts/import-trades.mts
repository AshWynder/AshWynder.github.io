/**
 * Turns the closed positions sheet of an eToro account statement, saved as CSV,
 * into the trades group of data/record.json. Money amounts, position numbers and
 * account details are read here and never written.
 *
 *   npm run data:trades -- private/closed.csv --to 2026-11-30
 *   Add --write to save.
 */
import { readFileSync, writeFileSync } from 'node:fs'
import { parseArgs } from 'node:util'
import { checkRecord, isDate, LATEST_TRADES, type Trade } from '../lib/record-check.ts'

const RECORD = new URL('../data/record.json', import.meta.url)

/** Header names we accept, compared without case, spaces or punctuation. */
const COLUMNS = {
  action: ['action'],
  direction: ['longshort'],
  amount: ['amount', 'amountusd'],
  opened: ['opendate'],
  closed: ['closedate'],
  profit: ['profitusd', 'profit'],
  type: ['type'],
}
/** What each required column is called in a statement, for messages. */
const WANTED: Record<string, string> = {
  action: '"Action"', amount: '"Amount"', opened: '"Open Date"', closed: '"Close Date"', profit: '"Profit(USD)"',
}
const OPTIONAL = ['direction', 'type']

const MARKETS: Record<string, string> = {
  stocks: 'Stock', stock: 'Stock', etf: 'ETF', etfs: 'ETF', crypto: 'Crypto', cfd: 'CFD',
  commodities: 'Commodity', indices: 'Index', currencies: 'Currency',
}

function stop(message: string): never {
  console.error(`\nStopped: ${message}\nNothing was saved.`)
  process.exit(1)
}

function parseCsv(source: string): string[][] {
  const input = source.replace(/^\uFEFF/, '')
  const firstLine = input.slice(0, input.search(/\r?\n|$/))
  const separator = [',', ';', '\t'].reduce((best, mark) =>
    firstLine.split(mark).length > firstLine.split(best).length ? mark : best,
  )
  const rows: string[][] = []
  let row: string[] = []
  let cell = ''
  let quoted = false
  for (let i = 0; i < input.length; i++) {
    const char = input[i]
    if (quoted) {
      if (char !== '"') cell += char
      else if (input[i + 1] === '"') cell += input[++i]
      else quoted = false
    } else if (char === '"') quoted = true
    else if (char === separator) {
      row.push(cell)
      cell = ''
    } else if (char === '\n') {
      rows.push([...row, cell])
      row = []
      cell = ''
    } else if (char !== '\r') cell += char
  }
  if (quoted) stop('the file ends inside a quoted value, so it looks cut short.')
  rows.push([...row, cell])
  return rows
}

function toNumber(raw: string, where: string): number {
  const value = raw.trim().replace(/[$£€\s]/g, '').replace(/^\((.*)\)$/, '-$1')
  // Only accept commas between thousands: "12,34" could mean two different things.
  if (!/^-?(\d+|\d{1,3}(,\d{3})+)(\.\d+)?$/.test(value)) stop(`${where} is not a number we can read safely.`)
  return Number(value.replaceAll(',', ''))
}

/** eToro writes day/month/year, with or without a time. */
function toDate(raw: string, where: string): Date {
  const value = raw.trim()
  const match = value.match(/^(\d{2})\/(\d{2})\/(\d{4})(?: (\d{2}:\d{2}(?::\d{2})?))?$/)
  const day = match ? `${match[3]}-${match[2]}-${match[1]}` : value.slice(0, 10)
  if (!isDate(day)) stop(`${where} is not a day/month/year date.`)
  const time = match ? match[4] : value.match(/^.{10}[ T](\d{2}:\d{2}(?::\d{2})?)/)?.[1]
  const date = new Date(`${day}T${time ?? '00:00'}Z`)
  if (Number.isNaN(date.getTime())) stop(`${where} has a time we can't read.`)
  return date
}

const { values: options, positionals } = parseArgs({
  allowPositionals: true,
  options: { to: { type: 'string' }, write: { type: 'boolean', default: false } },
})
const { to } = options
if (positionals.length !== 1 || !isDate(to)) {
  stop('give one CSV file and the last day the statement covers, e.g. private/closed.csv --to 2026-11-30')
}
if (to > new Date().toISOString().slice(0, 10)) stop('--to is in the future.')

let source = ''
try {
  source = readFileSync(positionals[0], 'utf8')
} catch {
  stop(`could not open ${positionals[0]}.`)
}

const [header, ...body] = parseCsv(source)
const names = header.map((name) => name.toLowerCase().replace(/[^a-z]/g, ''))
const column = {} as Record<keyof typeof COLUMNS, number>
for (const [key, accepted] of Object.entries(COLUMNS)) {
  const index = accepted.map((name) => names.indexOf(name)).find((found) => found >= 0) ?? -1
  if (index < 0 && !OPTIONAL.includes(key)) {
    stop(`no column for ${WANTED[key]}. The first row should hold the headings; it has: ${header.join(', ')}`)
  }
  column[key as keyof typeof COLUMNS] = index
}

const rows = body
  .map((cells, index) => ({ cells, line: index + 2 }))
  .filter(({ cells }) => cells.some((cell) => cell.trim() !== ''))
if (rows.length === 0) stop('the file has headings but no trades.')

const all = rows.map(({ cells, line }) => {
  const read = (key: keyof typeof COLUMNS) => (cells[column[key]] ?? '').trim()
  const action = read('action')
  const word = (read('direction') || action.split(' ')[0]).toLowerCase()
  const direction = ['long', 'buy'].includes(word) ? 'Long' : ['short', 'sell'].includes(word) ? 'Short' : null
  if (!direction) stop(`row ${line}: can't tell whether the trade was long or short.`)
  const instrument = action.replace(/^(buy|sell)\s+/i, '')
  if (!instrument) stop(`row ${line}: no instrument name.`)

  const amount = toNumber(read('amount'), `row ${line}: the amount`)
  if (amount <= 0) stop(`row ${line}: the amount should be more than zero.`)
  const opened = toDate(read('opened'), `row ${line}: the open date`)
  const closed = toDate(read('closed'), `row ${line}: the close date`)
  if (closed < opened) stop(`row ${line}: closed before it opened.`)
  const day = closed.toISOString().slice(0, 10)
  if (day > to) stop(`row ${line}: closed on ${day}, after ${to}.`)

  const type = read('type')
  const trade: Trade = {
    instrument,
    market: MARKETS[type.toLowerCase()] ?? (type || 'Other'),
    direction,
    closed: day,
    result: Number(((toNumber(read('profit'), `row ${line}: the profit`) / amount) * 100).toFixed(2)),
  }
  return { trade, closed }
})

all.sort((a, b) => b.closed.getTime() - a.closed.getTime())
const trades = {
  asOf: to,
  latest: all.slice(0, LATEST_TRADES).map((item) => item.trade),
}

const record = { ...JSON.parse(readFileSync(RECORD, 'utf8')), trades }
try {
  checkRecord(record)
} catch (error) {
  stop((error as Error).message)
}

console.log(`Read ${all.length} closed ${all.length === 1 ? 'trade' : 'trades'} up to ${to}.`)
console.log(`\nThe latest ${trades.latest.length}, exactly as they would be published:`)
console.table(trades.latest)

if (options.write) {
  // Keep short lists of numbers on one line, so a year reads as a row.
  const json = JSON.stringify(record, null, 2).replace(/\[[^[\]{}"]+\]/g, (list) =>
    list.replace(/\s+/g, ' ').replace('[ ', '[').replace(' ]', ']'),
  )
  writeFileSync(RECORD, `${json}\n`)
  console.log('\nSaved to data/record.json. The site shows these trades from the next build.')
} else {
  console.log('\nPreview only. Add --write to save.')
}
