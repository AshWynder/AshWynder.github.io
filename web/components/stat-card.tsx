'use client'

import { type ReactNode, useEffect, useRef, useState } from 'react'

const DURATION = 1400

type StatCardProps = {
  label: string
  value: number
  decimals?: number
  /** Shows a plus or a true minus sign in front. */
  signed?: boolean
  suffix?: string
  note: string
  tone?: 'plain' | 'tint' | 'forest'
  /** A small drawing of the same number. Elements marked `stat-mark` animate in. */
  children: ReactNode
  className?: string
}

const tones = {
  plain: 'border-rule bg-[var(--card)] hover:border-forest',
  tint: 'border-[color-mix(in_oklab,var(--gain)_35%,var(--card))] bg-[color-mix(in_oklab,var(--gain)_12%,var(--card))] hover:border-forest',
  forest: 'border-[#174a33] bg-[#174a33] text-[#f5f2ea] hover:border-[#7fc8a0]',
}

/** A figure that counts up from zero, with a drawing of what it means, the first time it is seen. */
export function StatCard({
  label,
  value,
  decimals = 0,
  signed = false,
  suffix = '',
  note,
  tone = 'plain',
  children,
  className = '',
}: StatCardProps) {
  const card = useRef<HTMLDivElement>(null)
  const number = useRef<HTMLSpanElement>(null)
  const [ready, setReady] = useState(false)
  const [seen, setSeen] = useState(false)

  const format = (amount: number) =>
    `${signed ? (value < 0 ? '\u2212' : '+') : ''}${Math.abs(amount).toFixed(decimals)}`

  useEffect(() => {
    const show = (amount: number) => {
      if (number.current) number.current.textContent = format(amount)
    }
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setReady(true)
      setSeen(true)
      return
    }

    let frame = 0
    const finish = () => {
      cancelAnimationFrame(frame)
      show(value)
      setSeen(true)
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        observer.disconnect()
        setSeen(true)
        const start = performance.now()
        const tick = (now: number) => {
          const progress = Math.min((now - start) / DURATION, 1)
          show(value * (1 - (1 - progress) ** 4))
          if (progress < 1) frame = requestAnimationFrame(tick)
        }
        frame = requestAnimationFrame(tick)
      },
      { threshold: 0.35 },
    )

    show(0)
    setReady(true)
    observer.observe(card.current!)
    // Paper should never show a half-counted figure.
    addEventListener('beforeprint', finish)
    return () => {
      cancelAnimationFrame(frame)
      observer.disconnect()
      removeEventListener('beforeprint', finish)
    }
    // The figures are fixed at build time, so this runs once.
  }, [])

  return (
    <div
      ref={card}
      data-stat={ready ? 'ready' : 'waiting'}
      data-seen={seen || undefined}
      className={`grid content-start rounded-[2px] border px-5 py-4 transition-colors duration-150 sm:grid-cols-[minmax(10.5rem,2fr)_minmax(0,3fr)] sm:content-center sm:gap-x-8 sm:px-6 sm:py-5 ${tones[tone]} ${className}`}
    >
      <dt className={`text-[0.9375rem] font-semibold leading-snug ${tone === 'forest' ? 'text-[#f5f2ea]' : ''}`}>{label}</dt>
      {/* The parts join the card's own grid: figure on the left, drawing on the right. */}
      <dd className="contents">
        <span className="stat-value mt-2 block whitespace-nowrap font-semibold leading-none tracking-[-0.03em] sm:col-start-1">
          <span className="sr-only">
            {format(value)}
            {suffix}
          </span>
          <span aria-hidden="true">
            <span ref={number} className="text-[clamp(2.5rem,4vw,3.25rem)]">
              {format(value)}
            </span>
            <span className={`text-[clamp(1.125rem,1.6vw,1.375rem)] tracking-[-0.01em] ${suffix.startsWith('%') ? '' : 'ml-1.5'}`}>
              {suffix.trim()}
            </span>
          </span>
        </span>
        <span aria-hidden="true" className="mt-4 block sm:col-start-2 sm:row-span-3 sm:row-start-1 sm:mt-0 sm:self-center">
          {children}
        </span>
        <span className={`mt-3 block text-sm leading-snug sm:col-start-1 sm:mt-2 ${tone === 'forest' ? 'text-[#d5e0d6]' : 'text-quiet'}`}>
          {note}
        </span>
      </dd>
    </div>
  )
}
