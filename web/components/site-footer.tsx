import { navigation, site } from '@/data/site'
import { NewsletterForm } from './newsletter-form'
import { SiteLink } from './site-link'

const elsewhere = [
  { label: 'LinkedIn', href: site.linkedin },
  { label: 'GitHub', href: site.github },
  { label: 'Email', href: `mailto:${site.email}` },
]

export function SiteFooter() {
  return (
    <footer>
      <section aria-labelledby="newsletter-title" className="shell grid-12 gap-y-8 py-20 lg:py-24">
        <div className="col-span-12 lg:col-span-6">
          <h2 id="newsletter-title" className="heading">
            Hear from us occasionally
          </h2>
          <p className="mt-5 max-w-[44ch] text-quiet">
            New articles and the tools we build at MidoriLabs, sent when there is something worth
            reading.
          </p>
        </div>
        <div className="col-span-12 lg:col-span-5 lg:col-start-8 lg:pt-3">
          <NewsletterForm />
        </div>
      </section>

      <div className="border-t border-rule bg-[color-mix(in_oklab,var(--rule)_35%,var(--paper))]">
        <div className="shell flex flex-col gap-x-16 gap-y-8 py-10 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="font-serif text-[1.1875rem] leading-snug">{site.name}</p>
            <p className="mt-2 max-w-[80ch] text-sm text-quiet">
              Midori Capital, London. Nothing on this site is investment advice. CFDs are complex
              instruments, and your capital is at risk. Some links on this site are affiliate links; we
              may earn a commission if you open an account through them, at no extra cost to you.
            </p>
          </div>
          <div className="shrink-0 text-[0.9375rem]">
            <FooterLinks label="Footer" links={navigation} />
            <FooterLinks label="Elsewhere" links={elsewhere} />
          </div>
        </div>
      </div>
    </footer>
  )
}

function FooterLinks({ label, links }: { label: string; links: { label: string; href: string }[] }) {
  return (
    <nav aria-label={label}>
      <ul className="flex flex-wrap gap-x-6 lg:justify-end">
        {links.map((link) => (
          <li key={link.href}>
            <SiteLink href={link.href} className="flex min-h-9 items-center text-quiet transition-colors hover:text-ink hover:underline hover:underline-offset-4">
              {link.label}
            </SiteLink>
          </li>
        ))}
      </ul>
    </nav>
  )
}
