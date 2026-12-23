import type { Metadata } from 'next'
import { ArticleIndex } from '@/components/article-index'
import { InvestBand } from '@/components/invest-band'
import { PageHeader } from '@/components/page-header'
import { summaries } from '@/lib/articles'

export const metadata: Metadata = {
  title: 'Insights',
  description:
    'Articles on holding periods, dividend stocks, public short-interest data and what shorting natural gas taught us.',
  alternates: { canonical: '/blog' },
}

export default function BlogPage() {
  return (
    <>
      <PageHeader
        eyebrow="Insights"
        title="Questions we took to the data"
        intro="We write when a question is worth the work of answering it, and link to the sources so you can check the answer."
      />
      <ArticleIndex articles={summaries} />
      <InvestBand />
    </>
  )
}
