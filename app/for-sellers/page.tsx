import type { Metadata } from 'next'
import SchemaMarkup from '../../components/SchemaMarkup'

export const metadata: Metadata = {
  alternates: { canonical: 'https://www.fibertrade.com/for-sellers/' },
  title: 'For Sellers',
  description:
    'List PET, PP and PA staple fiber and filament yarn to a global network of verified buyers on FiberTrade.',
}

const webPageSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebPage',
  name: 'For Sellers | FiberTrade',
  description:
    'List PET, PP and PA staple fiber and filament yarn to a global network of verified buyers on FiberTrade.',
  url: 'https://www.fibertrade.com/for-sellers/',
  isPartOf: { '@type': 'WebSite', name: 'FiberTrade', url: 'https://www.fibertrade.com' },
}

export default function ForSellersPage() {
  return (
    <>
      <SchemaMarkup schemas={[webPageSchema]} />
      <div className="page-hero">
        <div className="page-hero-inner">
          <p className="badge-line">For Sellers</p>
          <h1>Reach verified buyers, faster</h1>
          <p className="desc">List PET, PP or PA staple fiber and filament yarn, and reach a global network of KYC-verified spinners, nonwoven and technical manufacturers who trade on transparent pricing.</p>
          <a href="/contact" className="btn-primary">Register as a seller</a>
        </div>
      </div>

      <section className="content-section">
        <div className="content-inner">
          <h2>Why list on FiberTrade</h2>
          <div className="info-grid">
            <div className="info-card">
              <div className="card-icon">🌍</div>
              <h3>Global reach</h3>
              <p>Reach verified buyers across spinning, nonwoven, filling/hometextile, technical/automotive and carpet end markets.</p>
            </div>
            <div className="info-card">
              <div className="card-icon">✅</div>
              <h3>Verified buyers only</h3>
              <p>Every buyer completes KYC before they can transact. Trade with confidence, not with strangers.</p>
            </div>
            <div className="info-card">
              <div className="card-icon">🏆</div>
              <h3>Certification pays</h3>
              <p>GRS certification attached to your regenerated-fiber listing helps you command a fair, transparent price.</p>
            </div>
            <div className="info-card">
              <div className="card-icon">📊</div>
              <h3>Market-referenced pricing</h3>
              <p>Price against live indices instead of negotiating from a weaker information position.</p>
            </div>
            <div className="info-card">
              <div className="card-icon">🔒</div>
              <h3>Secure settlement</h3>
              <p>Get paid securely, with logistics and compliance support handled on-platform.</p>
            </div>
            <div className="info-card">
              <div className="card-icon">🔗</div>
              <h3>Provable claims</h3>
              <p>Let your buyers verify your recycled-content and spec claims instantly, with no back-and-forth.</p>
            </div>
          </div>
        </div>
      </section>

      <div className="cta-section">
        <h2>Start listing on FiberTrade</h2>
        <p>Register your company and reach verified buyers across the PET, PP and PA fiber markets.</p>
        <a href="/contact" className="btn-primary">Register as a seller</a>
      </div>
    </>
  )
}
