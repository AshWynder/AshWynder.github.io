import { updates } from '@/data/journal'
import { SampleNote } from './sample-note'
import { UpdateEntry } from './update-entry'

export function Updates() {
  const [lead, ...rest] = updates

  return (
    <section id="updates" aria-labelledby="updates-title" className="shell py-20 lg:py-32">
      <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-6 border-b border-rule pb-5">
        <h2 id="updates-title" className="heading">
          Notes to the people who copy us
        </h2>
        <SampleNote>Sample updates</SampleNote>
      </div>
      <div className="mt-8 grid gap-y-10 lg:grid-cols-2">
        <div className="lg:border-r lg:border-rule lg:pr-8">
          <UpdateEntry update={lead} lead />
        </div>
        <div className="flex flex-col gap-6 lg:pl-8">
          {rest.map((update) => (
            <UpdateEntry key={update.title} update={update} />
          ))}
        </div>
      </div>
    </section>
  )
}
