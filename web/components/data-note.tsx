import { asOf } from '@/data/performance'
import { formatDate } from '@/lib/format'
import type { GroupName } from '@/lib/record-check'

type DataNoteProps = {
  /** The groups shown nearby, each with the words a reader would know it by. */
  groups: Partial<Record<GroupName, string[]>>
}

const list = (words: string[]) => new Intl.ListFormat('en-GB').format(words)

/** Says where the figures beside it come from and how recent they are. */
export function DataNote({ groups }: DataNoteProps) {
  const byDate = new Map<string, string[]>()
  for (const name of Object.keys(groups) as GroupName[]) {
    const date = asOf[name]
    if (date) byDate.set(date, [...(byDate.get(date) ?? []), ...(groups[name] ?? [])])
  }
  const dates = [...byDate]
  return (
    <p className="inline-block border-l-2 border-forest pl-2.5 text-[0.8125rem] leading-snug text-quiet">
      From our eToro profile
      {dates.length === 1
        ? `, as of ${formatDate(dates[0][0])}`
        : `: ${dates.map(([date, words]) => `${list(words)} as of ${formatDate(date)}`).join('; ')}`}
    </p>
  )
}
