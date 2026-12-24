import type { ReactNode } from 'react'

/** The look shared by the tables that sit in a card. */
export const tableHead = 'border-b border-rule bg-[color-mix(in_oklab,var(--sage)_14%,transparent)]'
export const lossText = { color: 'color-mix(in oklab, var(--loss) 62%, var(--ink))' }

/** A bordered table with a shaded note along the bottom. */
export function TableFrame({ children, note, className = '' }: { children: ReactNode; note?: ReactNode; className?: string }) {
  return (
    <div
      className={`overflow-hidden rounded-md border border-rule bg-leaf ${className}`}
    >
      {children}
      {note && (
        <p className="bg-[color-mix(in_oklab,var(--sage)_14%,transparent)] px-2.5 py-2.5 text-[0.8125rem] leading-snug text-quiet sm:px-4">
          {note}
        </p>
      )}
    </div>
  )
}
