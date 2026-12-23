import { legalNotes } from '@/data/site'

/** The site's risk wording for pages that do not end in the invest band. */
export function RiskNote() {
  return (
    <section aria-labelledby="risk-title" className="border-t border-rule bg-leaf">
      <div className="shell grid-12 gap-y-6 py-12 lg:py-16">
        <h2 id="risk-title" className="col-span-12 font-serif text-2xl leading-snug lg:col-span-3">
          Before you copy anyone
        </h2>
        <ul className="col-span-12 grid gap-x-8 gap-y-4 text-[0.9375rem] text-quiet md:grid-cols-3 lg:col-span-9">
          {legalNotes.map((note) => (
            <li key={note} className="border-t border-rule pt-3">
              {note}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
