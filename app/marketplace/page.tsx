import type { Metadata } from 'next'
import FiberFinder from '../../components/FiberFinder'

export const metadata: Metadata = {
  alternates: { canonical: 'https://www.fibertrade.com/marketplace/' },
  title: 'Marketplace: Fiber Finder, Listings & RFQs',
  description:
    'Browse sample fiber listings and RFQs across PET, PP and PA staple fiber and filament yarn. Use the Fiber Finder to filter by dtex, cut length, profile, color and origin. Illustrative data, with the live marketplace coming at launch.',
}

export default function MarketplacePage() {
  return (
    <>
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
