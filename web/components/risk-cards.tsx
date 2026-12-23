import type { ReactNode } from 'react'
import { SiteLink } from './site-link'
import { Tag } from './tag'

type Risk = {
  title: string
  body: string
  link?: { label: string; href: string }
  /** Path data for a 20 by 20 line icon. */
  icon: string
  footer: ReactNode
}

const risks: Risk[] = [
  {
    title: 'Leverage works both ways',
    body: 'CFDs are leveraged. A small move against a position can take a much larger share of the money behind it.',
    icon: 'M6.5 12V3.5M3.5 6.5l3-3 3 3M13.5 8v8.5M10.5 13.5l3 3 3-3',
    footer: (
      <FooterRow label="Magnified downside">
        <span aria-hidden="true" className="flex gap-1">
          <span className="h-1.5 w-3 rounded-full bg-forest" />
          <span className="h-1.5 w-12 rounded-full bg-[var(--series-2)]" />
        </span>
      </FooterRow>
    ),
  },
  {
    title: 'Waiting has a price',
    body: 'Overnight fees and contract rolls add up on positions held for months, and can cost more than a correct call earns.',
    link: { label: 'How that works in natural gas', href: '/blog/shorting-natural-gas' },
    icon: 'M2.5 6l5 5 3-3 6.5 6.5M17 10v4.5h-4.5',
    footer: (
      <svg viewBox="0 0 200 24" aria-hidden="true" className="mx-auto h-6 w-3/5" fill="none">
        <path d="M2 3C70 4 130 11 198 21" stroke="var(--series-2)" strokeWidth="2.5" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    title: 'Early can mean wrong',
    body: 'Patience does not turn a bad idea into a good one. Some positions we wait on will simply lose.',
    icon: 'M5 3h10M5 17h10M6 3c0 4 8 6 8 14M14 3c0 2-1 3.5-2.3 4.7M6 17c0-2 1-3.5 2.3-4.7M3 3.5l14 13',
    footer: (
      <FooterRow>
        <Tag tone="loss">
          Patience
          {/* Drawn, because the site's font has no "not equal" sign. */}
          <svg viewBox="0 0 10 10" aria-hidden="true" className="size-2.5" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round">
            <path d="M1 3.5h8M1 6.5h8M7 1 3 9" />
          </svg>
          <span className="sr-only"> is not </span>
          certainty
        </Tag>
      </FooterRow>
    ),
  },
  {
    title: 'Your copy is not our account',
    body: 'Timing, fees and minimum position sizes differ, so a copied account can do worse than ours.',
    icon: 'M7 3.5h9.5V13H7zM13.5 13v3.5H3.5V7H7M10 6.5h3.5M10 9.5h3.5',
    footer: (
      <FooterRow label="Execution variance">
        <Tag tone="loss">Spread &amp; timing delta</Tag>
      </FooterRow>
    ),
  },
]

export function RiskCards() {
  return (
    <ul className="grid gap-4 md:grid-cols-2">
      {risks.map((risk) => (
        <li key={risk.title} className="flex flex-col rounded-lg border border-rule bg-leaf p-5 sm:p-6">
          <div className="flex items-start justify-between gap-4">
            <h3 className="font-serif text-[1.375rem] leading-snug">{risk.title}</h3>
            <svg
              viewBox="0 0 20 20"
              aria-hidden="true"
              className="mt-1.5 size-5 shrink-0 text-[var(--series-2)]"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d={risk.icon} />
            </svg>
          </div>
          <p className="mt-2 text-base text-quiet">{risk.body}</p>
          {risk.link && (
            <SiteLink
              href={risk.link.href}
              className="mt-2 inline-flex min-h-9 items-center self-start text-[0.9375rem] font-semibold text-forest underline decoration-1 underline-offset-[0.3em] hover:decoration-2"
            >
              {risk.link.label}
            </SiteLink>
          )}
          <div className="mt-auto pt-6">{risk.footer}</div>
        </li>
      ))}
    </ul>
  )
}

function FooterRow({ label, children }: { label?: string; children: ReactNode }) {
  return (
    <div className="flex min-h-10 flex-wrap items-center justify-between gap-x-4 gap-y-1 border-t border-rule pt-3">
      {label && <span className="text-[0.8125rem] font-semibold">{label}</span>}
      {children}
    </div>
  )
}
