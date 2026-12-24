import type { ReactNode } from 'react'
import { SiteLink } from './site-link'

type ButtonLinkProps = {
  href: string
  children: ReactNode
  variant?: 'solid' | 'inverse' | 'outline'
  affiliate?: boolean
  className?: string
}

const variants = {
  solid: 'bg-forest text-on-forest hover:bg-ink hover:text-paper',
  inverse: 'bg-[#f5f2ea] text-[#174a33] hover:bg-white',
  outline: 'border border-forest bg-transparent text-forest hover:bg-forest hover:text-on-forest',
}

export function ButtonLink({ href, children, variant = 'solid', affiliate, className = '' }: ButtonLinkProps) {
  return (
    <SiteLink
      href={href}
      affiliate={affiliate}
      className={`inline-flex min-h-12 whitespace-nowrap items-center justify-center rounded-[2px] px-6 text-[0.9375rem] font-semibold transition-colors duration-150 ${variants[variant]} ${className}`}
    >
      {children}
    </SiteLink>
  )
}
