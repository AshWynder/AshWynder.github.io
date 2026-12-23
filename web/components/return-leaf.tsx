import type { CSSProperties } from 'react'
import { allMonths as months } from '@/lib/performance'

/**
 * The signature drawing: one pair of veins per month, oldest at the stem.
 * Gains ink the right-hand vein and losses the left, in proportion to size.
 */

type Point = [x: number, y: number]

// Percent; a month this large inks its whole vein. Set so that only about one month in
// ten is cut short, because one huge month would otherwise shrink all the others.
const sizes = months.map(Math.abs).sort((a, b) => a - b)
const FULL_VEIN = Math.max(4.5, sizes[Math.floor(sizes.length * 0.9)])
// Veins get thinner as the record gets longer, so neighbours never touch.
const VEIN_WIDTH = Math.min(5, 270 / months.length)
const STEM: Point = [214, 672]
const TIP: Point = [330, 24]

const fixed = (n: number) => n.toFixed(1)

/** Point on the gently bowed midrib. t runs from stem (0) to tip (1). */
function midrib(t: number): Point {
  const bow = Math.sin(Math.PI * t) * -26
  return [STEM[0] + (TIP[0] - STEM[0]) * t + bow, STEM[1] + (TIP[1] - STEM[1]) * t]
}

/** Half-width of the leaf at t, fullest just below the middle. */
function halfWidth(t: number): number {
  const clamped = Math.min(Math.max(t, 0), 1)
  return 204 * Math.sin(Math.PI * clamped ** 0.82) ** 1.05
}

function edge(t: number, side: 1 | -1): Point {
  const [x, y] = midrib(t)
  const w = halfWidth(t) * side
  // Perpendicular to the stem-to-tip axis, so the leaf leans as one piece.
  return [x + w * 0.985, y + w * 0.17]
}

function vein(t: number, side: 1 | -1): string {
  const start = midrib(t)
  const end = edge(t + (1 - t) * 0.2, side)
  const control: Point = [start[0] + (end[0] - start[0]) * 0.55, start[1] + (end[1] - start[1]) * 0.24]
  return `M${start.map(fixed)}Q${control.map(fixed)} ${end.map(fixed)}`
}

function outline(): string {
  const steps = Array.from({ length: 81 }, (_, i) => (i / 80) ** 1.5)
  const right = steps.map((t) => edge(t, 1))
  const left = steps.map((t) => edge(t, -1)).reverse()
  return `M${[...right, ...left].map((p) => p.map(fixed).join()).join('L')}Z`
}

export function ReturnLeaf({ className }: { className?: string }) {
  const losses = months.filter((value) => value < 0).length
  const position = (index: number) => 0.075 + (index / (months.length - 1)) * 0.8
  const rib = Array.from({ length: 21 }, (_, i) => midrib(-0.05 + (i / 20) * 1.05).map(fixed).join()).join('L')

  return (
    <svg
      viewBox="0 0 480 715"
      className={className}
      role="img"
      aria-label={`A leaf drawn from ${months.length} months of returns: ${months.length - losses} gains inked on the right, ${losses} losses on the left.`}
      fill="none"
    >
      <path d={outline()} stroke="var(--sage)" strokeWidth="1" strokeLinejoin="round" />
      {months.map((value, index) => {
        const t = position(index)
        const side = value < 0 ? -1 : 1
        const style = {
          '--ink-length': Math.min(Math.abs(value) / FULL_VEIN, 1).toFixed(3),
          '--order': Math.round((index / months.length) * 35),
        } as CSSProperties
        return (
          <g key={index}>
            <path d={vein(t, 1)} stroke="var(--sage)" strokeWidth="0.75" opacity="0.75" />
            <path d={vein(t, -1)} stroke="var(--sage)" strokeWidth="0.75" opacity="0.75" />
            <path
              d={vein(t, side)}
              pathLength={1}
              className="vein"
              style={style}
              stroke={value < 0 ? 'var(--loss)' : 'var(--gain)'}
              strokeWidth={VEIN_WIDTH.toFixed(1)}
            />
          </g>
        )
      })}
      <path d={`M${rib}`} stroke="var(--forest)" strokeWidth="2" strokeLinecap="round" />
    </svg>
  )
}
