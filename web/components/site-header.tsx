'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useRef, useState } from 'react'
import { navigation, site } from '@/data/site'
import { ButtonLink } from './button-link'
import { LeafMark } from './leaf-mark'
import { ThemeToggle } from './theme-toggle'

/** "page" on the page itself, "true" on pages beneath it, such as an article under Insights. */
function current(pathname: string, href: string): 'page' | 'true' | undefined {
  if (pathname === href) return 'page'
  return pathname.startsWith(`${href}/`) ? 'true' : undefined
}

export function SiteHeader() {
  const [open, setOpen] = useState(false)
  const pathname = usePathname()
  const menuButton = useRef<HTMLButtonElement>(null)

  // Covers the back button too, which no click handler sees.
  useEffect(() => setOpen(false), [pathname])

  useEffect(() => {
    if (!open) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return
      setOpen(false)
      menuButton.current?.focus()
    }
    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [open])

  return (
    <header className="sticky top-0 z-40 border-b border-rule bg-paper">
      <div className="shell flex h-[4.5rem] items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-2.5" onClick={() => setOpen(false)}>
          <LeafMark className="h-7 w-auto text-gain" />
          <span className="whitespace-nowrap font-serif text-[1.1875rem]">{site.name}</span>
        </Link>

        <div className="flex items-center gap-1 lg:gap-3">
          <nav aria-label="Main" className="hidden md:block">
            <ul className="flex items-center lg:gap-3">
              {navigation.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={current(pathname, item.href)}
                    className="group flex min-h-11 items-center px-2 text-[0.9375rem] text-quiet transition-colors hover:text-ink aria-[current]:text-ink lg:px-2.5"
                  >
                    <span className="border-b border-transparent pb-0.5 group-aria-[current]:border-ink">
                      {item.label}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <ThemeToggle />
          <ButtonLink href={site.etoro} className="!hidden !min-h-11 !px-4 sm:!inline-flex">
            View us on eToro
          </ButtonLink>
          <button
            ref={menuButton}
            type="button"
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((value) => !value)}
            className="min-h-11 px-2 text-[0.9375rem] font-semibold md:hidden"
          >
            {open ? 'Close' : 'Menu'}
          </button>
        </div>
      </div>

      <div id="mobile-menu" hidden={!open} className="absolute inset-x-0 top-full border-b border-rule bg-paper md:!hidden">
        <nav aria-label="Mobile" className="shell pb-8 pt-2">
          <ul>
            {navigation.map((item) => (
              <li key={item.href} className="border-b border-rule">
                <Link
                  href={item.href}
                  aria-current={current(pathname, item.href)}
                  onClick={() => setOpen(false)}
                  className="group flex min-h-16 items-center font-serif text-2xl"
                >
                  <span className="group-aria-[current]:underline group-aria-[current]:decoration-1 group-aria-[current]:underline-offset-8">
                    {item.label}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
          <ButtonLink href={site.etoro} className="mt-6 w-full">
            View us on eToro
          </ButtonLink>
        </nav>
      </div>
    </header>
  )
}
