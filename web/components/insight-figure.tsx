import type { Drawing } from '@/data/articles'

/** Small schematic drawings, one per article. They illustrate ideas, not data. */
export function InsightFigure({ kind }: { kind: Drawing }) {
  return (
    <svg viewBox="0 0 320 180" className="block h-auto w-full" fill="none" aria-hidden="true">
      {kind === 'range' && <Range />}
      {kind === 'paths' && <Paths />}
      {kind === 'interest' && <Interest />}
      {kind === 'seasons' && <Seasons />}
    </svg>
  )
}

/** The longer the holding period, the narrower the range of outcomes. */
function Range() {
  return (
    <>
      <line x1="0" x2="320" y1="104" y2="104" stroke="var(--sage)" />
      {Array.from({ length: 16 }, (_, i) => {
        const x = 12 + i * 19.7
        const spread = 78 / (1 + i * 0.36)
        const middle = 84
        const top = middle - spread
        const bottom = middle + spread * 1.08
        return (
          <g key={i} strokeWidth="6">
            <line x1={x} x2={x} y1={top.toFixed(1)} y2={Math.min(bottom, 103).toFixed(1)} stroke="var(--gain)" />
            {bottom > 105 && <line x1={x} x2={x} y1="105" y2={bottom.toFixed(1)} stroke="var(--loss)" />}
          </g>
        )
      })}
    </>
  )
}

/** A volatile growth path against a stepped dividend path. */
function Paths() {
  return (
    <>
      <line x1="0" x2="320" y1="168" y2="168" stroke="var(--sage)" />
      <path
        d="M4 150 24 138 40 148 58 112 76 126 94 88 112 108 132 76 150 118 170 130 190 92 208 100 228 52 246 74 264 38 282 58 300 20 316 28"
        stroke="var(--gain)"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      <path
        d="M4 146H44V136H84V126H124V116H164V106H204V96H244V86H284V76H316"
        stroke="var(--ink)"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
    </>
  )
}

/** Short interest building up beneath a price line. */
function Interest() {
  const heights = [22, 26, 24, 31, 38, 36, 47, 58, 66, 84, 96, 74, 40]
  return (
    <>
      <line x1="0" x2="320" y1="168" y2="168" stroke="var(--sage)" />
      {heights.map((height, i) => (
        <rect key={i} x={6 + i * 24} y={168 - height} width="14" height={height} fill="var(--loss)" />
      ))}
      <path
        d="M4 62 30 66 56 60 82 72 108 70 134 78 160 74 186 82 212 80 236 74 256 58 280 22 314 12"
        stroke="var(--ink)"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
    </>
  )
}

/** Gas storage through three years: filled in summer (green), drawn down in winter (brass). */
function Seasons() {
  return (
    <>
      <line x1="0" x2="320" y1="168" y2="168" stroke="var(--sage)" />
      {Array.from({ length: 36 }, (_, month) => {
        const phase = ((month + 1) / 12) * Math.PI * 2
        const height = 84 - 56 * Math.cos(phase) + 8 * Math.sin(phase * 0.5)
        const filling = Math.sin(phase) > 0
        const x = 8 + month * 8.7
        return (
          <line
            key={month}
            x1={x.toFixed(1)}
            x2={x.toFixed(1)}
            y1={(168 - height).toFixed(1)}
            y2="167"
            strokeWidth="4.5"
            stroke={filling ? 'var(--gain)' : 'var(--loss)'}
          />
        )
      })}
    </>
  )
}
