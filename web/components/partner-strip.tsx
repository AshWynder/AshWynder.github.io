import { partnerRiskWarning, plus500 } from '@/data/site'
import { ButtonLink } from './button-link'

/** A disclosed note about an affiliate partner. Homepage only, and always quieter than the eToro links. */
export function PartnerStrip() {
  const risk = partnerRiskWarning(plus500)

  return (
    <section aria-labelledby="partner-title" className="shell pb-20 lg:pb-32">
      <div className="grid-12 gap-y-10 border-t border-ink pt-10 lg:pt-14">
        <div className="col-span-12 lg:col-span-5">
          <p className="text-[0.9375rem] text-quiet">{plus500.label}</p>
          <h2 id="partner-title" className="heading mt-3 max-w-[16ch]">
            {plus500.heading}
          </h2>
          <p className="mt-6 max-w-[46ch] text-quiet">{plus500.body}</p>
        </div>
        <div className="col-span-12 lg:col-span-6 lg:col-start-7">
          <p className="max-w-[64ch] text-[0.9375rem] text-quiet">{plus500.disclosure}</p>
          <p className="mt-5 max-w-[64ch] border border-rule bg-leaf px-4 py-4 text-[0.9375rem] leading-relaxed text-quiet">
            {risk.before}
            <strong className="font-semibold text-ink">{risk.emphasis}</strong>
            {risk.after}
          </p>
          <p className="mt-3 max-w-[64ch] text-[0.9375rem] text-quiet">{plus500.regulator}</p>
          <ButtonLink href={plus500.url} variant="outline" affiliate className="mt-8">
            {plus500.cta}
          </ButtonLink>
        </div>
      </div>
    </section>
  )
}
