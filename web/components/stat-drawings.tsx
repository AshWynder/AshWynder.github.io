import type { CSSProperties } from 'react'
import { MONTHS, percent } from '@/lib/format'

/** Small drawings for stat cards. Each one draws its card's own number, so none is decoration. */

const order = (index: number) => ({ '--order': index }) as CSSProperties

/** One cell per month, one row per year. Months still to come are outlined, and those before the start left empty. */
export function PublishedMonths({ years }: { years: { year: number; start: number; months: number }[] }) {
  const height = years.length > 4 ? 'h-3 sm:h-3.5' : 'h-4 sm:h-5'
  return (
    <span className="block space-y-1.5">
      {years.map(({ year, start, months }, row) => (
        <span key={year} className="flex items-center gap-3">
          <span className="w-8 text-[0.8125rem] leading-none tabular-nums text-[#d5e0d6]">{year}</span>
          <span className="grid grow grid-cols-12 gap-1">
            {MONTHS.map((month, index) => (
              <span
                key={month}
                style={order(row * 12 + index)}
                className={`stat-mark stat-fade rounded-[2px] ${height} ${
                  index < start ? '' : index < months ? 'bg-[#7fc8a0]' : 'border border-dashed border-[#7fa893]'
                }`}
              />
            ))}
          </span>
        </span>
      ))}
    </span>
  )
}

/** A row of ticks with the first few filled. A fraction fills part of a tick's height. */
export function Ticks({ total, filled }: { total: number; filled: number }) {
  return (
    <span className="flex h-9 items-end gap-[2px]">
      {Array.from({ length: total }, (_, index) => {
        const share = Math.min(Math.max(filled - index, 0), 1)
        return (
          <span key={index} className="relative h-full grow rounded-[1px] bg-[color-mix(in_oklab,var(--sage)_45%,transparent)]">
            {share > 0 && (
              <span
                style={{ ...order(index), height: `${share * 100}%` }}
                className="stat-mark stat-rise absolute inset-x-0 bottom-0 rounded-[1px] bg-gain"
              />
            )}
          </span>
        )
      })}
    </span>
  )
}

/** Equal blocks, for counts and scales. */
export function Blocks({ total, filled }: { total: number; filled: number }) {
  return (
    <span className={`flex h-9 ${total > 20 ? 'gap-px' : 'gap-1'}`}>
      {Array.from({ length: total }, (_, index) => (
        <span
          key={index}
          style={order(index * 2)}
          className={`grow rounded-[2px] ${index < filled ? 'stat-mark stat-fade bg-gain' : 'bg-[color-mix(in_oklab,var(--sage)_45%,transparent)]'}`}
        />
      ))}
    </span>
  )
}

/** Monthly returns either side of a zero line. */
export function MonthBars({ months }: { months: number[] }) {
  const high = Math.max(...months, 0)
  const low = Math.min(...months, 0)
  const span = high - low
  const zero = (high / span) * 100
  return (
    <span className="relative flex h-24 gap-1.5">
      <span className="absolute inset-x-0 h-px bg-quiet" style={{ top: `${zero}%` }} />
      {months.map((value, index) => (
        <span key={index} title={`${MONTHS[index]}: ${percent(value)}`} className="relative h-full grow">
          <span
            style={{
              ...order(index * 2),
              height: `${(Math.abs(value) / span) * 100}%`,
              ...(value < 0 ? { top: `${zero}%` } : { bottom: `${100 - zero}%` }),
            }}
            className={`stat-mark stat-rise absolute inset-x-0 mx-auto max-w-6 ${value < 0 ? 'origin-top rounded-b-[3px] bg-loss' : 'rounded-t-[3px] bg-gain'}`}
          />
        </span>
      ))}
    </span>
  )
}

/** A running total, revealed from left to right. Drawn for a forest card. */
export function GrowthLine({ path }: { path: number[] }) {
  const high = Math.max(...path)
  const low = Math.min(...path)
  const x = (index: number) => (index / (path.length - 1)) * 100
  const y = (value: number) => ((high - value) / (high - low)) * 100
  const line = path.map((value, index) => `${x(index).toFixed(2)} ${y(value).toFixed(2)}`).join('L')
  return (
    <span className="relative mr-1.5 block h-24">
      <span className="stat-mark stat-wipe absolute -inset-1.5 block">
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-1.5 h-[calc(100%-0.75rem)] w-[calc(100%-0.75rem)] overflow-visible" fill="none">
          <path d={`M0 ${y(0)}H100`} stroke="#7fa893" strokeWidth="1" strokeDasharray="3 4" vectorEffect="non-scaling-stroke" />
          <path d={`M${line}`} stroke="#7fc8a0" strokeWidth="2.5" strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
        </svg>
        <span
          className="absolute right-0 size-3 rounded-full border-2 border-[#174a33] bg-[#f5f2ea]"
          style={{ top: `calc((100% - 0.75rem) * ${(y(path[path.length - 1]) / 100).toFixed(4)})` }}
        />
      </span>
    </span>
  )
}

/** What was left of 100 at the lowest point, and what had gone. */
export function Drop({ lost }: { lost: number }) {
  return (
    <span className="block">
      <span className="stat-mark stat-wipe flex h-7 gap-0.5">
        <span className="rounded-[3px] bg-[color-mix(in_oklab,var(--sage)_45%,transparent)]" style={{ width: `${100 - lost}%` }} />
        <span className="grow rounded-[3px] bg-loss" />
      </span>
      <span className="mt-2 flex justify-between text-[0.8125rem] leading-none text-quiet">
        <span>Left at the low</span>
        <span>Lost</span>
      </span>
    </span>
  )
}

/** One whole in two parts. */
export function Split({ share }: { share: number }) {
  return (
    <span className="block">
      <span className="stat-mark stat-wipe flex h-7 gap-0.5">
        <span className="rounded-[3px] bg-gain" style={{ width: `${share}%` }} />
        <span className="grow rounded-[3px] bg-loss" />
      </span>
      <span className="mt-2 flex justify-between text-[0.8125rem] leading-none text-quiet">
        <span>Up</span>
        <span>Down</span>
      </span>
    </span>
  )
}
