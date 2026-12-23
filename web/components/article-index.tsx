'use client'

import { useState } from 'react'
import type { ArticleSummary, Tag } from '@/data/articles'
import { formatDate } from '@/lib/format'
import { InsightFigure } from './insight-figure'
import { SiteLink } from './site-link'

/** The contents page: a lead article, then hairline rows, narrowed by one tag at a time. */
export function ArticleIndex({ articles }: { articles: ArticleSummary[] }) {
  const [tag, setTag] = useState<Tag | null>(null)

  const counts = new Map<Tag, number>()
  for (const article of articles) {
    for (const name of article.tags) counts.set(name, (counts.get(name) ?? 0) + 1)
  }
  const shown = tag ? articles.filter((article) => article.tags.includes(tag)) : articles
  const [lead, ...rest] = shown

  return (
    <div className="shell pb-20 lg:pb-32">
      <div role="group" aria-label="Filter articles by tag" className="-mx-3 flex flex-wrap gap-x-1 py-5">
        <Filter label="All" count={articles.length} pressed={tag === null} onClick={() => setTag(null)} />
        {[...counts].map(([name, count]) => (
          <Filter key={name} label={name} count={count} pressed={tag === name} onClick={() => setTag(name)} />
        ))}
      </div>
      <p role="status" className="sr-only">
        {tag && `Showing ${shown.length} of ${articles.length} articles, tagged ${tag}`}
      </p>

      {lead ? (
        <>
          <Lead article={lead} />
          {rest.length > 0 && (
            <ul className="border-b border-rule">
              {rest.map((article) => (
                <li key={article.slug} className="border-t border-rule">
                  <Row article={article} />
                </li>
              ))}
            </ul>
          )}
        </>
      ) : (
        <div className="border-t border-rule py-16">
          <p className="font-serif text-2xl">Nothing under this tag yet.</p>
          <button type="button" onClick={() => setTag(null)} className="link mt-4 min-h-11 font-semibold">
            Show all articles
          </button>
        </div>
      )}
    </div>
  )
}

type FilterProps = { label: string; count: number; pressed: boolean; onClick: () => void }

function Filter({ label, count, pressed, onClick }: FilterProps) {
  return (
    <button
      type="button"
      aria-pressed={pressed}
      onClick={onClick}
      className="group min-h-11 rounded-[2px] px-3 text-[0.9375rem] text-quiet transition-colors hover:text-ink aria-pressed:font-semibold aria-pressed:text-ink"
    >
      <span className="border-b-2 border-transparent pb-1 group-aria-pressed:border-forest">
        {label}
      </span>{' '}
      <span className="font-normal tabular-nums text-quiet">
        {count}
        <span className="sr-only"> {count === 1 ? 'article' : 'articles'}</span>
      </span>
    </button>
  )
}

function Meta({ article }: { article: ArticleSummary }) {
  return (
    <p className="text-sm text-quiet">
      <time dateTime={article.date}>{formatDate(article.date)}</time>, {article.tags.join(', ')}
    </p>
  )
}

function Lead({ article }: { article: ArticleSummary }) {
  return (
    <article className="group relative grid-12 gap-y-8 border-t border-rule pb-14 pt-8 lg:pb-20 lg:pt-10">
      <div className="col-span-12 border-b border-rule bg-leaf p-6 transition-colors group-hover:border-forest sm:p-10 lg:order-2 lg:col-span-7">
        <InsightFigure kind={article.drawing} />
      </div>
      <div className="col-span-12 flex flex-col lg:col-span-5 lg:pr-4">
        <Meta article={article} />
        <h2 className="mt-4 font-display text-[clamp(2.5rem,5vw,4.5rem)] leading-[1.02] tracking-[-0.018em]">
          <SiteLink href={`/blog/${article.slug}`} className="card-link">
            {article.title}
          </SiteLink>
        </h2>
        <p className="mt-6 max-w-[42ch] text-lg leading-relaxed text-quiet">{article.excerpt}</p>
        <p className="mt-6 text-sm text-quiet lg:mt-auto lg:pt-6">{article.minutes} minute read</p>
      </div>
    </article>
  )
}

function Row({ article }: { article: ArticleSummary }) {
  return (
    <article className="group relative grid-12 items-start gap-y-3 py-8 lg:py-10">
      <div className="col-span-12 md:col-span-3">
        <Meta article={article} />
        <p className="mt-1 hidden text-sm text-quiet md:block">{article.minutes} minute read</p>
      </div>
      <div className="col-span-8 md:col-span-6">
        <h2 className="font-serif text-[clamp(1.375rem,2.4vw,1.875rem)] leading-[1.25]">
          <SiteLink href={`/blog/${article.slug}`} className="card-link">
            {article.title}
          </SiteLink>
        </h2>
        <p className="mt-3 max-w-[52ch] text-quiet">{article.excerpt}</p>
      </div>
      <div className="col-span-4 bg-leaf p-2 sm:p-4 md:col-span-3">
        <InsightFigure kind={article.drawing} />
      </div>
    </article>
  )
}
