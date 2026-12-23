import { tradesLast12Months } from '@/data/performance'
import type { Trade } from '@/lib/record-check'
import { DataNote } from './data-note'
import { TradeLedger } from './trade-ledger'

export function Trades({ trades }: { trades: Trade[] }) {
  return (
    <section id="trades" aria-labelledby="trades-title" className="shell py-20 lg:py-32">
      <div className="grid-12 gap-y-10">
        <div className="col-span-12 xl:col-span-3">
          <h2 id="trades-title" className="heading">
            Recent trades
          </h2>
          <p className="mb-6 mt-6 max-w-[38ch] text-quiet">
            Our {trades.length} most recently closed trades. We made {tradesLast12Months} trades in the last 12 months. The
            losing ones stay on the list.
          </p>
          <DataNote groups={{ trades: ['trades'] }} />
        </div>
        <div className="col-span-12 xl:col-span-9">
          <TradeLedger trades={trades} />
        </div>
      </div>
    </section>
  )
}
