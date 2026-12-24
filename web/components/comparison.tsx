'use client'

import { type KeyboardEvent, type PointerEvent, useRef, useState } from 'react'
import { percent } from '@/lib/format'
import { useSeen } from '@/lib/use-seen'
import { lossText, tableHead, TableFrame } from './table-frame'
import { Tag } from './tag'

type Series = { total: number; perYear: number; worstFall: number; path: number[] }
type Period = { label: string; from: string; points: string[]; account: Series; fund: Series }
type ComparisonProps = {
  to: string
  periods: Period[]
  years: { to: string; months: number; account: number; fund: number }[]
}

const ACCOUNT = { name: 'Midori Capital', color: 'var(--gain)', dash: undefined }
/** Dashed as well as blue, so the lines never depend on colour alone. */
const FUND = { name: 'SPY', color: 'var(--series-5)', dash: '7 3' }

/** The key to each line, repeated at the top of its column. */
function Line({ color, dash }: { color: string; dash?: string }) {
  return (
    <svg aria-hidden="true" width="24" height="2" className="shrink-0">
      <path d="M0 1H24" stroke={color} strokeWidth="2" strokeDasharray={dash} />
    </svg>
  )
}

const cell = 'py-2.5 pl-2 text-right last:pr-2.5 sm:last:pr-4'
const rowHead = 'py-2.5 pl-2.5 text-left font-normal sm:pl-4'

function ColumnHeads({ first }: { first: string }) {
  return (
    <thead>
      <tr className={`${tableHead} align-bottom`}>
        <th scope="col" className="py-2.5 pl-2.5 text-left font-semibold sm:pl-4">{first}</th>
        {[ACCOUNT, FUND].map(({ name, color, dash }) => (
          <th key={name} scope="col" className={`${cell} font-semibold`}>
            <span className="inline-flex flex-col items-end gap-1.5">
              <Line color={color} dash={dash} />
              {name}
            </span>
          </th>
        ))}
      </tr>
    </thead>
  )
}

/** Says who made more in each period, from the figures themselves. */
function verdict(periods: Period[]) {
  const [first, ...rest] = periods.map(({ label, account, fund }) => {
    const text = label.charAt(0).toLowerCase() + label.slice(1)
    return { ahead: account.total > fund.total, when: /^since/.test(text) ? text : `over ${text}` }
  })
  const side = (ahead: boolean) => (ahead ? 'more' : 'less')
  return rest.reduce(
    (sentence, { ahead, when }) =>
      `${sentence}${ahead === first.ahead ? ` and ${when}` : `, but ${side(ahead)} ${when}`}`,
    `We made ${side(first.ahead)} than SPY ${first.when}`,
  )
}

/** A percentage, in brass when it is a loss. */
function Figure({ value, strong = false }: { value: number; strong?: boolean }) {
  return (
    <td className={`${cell} sm:font-mono ${strong ? 'font-semibold' : ''}`} style={value < 0 ? lossText : undefined}>
      {percent(value)}
    </td>
  )
}

