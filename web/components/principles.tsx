import { principles } from '@/data/site'
import { SiteLink } from './site-link'

/** Homepage summary. The full text of each habit is at /strategy. */
export function Principles() {
  return (
    <section aria-labelledby="strategy-title" className="shell pb-20 lg:pb-32">
      <div className="grid-12 gap-y-10">
        <div className="col-span-12 lg:col-span-4">
          <h2 id="strategy-title" className="heading">
            Four habits, kept for years
          </h2>
          <p className="mt-6 max-w-[38ch] text-quiet">
            These habits decide most of our trades. None of them guarantees a profit.
          </p>
          <SiteLink href="/strategy" className="link mt-6 inline-flex min-h-11 items-center font-semibold">
            Read the strategy
          </SiteLink>
        </div>
        <ul className="col-span-12 border-b border-rule lg:col-span-8">
          {principles.map((principle) => (
            <li
              key={principle.title}
              className="grid gap-x-8 gap-y-1 border-t border-rule py-5 md:grid-cols-[minmax(0,3fr)_minmax(0,5fr)] md:items-baseline lg:py-6"
            >
              <h3 className="font-serif text-2xl leading-snug">{principle.title}</h3>
              <p className="max-w-[58ch] text-quiet">{principle.practice}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
