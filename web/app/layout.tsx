import type { Metadata, Viewport } from 'next'
import { Libre_Caslon_Display, Libre_Caslon_Text, Public_Sans } from 'next/font/google'
import type { ReactNode } from 'react'
import { SiteFooter } from '@/components/site-footer'
import { SiteHeader } from '@/components/site-header'
import { site } from '@/data/site'
import './globals.css'

const caslonDisplay = Libre_Caslon_Display({
  weight: '400',
  subsets: ['latin'],
  variable: '--font-caslon-display',
})
const caslonText = Libre_Caslon_Text({
  weight: '400',
  subsets: ['latin'],
  variable: '--font-caslon-text',
})
const publicSans = Public_Sans({ subsets: ['latin'], variable: '--font-public-sans' })

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.name}: patient capital, traded in the open`, template: `%s | ${site.name}` },
  description: site.description,
  // A preview copy shouldn't compete with the live site in search results.
  robots: process.env.NEXT_PUBLIC_PREVIEW === 'true' ? { index: false, follow: false } : undefined,
}

export const viewport: Viewport = { themeColor: '#f5f2ea' }

// Applies a saved dark preference before first paint. Light is the default.
const themeScript = `try{if(localStorage.getItem('theme')==='dark')document.documentElement.dataset.theme='dark'}catch{}`

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="en-GB"
      className={`${caslonDisplay.variable} ${caslonText.variable} ${publicSans.variable}`}
      data-scroll-behavior="smooth"
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <a
          href="#main"
          className="sr-only z-50 bg-forest px-4 py-3 text-on-forest focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
        >
          Skip to content
        </a>
        <SiteHeader />
        <main id="main" tabIndex={-1} className="outline-none">
          {children}
        </main>
        <SiteFooter />
      </body>
    </html>
  )
}
