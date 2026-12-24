import type { Metadata } from 'next'
import { Allocation } from '@/components/allocation'
import { Comparison } from '@/components/comparison'
import { DataNote } from '@/components/data-note'
import { InvestBand } from '@/components/invest-band'
import { MonthlyReturns } from '@/components/monthly-returns'
import { PageHeader } from '@/components/page-header'
import { PerformanceStats } from '@/components/performance-stats'
import { TradeStats } from '@/components/trade-stats'
import { Trades } from '@/components/trades'
import { WorstFalls } from '@/components/worst-falls'
import { allocation, monthlyReturns, trades } from '@/data/performance'
import { comparison } from '@/lib/comparison'
import { recordStart, worstFalls } from '@/lib/performance'

export const metadata: Metadata = {
  title: 'Performance',
  description: `Every monthly return since ${recordStart}, with the losing months left in.`,
  alternates: { canonical: '/performance' },
}

const alsoShown = [
  allocation && 'what the money is in now',
  trades && 'the trades we closed most recently',
].filter((item) => item !== null)

export default function PerformancePage() {
  return (
    <>
      <PageHeader
        eyebrow="Performance"
        title="The record, with the bad months left in"
        intro={`${new Intl.ListFormat('en-GB').format([`Every month since ${recordStart}`, ...alsoShown])}. Losses are shown the same way as gains.`}
        note={
          <DataNote
            groups={{
              monthly: ['returns', 'worst falls'],
              stats: ['risk score', 'profitable weeks', 'largest drop', 'trade results'],
              portfolio: ['allocation'],
              trades: ['trades'],
            }}
          />
        }
      />

      <section aria-label="Headline figures" className="shell py-10 [--card:var(--leaf)] lg:py-16">
        <PerformanceStats detailed />
      </section>

      <div className="border-y border-rule bg-leaf py-16 lg:py-24">
        <div className="shell">
          <Comparison {...comparison} />
          <div className="grid-12 mt-16 gap-y-16 border-t border-rule pt-16">
            <div className={`col-span-12 ${allocation ? 'lg:col-span-7' : ''}`}>
              <MonthlyReturns returns={monthlyReturns} />
            </div>
            {allocation && (
              <div className="col-span-12 lg:col-span-4 lg:col-start-9">
                <Allocation items={allocation} />
              </div>
            )}
            {worstFalls.length > 0 && (
              <div className="col-span-12 lg:col-span-6">
                <WorstFalls falls={worstFalls} />
              </div>
            )}
            <div className="col-span-12 lg:col-span-5 lg:col-start-8">
              <TradeStats />
            </div>
          </div>
          <p className="mt-14 max-w-[72ch] border-t border-rule pt-6 text-sm text-quiet">
            Past performance does not predict future results. Your capital is at risk, and a copied
            account can do worse than ours because of timing, fees and minimum position sizes.
          </p>
        </div>
      </div>

      {trades && <Trades trades={trades} />}
      <InvestBand />
    </>
  )
}
