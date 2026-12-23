import Link from 'next/link'
import type { ComponentPropsWithoutRef } from 'react'

type SiteLinkProps = ComponentPropsWithoutRef<'a'> & { href: string }

/** One link for every case: client navigation inside the site, a new tab outside it. */
export function SiteLink({ href, children, ...props }: SiteLinkProps) {
  if (href.startsWith('/')) {
    return (
      <Link href={href} {...props}>
        {children}
      </Link>
    )
  }
  if (/^https?:/.test(href)) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" {...props}>
        {children}
        <span className="sr-only"> (opens in a new tab)</span>
      </a>
    )
  }
  return (
    <a href={href} {...props}>
      {children}
    </a>
  )
}
