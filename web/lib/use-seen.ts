'use client'

import { type RefObject, useEffect, useState } from 'react'

/**
 * Turns true the first time an element is on screen, or straight away when motion
 * is unwelcome. Pair it with `data-stat` and `data-seen` to start the drawings
 * described in globals.css.
 */
export function useSeen(element: RefObject<HTMLElement | null>): boolean {
  const [seen, setSeen] = useState(false)

  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setSeen(true)
      return
    }
    const show = () => setSeen(true)
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        observer.disconnect()
        show()
      },
      { threshold: 0.25 },
    )
    observer.observe(element.current!)
    addEventListener('beforeprint', show)
    return () => {
      observer.disconnect()
      removeEventListener('beforeprint', show)
    }
  }, [element])

  return seen
}
