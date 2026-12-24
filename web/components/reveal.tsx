'use client'

import { type ReactNode, useEffect, useRef, useState } from 'react'

/**
 * Plays the `stat-mark` animations inside it the first time it is on screen. The
 * contents are only held back once the script runs and while they are still out of
 * view, so figures are never hidden from a reader without scripts.
 */
export function Reveal({ children, className }: { children: ReactNode; className?: string }) {
  const root = useRef<HTMLDivElement>(null)
  const [state, setState] = useState<'plain' | 'armed' | 'seen'>('plain')

  useEffect(() => {
    const element = root.current!
    const box = element.getBoundingClientRect()
    if (matchMedia('(prefers-reduced-motion: reduce)').matches || (box.top < innerHeight && box.bottom > 0)) return

    setState('armed')
    const show = () => setState('seen')
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        observer.disconnect()
        show()
      },
      { threshold: 0.35 },
    )
    observer.observe(element)
    addEventListener('beforeprint', show)
    return () => {
      observer.disconnect()
      removeEventListener('beforeprint', show)
    }
  }, [])

  return (
    <div
      ref={root}
      data-stat={state === 'plain' ? undefined : 'ready'}
      data-seen={state === 'seen' || undefined}
      className={className}
    >
      {children}
    </div>
  )
}
