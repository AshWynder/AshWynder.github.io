import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { ArticleBody } from '@/components/article-body'
import { InsightFigure } from '@/components/insight-figure'
import { RiskNote } from '@/components/risk-note'
import { SiteLink } from '@/components/site-link'
import { articles } from '@/data/articles'
import { findArticle, headingId, summaries, summarise } from '@/lib/articles'
import { formatDate } from '@/lib/format'

type ArticlePageProps = { params: Promise<{ slug: string }> }

export const dynamicParams = false

export function generateStaticParams() {
  return articles.map(({ slug }) => ({ slug }))
}

export async function generateMetadata({ params }: ArticlePageProps): Promise<Metadata> {
  const article = findArticle((await params).slug)
  if (!article) return {}
  const url = `/blog/${article.slug}`
  return {
    title: article.title,
    description: article.excerpt,
    alternates: { canonical: url },
    openGraph: {
      type: 'article',
      title: article.title,
      description: article.excerpt,
      url,
      publishedTime: article.date,
      tags: article.tags,
    },
  }
}

export default async function ArticlePage({ params }: ArticlePageProps) {
  const article = findArticle((await params).slug)
  if (!article) notFound()

  const { minutes } = summarise(article)
  const sections = article.body.flatMap((block) => (block.type === 'heading' && block.level === 2 ? block.text : []))
  const others = summaries.filter(({ slug }) => slug !== article.slug)

  return (
    <>
      <article className="shell">
        <header className="grid-12 items-end gap-y-10 border-b border-ink pb-10 pt-8 lg:pb-14 lg:pt-12">
          <div className="col-span-12 lg:col-span-8">
            <SiteLink href="/blog" className="link inline-flex min-h-11 items-center text-[0.9375rem]">
              All insights
            </SiteLink>
            <h1 className="display mt-8 max-w-[16ch] !text-[clamp(2.625rem,5.6vw,5rem)] !leading-[1.03] lg:mt-14">
              {article.title}
            </h1>
            <p className="mt-6 text-[0.9375rem] text-quiet">
              <time dateTime={article.date}>{formatDate(article.date)}</time>, {article.tags.join(', ')},{' '}
              {minutes} minute read
            </p>
          </div>
          <div className="hidden bg-leaf p-6 lg:col-span-4 lg:block">
            <InsightFigure kind={article.drawing} />
          </div>
        </header>

        <div className="grid-12 gap-y-10 pb-20 pt-10 lg:pb-32 lg:pt-16">
          <nav aria-labelledby="contents-title" className="hidden lg:col-span-3 lg:block">
            <div className="sticky top-28 pr-4 text-[0.9375rem] leading-snug">
              <p id="contents-title" className="font-semibold">
                In this article
              </p>
              <ul className="mt-3">
                {sections.map((section) => (
                  <li key={section} className="border-t border-rule">
                    <a href={`#${headingId(section)}`} className="block py-3 text-quiet transition-colors hover:text-ink">
                      {section}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </nav>
          <div className="col-span-12 lg:col-span-9">
            <p className="mb-12 max-w-[34ch] font-serif text-[clamp(1.375rem,2.4vw,1.875rem)] leading-[1.4]">
              {article.excerpt}
            </p>
            <ArticleBody blocks={article.body} />
          </div>
        </div>
      </article>

      <section aria-labelledby="more-title" className="shell pb-20 lg:pb-28">
        <h2 id="more-title" className="heading">
          More articles
        </h2>
        <ul className="mt-8 border-b border-rule">
          {others.map((other) => (
            <li
              key={other.slug}
              className="group relative grid-12 items-baseline gap-y-1 border-t border-rule py-5 first:border-ink lg:py-6"
            >
              <p className="col-span-12 text-sm text-quiet md:col-span-3">
                <time dateTime={other.date}>{formatDate(other.date)}</time>, {other.tags.join(', ')}
              </p>
              <h3 className="col-span-12 font-serif text-[1.375rem] leading-snug md:col-span-9">
                <SiteLink href={`/blog/${other.slug}`} className="card-link">
                  {other.title}
                </SiteLink>
              </h3>
            </li>
          ))}
        </ul>
      </section>

      <RiskNote />
    </>
  )
}