/** The account beside a fund that tracks the S&P 500, with the worst fall next to the return. */
export function Comparison({ to, periods, years }: ComparisonProps) {
  const [selected, setSelected] = useState(0)
  const { from, points, account, fund } = periods[selected]
  const plot = useRef<HTMLDivElement>(null)
  const seen = useSeen(plot)
  const last = points.length - 1
  const [active, setActive] = useState<number | null>(null)
  const shown = active ?? last

  const values = [...account.path, ...fund.path]
  const step = [10, 25, 50, 100, 200, 500].find((size) => (Math.max(...values) - Math.min(...values)) / size <= 6) ?? 1000
  const high = Math.ceil(Math.max(...values) / step) * step
  const low = Math.floor(Math.min(...values) / step) * step
  const ticks = Array.from({ length: (high - low) / step + 1 }, (_, index) => high - index * step)
  const x = (index: number) => (index / last) * 100
  const y = (value: number) => ((high - value) / (high - low)) * 100
  const line = (path: number[]) => `M${path.map((value, index) => `${x(index).toFixed(2)} ${y(value).toFixed(2)}`).join('L')}`
  const series = [
    { ...FUND, ...fund },
    { ...ACCOUNT, ...account },
  ]
  const januaries = points.flatMap((point, index) => (point.startsWith('Jan') ? [{ index, year: point.slice(4) }] : []))

  function onPointerMove(event: PointerEvent<HTMLDivElement>) {
    const box = event.currentTarget.getBoundingClientRect()
    setActive(Math.min(Math.max(Math.round(((event.clientX - box.left) / box.width) * last), 0), last))
  }

  function onKeyDown(event: KeyboardEvent) {
    const target = {
      ArrowRight: shown + 1,
      ArrowUp: shown + 1,
      ArrowLeft: shown - 1,
      ArrowDown: shown - 1,
      PageUp: shown + 12,
      PageDown: shown - 12,
      Home: 0,
      End: last,
    }[event.key]
    if (event.key === 'Escape') setActive(null)
    if (target === undefined) return
    event.preventDefault()
    setActive(Math.min(Math.max(target, 0), last))
  }

  return (
    <section
      aria-labelledby="comparison-title"
      className="bg-paper rounded-lg border border-rule p-5 max-sm:-mx-3 max-sm:px-3 sm:p-6 lg:p-8"
    >
      <div className="flex items-start justify-between gap-4">
        <div>
          <h2 id="comparison-title" className="font-serif text-2xl leading-snug">
            Compared with the S&amp;P 500
          </h2>
          <p className="mt-1 text-[0.9375rem] text-quiet">{verdict(periods)}</p>
        </div>
        <Tag tone="neutral" square className="mt-1.5 shrink-0 whitespace-nowrap border border-rule font-mono max-sm:hidden">
          To {points[last]}
        </Tag>
      </div>

      <div className="mt-6 grid gap-x-10 gap-y-8 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
        <div>
          <fieldset className="flex">
            <legend className="sr-only">Period on the chart</legend>
            {periods.map(({ label }, index) => (
              <label
                key={label}
                className="relative flex min-h-11 items-center border-b-2 border-rule px-4 text-[0.9375rem] text-quiet transition-colors hover:text-ink has-checked:border-forest has-checked:font-semibold has-checked:text-ink has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-forest"
              >
                <input
                  type="radio"
                  name="comparison-period"
                  checked={index === selected}
                  onChange={() => {
                    setSelected(index)
                    setActive(null)
                  }}
                  className="sr-only"
                />
                {label}
              </label>
            ))}
          </fieldset>
          <p aria-hidden="true" className="mt-5 flex flex-wrap gap-x-6 gap-y-1 text-[0.9375rem] tabular-nums">
            <span className="w-[4.75rem] text-quiet">{points[shown]}</span>
            {[ACCOUNT, FUND].map(({ name, color, dash }, index) => (
              <span key={name} className="flex items-center gap-2">
                <Line color={color} dash={dash} />
                {name}
                <span className="font-semibold">{percent([account, fund][index].path[shown])}</span>
              </span>
            ))}
          </p>

          <div ref={plot} data-stat="ready" data-seen={seen || undefined} className="mt-5 flex">
            <div aria-hidden="true" className="relative h-72 w-14 shrink-0 text-[0.8125rem] tabular-nums text-quiet">
              {ticks.map((tick) => (
                <span key={tick} className="absolute right-3 -translate-y-1/2 leading-none" style={{ top: `${y(tick)}%` }}>
                  {tick === 0 ? '0%' : `${tick > 0 ? '+' : '\u2212'}${Math.abs(tick)}%`}
                </span>
              ))}
            </div>
            <div className="min-w-0 grow pr-1.5">
              <div
                role="slider"
                tabIndex={0}
                aria-label={`Return by month, ${from} to ${to}`}
                aria-valuemin={0}
                aria-valuemax={last}
                aria-valuenow={shown}
                aria-valuetext={`${points[shown]}: ${ACCOUNT.name} ${percent(account.path[shown])}, ${FUND.name} ${percent(fund.path[shown])}`}
                onPointerMove={onPointerMove}
                onPointerDown={onPointerMove}
                onPointerLeave={() => setActive(null)}
                onBlur={() => setActive(null)}
                onKeyDown={onKeyDown}
                className="relative h-72 touch-pan-y"
              >
                {ticks.map((tick) => (
                  <span
                    key={tick}
                    className={`absolute inset-x-0 h-px ${tick === 0 ? 'bg-quiet' : 'bg-rule'}`}
                    style={{ top: `${y(tick)}%` }}
                  />
                ))}
                {active !== null && <span className="absolute inset-y-0 w-px bg-quiet" style={{ left: `${x(active)}%` }} />}
                <span className="stat-mark stat-wipe absolute -inset-1.5 block">
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 100 100"
                    preserveAspectRatio="none"
                    fill="none"
                    className="absolute inset-1.5 h-[calc(100%-0.75rem)] w-[calc(100%-0.75rem)] overflow-visible"
                  >
                    {series.map(({ name, color, dash, path }) => (
                      <path key={name} d={line(path)} stroke={color} strokeWidth="2" strokeDasharray={dash} strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
                    ))}
                  </svg>
                </span>
                {series.map(({ name, color, path }) => (
                  <span
                    key={name}
                    className="stat-mark stat-fade absolute size-3 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-paper"
                    style={{ left: `${x(shown)}%`, top: `${y(path[shown])}%`, background: color }}
                  />
                ))}
              </div>
              <div aria-hidden="true" className="relative mt-3 h-5 text-[0.8125rem] tabular-nums text-quiet">
                {januaries.map(({ index, year }) => (
                  <span key={year} className="absolute -translate-x-1/2" style={{ left: `${x(index)}%` }}>
                    {year}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div>
          <TableFrame note="Falls are measured between month ends.">
            <table className="w-full text-[0.8125rem] tabular-nums sm:text-sm">
              <caption className="sr-only">Midori Capital and SPY, over both periods to {to}</caption>
              <ColumnHeads first="Period" />
              {periods.map((period) => (
                <tbody key={period.label}>
                  <tr className="border-b border-rule">
                    <th scope="rowgroup" colSpan={3} className="px-2.5 pb-1.5 pt-3.5 text-left font-semibold sm:px-4">
                      {period.label}
                    </th>
                  </tr>
                  {[
                    { label: 'Total return', account: period.account.total, fund: period.fund.total },
                    { label: 'Average a year', account: period.account.perYear, fund: period.fund.perYear },
                    { label: 'Worst fall', account: period.account.worstFall, fund: period.fund.worstFall },
                  ].map((row) => (
                    <tr key={row.label} className="border-b border-rule">
                      <th scope="row" className={rowHead}>{row.label}</th>
                      <Figure value={row.account} strong />
                      <Figure value={row.fund} strong />
                    </tr>
                  ))}
                </tbody>
              ))}
            </table>
          </TableFrame>
        </div>
      </div>

      <div className="mt-6 grid gap-x-10 gap-y-3 text-sm text-quiet lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
        <p>
          SPY is a fund that tracks the S&amp;P 500. Its returns include dividends and are after the fund&rsquo;s costs.
          They come from its reports to the US regulator, the SEC, which arrive about two months late, so this comparison
          ends earlier than the figures above.
        </p>
        <p>Our account takes more risk than the index, including leveraged funds and short volatility.</p>
      </div>

      <details className="group mt-3">
        <summary className="link inline-flex min-h-11 items-center text-[0.9375rem]">
          <span className="group-open:hidden">Show each year</span>
          <span className="hidden group-open:inline">Hide each year</span>
        </summary>
        <TableFrame className="mt-2 max-w-xl">
          <table className="w-full text-[0.8125rem] tabular-nums sm:text-sm">
            <caption className="sr-only">Returns for each 12 months</caption>
            <ColumnHeads first="12 months to" />
            <tbody>
              {years.map((year) => (
                <tr key={year.to} className="border-b border-rule last:border-b-0">
                  <th scope="row" className={rowHead}>
                    {year.to}
                    {year.months < 12 && <span className="text-quiet"> ({year.months} months)</span>}
                  </th>
                  <Figure value={year.account} />
                  <Figure value={year.fund} />
                </tr>
              ))}
            </tbody>
          </table>
        </TableFrame>
      </details>
    </section>
  )
}
