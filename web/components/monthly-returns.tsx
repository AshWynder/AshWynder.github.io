'use client'

import { type CSSProperties, type KeyboardEvent, useRef, useState } from 'react'
import { compound, isReturn, MONTHS, percent } from '@/lib/format'
import type { Months } from '@/lib/record-check'
import { useSeen } from '@/lib/use-seen'

type MonthlyReturnsProps = { returns: Record<string, Months> }

export function MonthlyReturns({ returns }: MonthlyReturnsProps) {
  const years = Object.keys(returns).map(Number).sort((a, b) => a - b)
  // One scale for every year, so switching years compares like with like.
  const largest = Math.max(...Object.values(returns).flat().filter(isReturn).map(Math.abs))
  const step = [1, 2, 3, 5, 10, 15, 20, 25].find((size) => size * 2 >= largest) ?? Math.ceil(largest / 2)
  const limit = step * 2
  const ticks = [limit, step, 0, -step, -limit]

  const [year, setYear] = useState(years[years.length - 1])
  const [active, setActive] = useState<number | null>(null)
  const firstMonth = (option: number) => returns[option].findIndex(isReturn)
  const [tabStop, setTabStop] = useState(firstMonth(year))
  const plot = useRef<HTMLDivElement>(null)
  const seen = useSeen(plot)
  const columns = useRef<(HTMLButtonElement | null)[]>([])

  const values = returns[year]
  const published = values.filter(isReturn)
  const start = firstMonth(year)
  const best = values.indexOf(Math.max(...published))
  const worst = values.indexOf(Math.min(...published))
  const inProgress = values.length < 12

  function onKeyDown(event: KeyboardEvent, index: number) {
    const last = values.length - 1
    const target = {
      ArrowRight: Math.min(index + 1, last),
      ArrowLeft: Math.max(index - 1, start),
      Home: start,
      End: last,
    }[event.key]
    if (event.key === 'Escape') setActive(null)
    if (target === undefined) return
    event.preventDefault()
    setTabStop(target)
    columns.current[target]?.focus()
  }

  function selectYear(next: number) {
    setYear(next)
    setActive(null)
    setTabStop(firstMonth(next))
  }

  return (
    <div>
      <div className="flex flex-wrap items-start justify-between gap-x-8 gap-y-4">
        <div>
          <h2 className="font-serif text-2xl leading-snug">Monthly returns</h2>
          <p aria-live="polite" className="mt-1 text-[0.9375rem] text-quiet">
            {year}: <span className="font-semibold text-ink">{percent(compound(published))}</span>{' '}
            {inProgress ? 'so far' : start > 0 ? `from ${MONTHS[start]}` : 'for the year'}
          </p>
        </div>
        <fieldset className="flex flex-wrap">
          <legend className="sr-only">Year</legend>
          {years.map((option) => (
            <label
              key={option}
              className="relative flex min-h-11 items-center border-b-2 border-rule px-4 text-[0.9375rem] tabular-nums text-quiet transition-colors hover:text-ink has-checked:border-forest has-checked:font-semibold has-checked:text-ink has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-forest"
            >
              <input
                type="radio"
                name="returns-year"
                value={option}
                checked={option === year}
                onChange={() => selectYear(option)}
                className="sr-only"
              />
              {option}
            </label>
          ))}
        </fieldset>
      </div>

      <div ref={plot} data-stat="ready" data-seen={seen || undefined} className="mt-8 flex">
        <div aria-hidden="true" className="relative h-72 w-12 shrink-0 text-[0.8125rem] tabular-nums text-quiet">
          {ticks.map((tick) => (
            <span
              key={tick}
              className="absolute right-3 -translate-y-1/2 leading-none"
              style={{ top: `${50 - (tick / limit) * 50}%` }}
            >
              {tick === 0 ? '0%' : `${tick > 0 ? '+' : '\u2212'}${Math.abs(tick)}%`}
            </span>
          ))}
        </div>

        <div className="min-w-0 grow">
          <div
            role="group"
            aria-label={`Monthly returns for ${year}. Use the arrow keys to move between months.`}
            className="relative h-72"
            onPointerLeave={() => setActive(null)}
          >
            {ticks.map((tick) => (
              <div
                key={tick}
                className={`absolute inset-x-0 h-px ${tick === 0 ? 'bg-quiet' : 'bg-rule'}`}
                style={{ top: `${50 - (tick / limit) * 50}%` }}
              />
            ))}
            <div className="absolute inset-0 grid grid-cols-12">
              {values.map((value, index) => {
                if (value === null) return <span key={MONTHS[index]} />
                const up = value >= 0
                const size = (Math.abs(value) / (limit * 2)) * 100
                const isActive = active === index
                const showLabel = isActive || (active === null && (index === best || index === worst))
                return (
                  <button
                    key={MONTHS[index]}
                    ref={(node) => {
                      columns.current[index] = node
                    }}
                    type="button"
                    tabIndex={index === tabStop ? 0 : -1}
                    aria-label={`${MONTHS[index]} ${year}: ${percent(value)}`}
                    onPointerEnter={() => setActive(index)}
                    onFocus={() => {
                      setActive(index)
                      setTabStop(index)
                    }}
                    onBlur={() => setActive(null)}
                    onKeyDown={(event) => onKeyDown(event, index)}
                    className="relative h-full focus-visible:outline-offset-0"
                  >
                    {/* Each bar grows out of the zero line; the key replays that when the year changes. */}
                    <span
                      key={year}
                      className={`bar-grow absolute inset-x-0 ${up ? 'bottom-1/2 top-0 origin-bottom' : 'bottom-0 top-1/2 origin-top'}`}
                      style={{ '--order': index } as CSSProperties}
                    >
                      <span
                        className={`absolute left-1/2 w-[58%] max-w-6 -translate-x-1/2 transition-opacity duration-150 ${
                          up ? 'bottom-0 rounded-t-[3px] bg-gain' : 'top-0 rounded-b-[3px] bg-loss'
                        } ${active !== null && !isActive ? 'opacity-45' : ''}`}
                        style={{ height: `max(2px, ${size * 2}%)` }}
                      />
                    </span>
                    {showLabel && (
                      <span
                        className="stat-mark stat-fade pointer-events-none absolute left-1/2 z-10 -translate-x-1/2 whitespace-nowrap bg-leaf px-1 text-[0.8125rem] font-semibold leading-tight tabular-nums"
                        style={
                          {
                            [up ? 'bottom' : 'top']: `calc(${50 + size}% + 5px)`,
                            '--order': 36,
                          } as CSSProperties
                        }
                      >
                        {percent(value)}
                      </span>
                    )}
                  </button>
                )
              })}
            </div>
          </div>
          <div aria-hidden="true" className="mt-3 grid grid-cols-12 text-center text-[0.8125rem] text-quiet">
            {MONTHS.map((month, index) => (
              <span key={month} className={active === index ? 'font-semibold text-ink' : ''}>
                {month[0]}
                <span className="hidden sm:inline">{month.slice(1, 3)}</span>
              </span>
            ))}
          </div>
        </div>
      </div>

      <details className="group mt-6">
        <summary className="link inline-flex min-h-11 items-center text-[0.9375rem]">
          <span className="group-open:hidden">Show as a table</span>
          <span className="hidden group-open:inline">Hide the table</span>
        </summary>
        <table className="mt-2 w-full max-w-sm text-[0.9375rem]">
          <caption className="sr-only">Monthly returns for {year}</caption>
          <thead>
            <tr className="border-b border-ink text-left">
              <th scope="col" className="py-2 font-semibold">Month</th>
              <th scope="col" className="py-2 text-right font-semibold">Return</th>
            </tr>
          </thead>
          <tbody>
            {values.map(
              (value, index) =>
                value !== null && (
                  <tr key={MONTHS[index]} className="border-b border-rule">
                    <th scope="row" className="py-1.5 text-left font-normal">{MONTHS[index]}</th>
                    <td className="py-1.5 text-right tabular-nums">{percent(value)}</td>
                  </tr>
                ),
            )}
          </tbody>
        </table>
      </details>
    </div>
  )
}
