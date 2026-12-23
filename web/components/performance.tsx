import { DataNote } from './data-note'
import { PerformanceStats } from './performance-stats'
import { SiteLink } from './site-link'

/** Homepage snapshot. The full record is at /performance. */
export function Performance() {
  return (
    <section aria-labelledby="performance-title" className="border-y border-rule bg-leaf py-20 lg:py-28">
      <div className="shell">
        <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-6">
          <h2 id="performance-title" className="heading max-w-[18ch]">
            The record, with the bad months left in
          </h2>
          <DataNote
            groups={{ monthly: ['returns'], stats: ['risk score', 'profitable weeks'] }}
          />
        </div>
        <div className="mt-12 [--card:var(--paper)]">
          <PerformanceStats />
        </div>
        <div className="mt-8 flex flex-wrap items-baseline justify-between gap-x-12 gap-y-4">
          <p className="max-w-[60ch] text-sm text-quiet">
            Past performance does not predict future results. Your capital is at risk.
          </p>
          <SiteLink href="/performance" className="link inline-flex min-h-11 items-center font-semibold">
            See the full record
          </SiteLink>
        </div>
      </div>
    </section>
  )
}
