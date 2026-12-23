import type { Metadata } from 'next'
import { Allocation } from '@/components/allocation'
import { DataNote } from '@/components/data-note'
import { InvestBand } from '@/components/invest-band'
import { PageHeader } from '@/components/page-header'
import { RiskCards } from '@/components/risk-cards'
import { Tag } from '@/components/tag'
import { allocation } from '@/data/performance'
import { principles } from '@/data/site'

export const metadata: Metadata = {
  title: 'Strategy',
  description:
    'The four habits behind our trades, how they shape the portfolio, and the ways the approach can go wrong.',
  alternates: { canonical: '/strategy' },
}

export default function StrategyPage() {
  return (
    <>
      <PageHeader
        eyebrow="Strategy"
        title="Less a formula than a set of refusals"
        intro="Four habits decide most of our trades. None of them guarantees a profit. Together they keep us from acting on impulse."
      />

      <section aria-label="Our four habits" className="shell pb-20 lg:pb-32">
        <ul>
          {principles.map((principle) => (
            <li
              key={principle.title}
              className="grid-12 gap-y-5 border-b border-rule py-12 last:border-b-0 last:pb-0 lg:py-16"
            >
              <h2 className="heading col-span-12 lg:col-span-5">{principle.title}</h2>
              <div className="col-span-12 lg:col-span-6 lg:col-start-7 lg:pt-2">
                <p className="max-w-[54ch] text-lg leading-relaxed">{principle.body}</p>
                <p className="mt-5 max-w-[54ch] text-quiet">{principle.practice}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      {allocation && (
        <section
          aria-labelledby="portfolio-title"
          className="border-y border-rule bg-[color-mix(in_oklab,var(--rule)_35%,var(--paper))] py-16 lg:py-24"
        >
          <div className="shell grid-12 gap-y-10">
            <div className="col-span-12 lg:col-span-5">
              <h2 id="portfolio-title" className="heading max-w-[14ch]">
                What that looks like as a portfolio
              </h2>
              <p className="mb-6 mt-5 max-w-[44ch] text-quiet">
                What we hold now, grouped by the kind of risk it carries. Short volatility positions gain
                while markets stay calm, and can lose a lot in a few days when they don’t.
              </p>
              <DataNote
                groups={{ portfolio: ['allocation'] }}
              />
            </div>
            <div className="col-span-12 lg:col-span-7">
              <Allocation items={allocation} level="h3" framed />
            </div>
          </div>
        </section>
      )}

      <section aria-labelledby="risk-approach-title" className={`shell grid-12 gap-y-10 ${allocation ? 'py-20 lg:py-28' : 'pb-20 lg:pb-28'}`}>
        <div className="col-span-12 lg:col-span-4">
          <Tag tone="loss" className="py-0.5">
            <svg viewBox="0 0 16 16" aria-hidden="true" className="size-3.5" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M8 2.2 14.5 13.5h-13zM8 6.5v3.2M8 11.6v.1" />
            </svg>
            Risk disclosure
          </Tag>
          <h2 id="risk-approach-title" className="heading mt-4 max-w-[12ch]">
            Where this can go wrong
          </h2>
          <p className="mt-5 max-w-[38ch] text-quiet">
            Holding for the long run lowers some risks and leaves others exactly where they were.
          </p>
        </div>
        <div className="col-span-12 lg:col-span-8">
          <RiskCards />
        </div>
      </section>

      <InvestBand />
    </>
  )
}
