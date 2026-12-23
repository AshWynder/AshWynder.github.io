/** Marks invented content, such as the entries in data/journal.ts. */
export function SampleNote({ children = 'Illustrative sample data' }: { children?: string }) {
  return (
    <p className="inline-block border-l-2 border-forest pl-2.5 text-[0.8125rem] leading-snug text-quiet">
      {children}
    </p>
  )
}
