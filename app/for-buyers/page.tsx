import type { Metadata } from 'next'
import SchemaMarkup from '../../components/SchemaMarkup'

export const metadata: Metadata = {
  alternates: { canonical: 'https://www.fibertrade.com/for-buyers/' },
  title: 'For Buyers',
  description:
    'Source PET, PP and PA staple fiber and filament yarn from verified producers and traders on FiberTrade. Spec-matched sourcing, GRS-certified recycled content.',
}

const webPageSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebPage',
  name: 'For Buyers | FiberTrade',
  description:
    'Source PET, PP and PA staple fiber and filament yarn from verified producers and traders on FiberTrade.',
  url: 'https://www.fibertrade.com/for-buyers/',
  isPartOf: { '@type': 'WebSite', name: 'FiberTrade', url: 'https://www.fibertrade.com' },
}

export default function ForBuyersPage() {
  return (
    <>
      <SchemaMarkup schemas={[webPageSchema]} />
      <div className="page-hero">
        <div className="page-hero-inner">
          <p className="badge-line">For Buyers</p>
          <h1>Source with proof, not promises</h1>
          <p className="desc">Buy PET, PP and PA staple fiber and filament yarn (virgin, semi-virgin and regenerated grades) from KYC-verified counterparties, with spec data attached to every listing.</p>
          <a href="/contact" className="btn-primary">Register as a buyer</a>
        </div>
      </div>

      <section className="content-section">
        <div className="content-inner">
          <h2>Why buy on FiberTrade</h2>
          <div className="info-grid">
            <div className="info-card">
              <div className="card-icon">🎯</div>
              <h3>Spec-matched sourcing</h3>
              <p>Filter by dtex, cut length, profile, crimp, color and origin using the Fiber Finder, not generic listings.</p>
            </div>
            <div className="info-card">
              <div className="card-icon">✅</div>
              <h3>Verified counterparties</h3>
              <p>Every seller is KYC-verified before listing. No anonymous cargoes, no unverifiable claims.</p>
            </div>
            <div className="info-card">
              <div className="card-icon">♻️</div>
              <h3>Certified recycled content</h3>
              <p>GRS-certified regenerated fiber with traceable claims, for PET and PP grades sourced from waste streams.</p>
            </div>
            <div className="info-card">
              <div className="card-icon">📊</div>
              <h3>Transparent pricing</h3>
              <p>Reference live market indices and real transaction data instead of negotiating blind.</p>
            </div>
            <div className="info-card">
              <div className="card-icon">🔒</div>
              <h3>Secure settlement</h3>
              <p>Secure settlement and logistics/compliance support handled on-platform, trade to delivery.</p>
            </div>
            <div className="info-card">
              <div className="card-icon">🔗</div>
              <h3>Traceable claims</h3>
              <p>Recycled-content proof carried with the listing, auditable on demand for your own customers.</p>
            </div>
          </div>
        </div>
      </section>

      <div className="cta-section">
        <h2>Start sourcing on FiberTrade</h2>
        <p>Register your company and get verified access to PET, PP and PA fiber markets.</p>
        <a href="/contact" className="btn-primary">Register as a buyer</a>
      </div>
    </>
  )
}
