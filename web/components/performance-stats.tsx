import { largestDropPastYear } from '@/data/performance'
import { headline, longTerm } from '@/lib/performance'
import { StatCard } from './stat-card'
import { Blocks, Drop, GrowthLine, MonthBars, Split } from './stat-drawings'

/**
 * The headline figures as counted cards, with the longer returns and the largest drop when `detailed`.
 * Always show a <DataNote /> beside them, and set `--card` to a surface that differs from the background.
 */
export function PerformanceStats({ detailed = false }: { detailed?: boolean }) {
  const { thisYear, twoYears, risk, weeks } = headline
  const { fiveYears, sinceStart } = longTerm
  return (
    <dl className="grid gap-3 sm:gap-4 lg:grid-cols-12">
      <StatCard
        tone="tint"
        label={thisYear.label}
        value={thisYear.value}
        decimals={1}
        signed
        suffix="%"
        note={thisYear.note}
        className="lg:col-span-5"
      >
        <MonthBars months={thisYear.months} />
      </StatCard>
      <StatCard
        tone="forest"
        label={twoYears.label}
        value={twoYears.value}
        decimals={1}
        signed
        suffix="%"
        note={twoYears.note}
        className="lg:col-span-7"
      >
        <GrowthLine path={twoYears.path} />
      </StatCard>
      <StatCard
        label={risk.label}
        value={risk.value}
        suffix={` of ${risk.max}`}
        note={risk.note}
        className="lg:col-span-7"
      >
        <Blocks total={risk.max} filled={risk.value} />
      </StatCard>
      <StatCard label={weeks.label} value={weeks.value} suffix="%" note={weeks.note} className="lg:col-span-5">
        <Split share={weeks.value} />
      </StatCard>
      {detailed && (
        <>
          <StatCard
            tone="forest"
            label={fiveYears.label}
            value={fiveYears.value}
            decimals={1}
            signed
            suffix="%"
            note={fiveYears.note}
            className="lg:col-span-5"
          >
            <GrowthLine path={fiveYears.path} />
          </StatCard>
          <StatCard
            tone="forest"
            label={sinceStart.label}
            value={sinceStart.value}
            decimals={1}
            signed
            suffix="%"
            note={sinceStart.note}
            className="lg:col-span-7"
          >
            <GrowthLine path={sinceStart.path} />
          </StatCard>
          <StatCard
            label="Largest drop"
            value={largestDropPastYear}
            decimals={1}
            signed
            suffix="%"
            note="In the past year, counting daily moves"
            className="lg:col-span-12"
          >
            <Drop lost={Math.abs(largestDropPastYear)} />
          </StatCard>
        </>
      )}
    </dl>
  )
}
