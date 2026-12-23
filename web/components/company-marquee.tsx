import { companies } from '@/data/companies'

/** A slow row of logos. With reduced motion it becomes a still, wrapped grid (see globals.css). */
export function CompanyMarquee() {
  return (
    <section aria-labelledby="companies-title" className="pb-20 lg:pb-32">
      <div className="shell">
        <h2 id="companies-title" className="text-[0.9375rem] font-semibold">
          Some of the companies we follow
        </h2>
      </div>
      <div className="shell mt-5">
        <div className="marquee-window overflow-hidden border-y border-rule">
          <div className="marquee flex w-max">
            <Logos />
            {/* The same row again, so the loop has no gap. */}
            <Logos copy />
          </div>
        </div>
      </div>
    </section>
  )
}

function Logos({ copy = false }: { copy?: boolean }) {
  return (
    <ul aria-hidden={copy || undefined} className={`marquee-row flex ${copy ? 'marquee-copy' : ''}`}>
      {companies.map((company) => (
        <li key={company.name} className="logo-tile" style={{ background: company.color }}>
          <img
            src={company.logo}
            width={148}
            height={148}
            alt={copy ? '' : company.name}
            title={company.name}
            decoding="async"
            className="mx-auto h-full w-auto max-w-none"
          />
        </li>
      ))}
    </ul>
  )
}
