import type { ReactNode } from 'react'

type PageHeaderProps = {
  eyebrow?: string
  title: string
  intro: ReactNode
  /** Sits under the intro, for a note on where the figures come from. */
  note?: ReactNode
}

/** Masthead for inner pages: a wide headline, with the introduction set low beside it. */
export function PageHeader({ eyebrow, title, intro, note }: PageHeaderProps) {
  return (
    <header className="shell">
      <div className="grid-12 gap-y-8 border-b border-ink pb-10 pt-12 sm:pt-16 lg:pb-14 lg:pt-24">
        <div className="col-span-12 lg:col-span-8">
          {eyebrow && <p className="mb-4 text-quiet">{eyebrow}</p>}
          <h1 className="display max-w-[13ch]">{title}</h1>
        </div>
        <div className="col-span-12 self-end lg:col-span-4">
          <p className="max-w-[46ch] text-lg leading-relaxed text-quiet">{intro}</p>
          {note && <div className="mt-6">{note}</div>}
        </div>
      </div>
    </header>
  )
}
