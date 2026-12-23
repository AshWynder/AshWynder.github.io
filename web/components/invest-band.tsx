import type { CSSProperties } from 'react'
import { legalNotes, site } from '@/data/site'
import { ButtonLink } from './button-link'

export function InvestBand() {
  return (
    <section
      aria-labelledby="invest-title"
      className="bg-[#174a33] text-[#f5f2ea]"
      style={{ '--focus': '#f5f2ea' } as CSSProperties}
    >
      <div className="shell grid-12 gap-y-12 py-20 lg:py-28">
        <div className="col-span-12 lg:col-span-7">
          <h2 id="invest-title" className="heading">
            Invest with us on eToro
          </h2>
          <p className="mt-6 max-w-[46ch] text-lg text-[#d5e0d6]">
            We are not a black-box hedge fund. Track and copy our trades in real time, and stop
            whenever you like.
          </p>
          <ButtonLink href={site.etoro} variant="inverse" className="mt-10">
            View us on eToro
          </ButtonLink>
        </div>
        <div className="col-span-12 lg:col-span-4 lg:col-start-9">
          <h3 className="font-semibold">Before you copy anyone</h3>
          <ul className="mt-4 space-y-3 text-[0.9375rem] text-[#d5e0d6]">
            {legalNotes.map((note) => (
              <li key={note} className="border-t border-[#3f6d56] pt-3">
                {note}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
