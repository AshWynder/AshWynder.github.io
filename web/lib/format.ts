export const MONTHS = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
]

/** Signed percentage with a true minus sign, e.g. +2.4% or −1.7%. */
export function percent(value: number): string {
  const sign = value > 0 ? '+' : value < 0 ? '\u2212' : ''
  return `${sign}${Math.abs(value).toFixed(1)}%`
}

export function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
  })
}

/** Compounds monthly percentage returns into one total. */
export function compound(returns: number[]): number {
  return (returns.reduce((total, value) => total * (1 + value / 100), 1) - 1) * 100
}

/** False for months before the account opened. */
export const isReturn = (value: number | null): value is number => value !== null
