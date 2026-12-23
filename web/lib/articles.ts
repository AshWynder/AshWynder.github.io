import { type Article, type ArticleSummary, articles, type Block, type RichText } from '@/data/articles'

const WORDS_PER_MINUTE = 220

export function plainText(text: RichText): string {
  if (typeof text === 'string') return text
  return text
    .map((part) => (typeof part === 'string' ? part : 'strong' in part ? part.strong : part.text))
    .join('')
}

function blockText(block: Block): string {
  switch (block.type) {
    case 'paragraph':
      return plainText(block.text)
    case 'heading':
    case 'quote':
      return block.text
    case 'list':
      return block.items.map(plainText).join(' ')
    case 'table':
    case 'figure':
      return ''
  }
}

export function summarise({ body, ...article }: Article): ArticleSummary {
  const words = body.map(blockText).join(' ').split(/\s+/).filter(Boolean).length
  return { ...article, minutes: Math.max(1, Math.round(words / WORDS_PER_MINUTE)) }
}

/** Every article without its body, newest first. */
export const summaries: ArticleSummary[] = articles
  .map(summarise)
  .sort((a, b) => b.date.localeCompare(a.date))

export function findArticle(slug: string): Article | undefined {
  return articles.find((article) => article.slug === slug)
}

/** Fragment id for a heading, e.g. "How can I use this?" becomes "how-can-i-use-this". */
export function headingId(text: string): string {
  return text.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
}
