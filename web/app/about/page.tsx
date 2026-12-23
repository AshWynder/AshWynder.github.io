import type { Metadata } from 'next'
import { InvestBand } from '@/components/invest-band'
import { PageHeader } from '@/components/page-header'
import { SiteLink } from '@/components/site-link'
import { site } from '@/data/site'
import { team } from '@/data/team'

export const metadata: Metadata = {
  title: 'About',
  description:
    'We are software engineers and entrepreneurs who set out to understand the stock market. Who we are, what we are after and who runs the account.',
  alternates: { canonical: '/about' },
}

export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="About"
        title="Engineers, trading our own money"
        intro="Midori Capital is a small trading office in London. We research in public, build our own tools and write down what we learn."
      />

      <section aria-labelledby="who-title" className="shell grid-12 gap-y-6 py-16 lg:py-28">
        <h2 id="who-title" className="col-span-12 text-lg font-semibold lg:col-span-3 lg:pt-2.5">
          Who we are
        </h2>
        <p className="col-span-12 max-w-[30ch] font-serif text-[clamp(1.625rem,3.2vw,2.625rem)] leading-[1.3] lg:col-span-9">
          We are a group of software engineers and entrepreneurs that are determined to understand
          the stock market and put our monies to work.
        </p>
      </section>

      <section aria-labelledby="goals-title" className="border-y border-rule bg-leaf py-16 lg:py-28">
        <div className="shell grid-12 gap-y-12">
          <div className="col-span-12 lg:col-span-3">
            <h2 id="goals-title" className="text-lg font-semibold">
              Our goals
            </h2>
            <p className="mt-1 text-quiet">(apart from making money)</p>
          </div>

          <div className="col-span-12 lg:col-span-9">
            <div className="grid gap-x-8 gap-y-5 border-t border-ink pb-14 pt-6 md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] lg:pb-20">
              <h3 className="heading">Share our journey</h3>
              <div className="max-w-[58ch] space-y-5 md:pt-2">
                <p>
                  Investing is difficult, risky and stressful! We don’t believe there are shortcuts
                  and finding opportunities is hard work. We’d like to maximize our return on
                  investment by sharing our findings and make the stock market more approachable.
                </p>
                <p>
                  And to top it off the internet is full of overnight millionaires and
                  “fin-fluencers” that sell “simple strategies to make money”. But do they really
                  work? Or are we just{' '}
                  <SiteLink
                    href="https://www.amazon.co.uk/Fooled-Randomness-Hidden-Chance-Markets/dp/0141031484"
                    className="link"
                  >
                    fooled by randomness
                  </SiteLink>
                  ?
                </p>
                <p>
                  We would like to share our journey, research and hope this will bring you some
                  value.
                </p>
                <p>
                  <SiteLink href="/blog" className="link font-semibold">
                    Read our insights
                  </SiteLink>
                </p>
              </div>
            </div>

            <div className="grid gap-x-8 gap-y-5 border-t border-ink pt-6 md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
              <h3 className="heading">Build tools</h3>
              <div className="max-w-[58ch] space-y-5 md:pt-2">
                <p>
                  Collecting market data, crunching numbers and compiling findings into actionable
                  information is very laborious. As engineers by trade we’d like to streamline this
                  process by creating bespoke software to make faster and better decisions.
                </p>
                <p>
                  Interested or got ideas?{' '}
                  <SiteLink href={`mailto:${site.email}`} className="link">
                    Reach out to us
                  </SiteLink>{' '}
                  and maybe we can create something together!
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="team-title" className="shell py-20 lg:py-32">
        <h2 id="team-title" className="heading">
          The team
        </h2>
        <ul className="mt-10 border-b border-rule lg:mt-14">
          {team.map((person) => (
            <li key={person.name} className="grid-12 gap-y-6 border-t border-ink py-8 not-first:border-rule lg:py-10">
              <div className="col-span-12 sm:col-span-4 lg:col-span-3">
                <div className="w-40 border border-rule bg-leaf p-1.5 sm:w-full sm:max-w-[200px]">
                  <img
                    src={person.photo.src}
                    width={person.photo.width}
                    height={person.photo.height}
                    alt={`Portrait of ${person.name}`}
                    loading="lazy"
                    decoding="async"
                    className="photo block aspect-square w-full object-cover"
                  />
                </div>
              </div>
              <div className="col-span-12 grid content-start gap-x-8 gap-y-4 sm:col-span-8 lg:col-span-9 lg:grid-cols-[minmax(0,4fr)_minmax(0,5fr)]">
                <div>
                  <h3 className="font-serif text-[1.75rem] leading-tight">{person.name}</h3>
                  <p className="mt-2 text-quiet">{person.role}</p>
                </div>
                <div>
                  <p className="max-w-[54ch]">{person.bio}</p>
                  <ul aria-label={`${person.name} elsewhere`} className="mt-4 flex flex-wrap gap-x-6">
                    {person.links.map((link) => (
                      <li key={link.href}>
                        <SiteLink href={link.href} className="link inline-flex min-h-11 items-center text-[0.9375rem] font-semibold">
                          {link.label}
                        </SiteLink>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <InvestBand />
    </>
  )
}
