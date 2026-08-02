import type { Metadata } from 'next'
import './globals.css'
import Nav from '../components/Nav'
import Footer from '../components/Footer'

export const metadata: Metadata = {
  title: {
    default: 'FiberTrade: Every Fiber. One Market.',
    template: '%s | FiberTrade',
  },
  description:
    'FiberTrade is the digital marketplace for synthetic staple fiber and filament yarn. Covering PET, PP and PA fiber across virgin, semi-virgin and regenerated grades, FiberTrade connects producers, traders and manufacturers worldwide, with spec-matched sourcing, GRS-certified recycled content, transparent pricing and verified counterparties on every trade.',
  metadataBase: new URL('https://www.fibertrade.com'),
  openGraph: {
    siteName: 'FiberTrade',
    type: 'website',
    title: 'FiberTrade: Every Fiber. One Market.',
    description:
      'The marketplace for synthetic staple fiber and filament yarn. PET, PP and PA, across virgin, semi-virgin and regenerated grades, traded between verified counterparties.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'FiberTrade: Every Fiber. One Market.',
    description: 'The marketplace for synthetic staple fiber and filament yarn.',
  },
  icons: {
    icon: '/favicon.svg',
  },
}

const organizationSchema = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'FiberTrade',
  alternateName: 'FiberTrade.com',
  description:
    'FiberTrade is the digital marketplace for synthetic staple fiber and filament yarn. Covering PET, PP and PA fiber across virgin, semi-virgin and regenerated grades, FiberTrade connects producers, traders and manufacturers worldwide.',
  url: 'https://www.fibertrade.com',
  logo: 'https://www.fibertrade.com/logo.svg',
  foundingDate: '2026',
  knowsAbout: [
    'PET staple fiber and filament yarn',
    'PP staple fiber',
    'PA (nylon) staple fiber and technical filament yarn',
    'Regenerated / recycled fiber (rPET, rPP)',
    'GRS Global Recycled Standard',
    'Spec-matched fiber sourcing (dtex, cut length, profile, crimp)',
    'Digital product passports',
  ],
  contactPoint: {
    '@type': 'ContactPoint',
    email: 'hello@fibertrade.com',
    contactType: 'customer service',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Sora:wght@400;500;600;700&family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap"
          rel="stylesheet"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
        />
      </head>
      <body>
        <Nav />
        {children}
        <Footer />
      </body>
    </html>
  )
}
