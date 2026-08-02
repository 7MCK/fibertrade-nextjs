import type { Metadata } from 'next'
import FiberFinder from '../../components/FiberFinder'
import SchemaMarkup from '../../components/SchemaMarkup'

export const metadata: Metadata = {
  alternates: { canonical: 'https://www.fibertrade.com/marketplace/' },
  title: 'Marketplace: Fiber Finder, Listings & RFQs',
  description:
    'Browse sample fiber listings and RFQs across PET, PP and PA staple fiber and filament yarn. Use the Fiber Finder to filter by dtex, cut length, profile, color and origin. Illustrative data, with the live marketplace coming at launch.',
}

const webPageSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebPage',
  name: 'FiberTrade Marketplace: Fiber Finder, Listings & RFQs',
  description:
    'Browse fiber listings and RFQs across PET, PP and PA staple fiber and filament yarn, filterable by dtex, cut length, profile, color and origin.',
  url: 'https://www.fibertrade.com/marketplace/',
  isPartOf: { '@type': 'WebSite', name: 'FiberTrade', url: 'https://www.fibertrade.com' },
}

const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'FiberTrade', item: 'https://www.fibertrade.com' },
    { '@type': 'ListItem', position: 2, name: 'Marketplace', item: 'https://www.fibertrade.com/marketplace/' },
  ],
}

export default function MarketplacePage() {
  return (
    <>
      <SchemaMarkup schemas={[webPageSchema, breadcrumbSchema]} />
      <div className="page-hero">
        <div className="page-hero-inner">
          <p className="badge-line">Marketplace</p>
          <h1>Fiber Finder, listings &amp; RFQs</h1>
          <p className="desc">A preview of what trades on FiberTrade. Use the Fiber Finder below to filter sample listings by dtex, cut length, profile, color and origin. Live listings open with platform launch.</p>
          <a href="/contact" className="btn-primary">Join the marketplace</a>
        </div>
      </div>

      <section className="content-section">
        <div className="content-inner">
          <span className="badge-soon">Sample listings (illustrative only)</span>
          <FiberFinder />
          <div className="disclaimer-note">
            All listings and RFQs shown here are sample/illustrative data for demonstration purposes only. No real trades are represented. Live marketplace listings open with platform launch.
          </div>
        </div>
      </section>

      <div className="cta-section">
        <h2>Get early access</h2>
        <p>Register now to be among the first verified members when listings open.</p>
        <a href="/contact" className="btn-primary">Join the marketplace</a>
      </div>
    </>
  )
}
