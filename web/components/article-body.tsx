import { Fragment, type ReactNode } from 'react'
import type { Block, RichText } from '@/data/articles'
import { headingId } from '@/lib/articles'
import { SiteLink } from './site-link'

/** Renders an article's typed blocks. Text keeps to a reading measure; figures and tables run wider. */
export function ArticleBody({ blocks }: { blocks: Block[] }) {
  return (
    <div className="text-[1.125rem] leading-[1.7]">
      {blocks.map((block, index) => (
        <ArticleBlock key={index} block={block} />
      ))}
    </div>
  )
}

function ArticleBlock({ block }: { block: Block }) {
  switch (block.type) {
    case 'paragraph':
      return (
        <p className="mt-6 max-w-[60ch] first:mt-0">
          <Rich text={block.text} />
        </p>
      )

    case 'heading':
      return block.level === 2 ? (
        <h2
          id={headingId(block.text)}
          className="mt-16 max-w-[28ch] font-display text-[clamp(1.875rem,3vw,2.625rem)] leading-[1.12] tracking-[-0.01em] first:mt-0"
        >
          {block.text}
        </h2>
      ) : (
        <h3 id={headingId(block.text)} className="mt-12 max-w-[32ch] font-serif text-2xl leading-snug">
          {block.text}
        </h3>
      )

    case 'list': {
      const List = block.ordered ? 'ol' : 'ul'
      return (
        <List
          className={`mt-6 max-w-[60ch] space-y-3 pl-6 marker:text-quiet ${block.ordered ? 'list-decimal marker:tabular-nums' : 'list-[square]'}`}
        >
          {block.items.map((item, index) => (
            <li key={index} className="pl-2">
              <Rich text={item} />
            </li>
          ))}
        </List>
      )
    }

    case 'quote':
      return (
        <blockquote className="my-10 max-w-[48rem] border-y border-ink py-8 font-serif text-[clamp(1.5rem,2.6vw,2rem)] leading-[1.35]">
          <p>{block.text}</p>
        </blockquote>
      )

    case 'figure':
      return (
        <figure className="my-12 max-w-[52rem] first:mt-0">
          {block.kind === 'photo' ? (
            <div className="bg-leaf">
              <Picture block={block} className="photo" />
            </div>
          ) : (
            <div className="border border-rule bg-white p-3 sm:p-6">
              <Picture block={block} className="mx-auto" />
            </div>
          )}
          {block.caption && (
            <figcaption className="mt-4 flex flex-wrap justify-between gap-x-8 gap-y-1 text-sm leading-normal text-quiet">
              <span className="max-w-[72ch]">
                <Rich text={block.caption} />
              </span>
              <a href={block.src} target="_blank" className="link shrink-0">
                Full size<span className="sr-only"> image (opens in a new tab)</span>
              </a>
            </figcaption>
          )}
        </figure>
      )

    case 'table':
      return (
        <figure className="my-10 max-w-[52rem]">
          {/* Focusable, so the table can be scrolled from the keyboard on small screens. */}
          <div role="region" aria-label={block.caption} tabIndex={0} className="overflow-x-auto">
            <table className="w-full min-w-[34rem] text-[0.9375rem] leading-normal">
              <thead>
                <tr className="border-b border-ink align-bottom">
                  {block.columns.map((column) => (
                    <th
                      key={column.label}
                      scope="col"
                      className={`pb-3 font-semibold not-last:pr-6 ${column.numeric ? 'text-right' : 'text-left'}`}
                    >
                      {column.label}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {block.rows.map((row) => (
                  <tr key={row[0]} className="border-b border-rule">
                    {row.map((cell, index) => {
                      const Cell = index === 0 ? 'th' : 'td'
                      return (
                        <Cell
                          key={index}
                          scope={index === 0 ? 'row' : undefined}
                          className={`py-3 tabular-nums not-last:pr-6 ${index === 0 ? 'font-semibold' : ''} ${block.columns[index].numeric ? 'text-right' : 'text-left'}`}
                        >
                          {cell}
                        </Cell>
                      )
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <figcaption className="mt-4 text-sm leading-normal text-quiet">{block.caption}</figcaption>
        </figure>
      )
  }
}

function Picture({ block, className }: { block: Extract<Block, { type: 'figure' }>; className: string }) {
  return (
    <img
      src={block.src}
      width={block.width}
      height={block.height}
      alt={block.alt}
      // The one photo opens its article; charts come further down.
      loading={block.kind === 'photo' ? 'eager' : 'lazy'}
      decoding="async"
      className={`block h-auto max-w-full ${className}`}
    />
  )
}

function Rich({ text }: { text: RichText }): ReactNode {
  if (typeof text === 'string') return text
  return text.map((part, index) => {
    if (typeof part === 'string') return <Fragment key={index}>{part}</Fragment>
    if ('strong' in part) {
      return (
        <strong key={index} className="font-semibold">
          {part.strong}
        </strong>
      )
    }
    return (
      <SiteLink key={index} href={part.href} className="link">
        {part.text}
      </SiteLink>
    )
  })
}
