import type { Metadata } from 'next'
import { CompanyMarquee } from '@/components/company-marquee'
import { Hero } from '@/components/hero'
import { HeroStats } from '@/components/hero-stats'
import { Insights } from '@/components/insights'
import { InvestBand } from '@/components/invest-band'
import { PartnerStrip } from '@/components/partner-strip'
import { Performance } from '@/components/performance'
import { Principles } from '@/components/principles'

export const metadata: Metadata = { alternates: { canonical: '/' } }

export default function HomePage() {
  return (
    <>
      <Hero />
      <HeroStats />
      <CompanyMarquee />
      <Principles />
      <Performance />
      {/* <Updates /> goes here once data/journal.ts holds real notes: its entries are invented. */}
      <Insights />
      <PartnerStrip />
      <InvestBand />
    </>
  )
}
