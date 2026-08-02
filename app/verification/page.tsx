import type { Metadata } from 'next'
import SchemaMarkup from '../../components/SchemaMarkup'

export const metadata: Metadata = {
  alternates: { canonical: 'https://www.fibertrade.com/verification/' },
  title: 'Verification & Certifications',
  description:
    'How FiberTrade verifies counterparties and certifies material claims: KYC, GRS (Global Recycled Standard), recycled-content traceability and digital product passports.',
}

const webPageSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebPage',
  name: 'Verification & Certifications | FiberTrade',
  description:
    'How FiberTrade verifies counterparties and certifies material claims: KYC, GRS (Global Recycled Standard), recycled-content traceability and digital product passports.',
  url: 'https://www.fibertrade.com/verification/',
  isPartOf: { '@type': 'WebSite', name: 'FiberTrade', url: 'https://www.fibertrade.com' },
}

const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'FiberTrade', item: 'https://www.fibertrade.com' },
    { '@type': 'ListItem', position: 2, name: 'Verification & Certifications', item: 'https://www.fibertrade.com/verification/' },
  ],
}

export default function VerificationPage() {
  return (
    <>
      <SchemaMarkup schemas={[webPageSchema, breadcrumbSchema]} />
      <div className="page-hero">
        <div className="page-hero-inner">
          <p className="badge-line">Verification &amp; Certifications</p>
          <h1>Verified counterparties. Certified fiber.</h1>
          <p className="tagline">Fibre you can prove.</p>
          <p className="desc">FiberTrade brings institutional-grade trust to a market that still runs on phone calls and relationships. Here is how verification works, end to end.</p>
        </div>
      </div>

      <section className="content-section">
        <div className="content-inner">
          <h2>Counterparty verification (KYC)</h2>
          <p>Every producer, trader, spinner and buyer on FiberTrade completes Know Your Customer (KYC) verification before their first trade. This confirms company identity, ownership and legal standing: no anonymous listings, no unverifiable claims.</p>
          <span className="verified-chip" style={{ marginTop: '16px' }}>✓ KYC Verified</span>
          <h2 style={{ marginTop: '40px' }}>Certified material, proven claims</h2>
          <p>Specification data and recycled-content certification are attached directly to the listing record, not left in an email attachment. Buyers can verify a claim before they commit, and carry that proof forward to their own customers.</p>
        </div>
      </section>

      <section className="content-section alt">
        <div className="content-inner">
          <h2>Certifications recognized on FiberTrade</h2>
          <div className="info-grid">
            <div className="info-card">
              <div className="card-icon">♻️</div>
              <h3>GRS: Global Recycled Standard</h3>
              <p>The primary certification for regenerated fiber on FiberTrade. GRS verifies recycled input content and tracks it through the full supply chain, alongside social and environmental practice criteria.</p>
              <span className="verified-chip" style={{ marginTop: '14px' }}>✓ GRS Certified</span>
            </div>
            <div className="info-card">
              <div className="card-icon">📋</div>
              <h3>Spec verification</h3>
              <p>Linear density (dtex), cut length, profile, crimp, matting and color are confirmed against listing data before a grade is published.</p>
            </div>
            <div className="info-card">
              <div className="card-icon">🧾</div>
              <h3>Origin flagging</h3>
              <p>Every listing is flagged virgin, semi-virgin or regenerated, so buyers can filter and verify origin claims with the Fiber Finder.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="content-section">
        <div className="content-inner">
          <h2>Recycled-content traceability</h2>
          <p>Regenerated PET and PP fiber grades on FiberTrade carry GRS certification, giving buyers a verifiable, third-party-audited claim on recycled input content rather than a supplier&apos;s word alone.</p>
          <p>As part of the wider group of vertical commodity marketplaces, a digital product passport can carry recycled-content proof through the full value chain, from waste bale to resin pellet to fiber thread, so the claim is auditable at each stage rather than restated from scratch.</p>
          <h2 style={{ marginTop: '40px' }}>Trade to delivery</h2>
          <p>A trade on FiberTrade isn&apos;t done at the invoice: logistics and compliance support are handled through to delivery, so counterparties can focus on the trade itself, not the paperwork around it.</p>
        </div>
      </section>

      <div className="cta-section">
        <h2>Trade with verified confidence</h2>
        <p>Join FiberTrade and trade PET, PP and PA fiber with proof attached to every listing.</p>
        <a href="/contact" className="btn-primary">Join the marketplace</a>
      </div>
    </>
  )
}
