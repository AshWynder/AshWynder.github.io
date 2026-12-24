export type Fall = {
  /** Percent, below zero, from the high to the low. */
  depth: number
  /** Positions in the running total, where 0 is the start and 1 is the end of the first month. */
  high: number
  low: number
  /** Null while the total is still below the high. */
  recovered: number | null
}

/** The deepest falls between month ends, deepest first. Takes monthly returns in percent. */
export function deepestFalls(returns: number[], count: number): Fall[] {
  const falls: Fall[] = []
  let current: Fall | null = null
  let level = 1
  let high = { level: 1, at: 0 }

  returns.forEach((value, index) => {
    const at = index + 1
    level *= 1 + value / 100
    if (level >= high.level) {
      if (current) current.recovered = at
      current = null
      high = { level, at }
      return
    }
    const depth = (level / high.level - 1) * 100
    if (!current) {
      current = { depth, high: high.at, low: at, recovered: null }
      falls.push(current)
    } else if (depth < current.depth) {
      current.depth = depth
      current.low = at
    }
  })

  return falls.sort((a, b) => a.depth - b.depth).slice(0, count)
}
