import type { ReactNode } from 'react'

type TagProps = {
  tone: 'gain' | 'loss' | 'neutral'
  /** Slightly rounded corners instead of round ends. */
  square?: boolean
  children: ReactNode
  className?: string
}

/** A small tinted label: green for `gain`, brass for `loss`. */
export function Tag({ tone, square = false, children, className = '' }: TagProps) {
  const style =
    tone === 'neutral'
      ? { background: 'color-mix(in oklab, var(--rule) 55%, var(--leaf))', color: 'var(--ink)' }
      : {
          background: `color-mix(in oklab, var(--${tone}) 13%, var(--leaf))`,
          color: `color-mix(in oklab, var(--${tone}) 62%, var(--ink))`,
        }
  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2 text-[0.8125rem] font-semibold leading-normal ${square ? 'rounded-[4px]' : 'rounded-full'} ${className}`}
      style={style}
    >
      {children}
    </span>
  )
}
