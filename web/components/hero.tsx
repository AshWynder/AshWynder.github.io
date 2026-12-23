import { riskWarning, site } from '@/data/site'
import { ButtonLink } from './button-link'
import { ReturnLeaf } from './return-leaf'
import { SiteLink } from './site-link'

export function Hero() {
  return (
    <section aria-labelledby="hero-title" className="shell">
      <div className="grid-12 items-center gap-y-12 pb-14 pt-12 sm:pt-16 lg:pb-20 lg:pt-8">
        <div className="col-span-12 lg:col-span-7">
          <h1 id="hero-title" className="display max-w-[11ch]">
            Patient capital, traded in the open
          </h1>
          <p className="mt-8 max-w-[50ch] text-lg leading-relaxed text-quiet lg:text-xl lg:leading-relaxed">
            Midori Capital is a small trading office in London. We publish our
            positions, our reasoning and our losing months, and anyone can follow along on eToro.
          </p>
          <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">
            <ButtonLink href={site.etoro}>View us on eToro</ButtonLink>
            <SiteLink href="/performance" className="link inline-flex min-h-11 items-center font-semibold">
              Read the record
            </SiteLink>
          </div>
          <p className="mt-8 max-w-[52ch] text-sm text-quiet">{riskWarning}</p>
        </div>

        <figure className="col-span-12 mx-auto w-full max-w-[21rem] sm:max-w-sm lg:col-span-5 lg:max-w-none">
          <ReturnLeaf className="mx-auto h-auto w-full lg:h-[min(36rem,60svh)]" />
          <figcaption className="mx-auto mt-4 max-w-[44ch] text-sm leading-normal text-quiet">
            Each pair of veins is a month, oldest at the stem. Gains ink the right side, losses the
            left.
          </figcaption>
        </figure>
      </div>
    </section>
  )
}
