import type { Metadata } from 'next'
import { ButtonLink } from '@/components/button-link'
import { SiteLink } from '@/components/site-link'

export const metadata: Metadata = { title: 'Page not found' }

export default function NotFound() {
  return (
    <div className="shell py-24 lg:py-40">
      <p className="text-quiet">Error 404</p>
      <h1 className="display mt-4 max-w-[14ch]">There is no entry at this address.</h1>
      <p className="mt-8 max-w-[52ch] text-quiet">
        The page may have moved, or the link may be mistyped. You can start again from the homepage,
        or go straight to the record or our articles.
      </p>
      <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">
        <ButtonLink href="/">Go to the homepage</ButtonLink>
        <SiteLink href="/performance" className="link inline-flex min-h-11 items-center font-semibold">
          Read the record
        </SiteLink>
        <SiteLink href="/blog" className="link inline-flex min-h-11 items-center font-semibold">
          Browse insights
        </SiteLink>
      </div>
    </div>
  )
}
