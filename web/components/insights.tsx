import { summaries } from '@/lib/articles'
import { formatDate } from '@/lib/format'
import { InsightFigure } from './insight-figure'
import { SiteLink } from './site-link'

export function Insights() {
  return (
    <section aria-labelledby="insights-title" className="shell pb-20 lg:pb-32">
      <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-4 border-t border-ink pt-10 lg:pt-14">
        <h2 id="insights-title" className="heading max-w-[20ch]">
          Questions we took to the data
        </h2>
        <SiteLink href="/blog" className="link inline-flex min-h-11 items-center font-semibold">
          All insights
        </SiteLink>
      </div>
      <ul className="mt-12 grid gap-x-8 gap-y-14 md:grid-cols-3">
        {summaries.slice(0, 3).map((article) => (
          <li key={article.slug}>
            <article className="group relative">
              <div className="border-b border-rule bg-leaf p-5 transition-colors group-hover:border-forest">
                <InsightFigure kind={article.drawing} />
              </div>
              <p className="mt-5 text-sm text-quiet">
                <time dateTime={article.date}>{formatDate(article.date)}</time>, {article.tags.join(', ')}
              </p>
              <h3 className="mt-2 font-serif text-2xl leading-snug">
                <SiteLink href={`/blog/${article.slug}`} className="card-link">
                  {article.title}
                </SiteLink>
              </h3>
              <p className="mt-3 text-quiet">{article.excerpt}</p>
            </article>
          </li>
        ))}
      </ul>
    </section>
  )
}
