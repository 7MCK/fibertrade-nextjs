import type { Metadata } from 'next'
import Link from 'next/link'
import SchemaMarkup from '../../components/SchemaMarkup'

export const metadata: Metadata = {
  alternates: { canonical: 'https://www.fibertrade.com/how-it-works/' },
  title: 'How It Works',
  description:
    'How FiberTrade works: verify, list or discover via the Fiber Finder, agree terms, and settle securely for PET, PP and PA staple fiber and filament yarn.',
}

const webPageSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebPage',
  name: 'How It Works | FiberTrade',
  description:
    'How FiberTrade works: verify, list or discover via the Fiber Finder, agree terms, and settle securely for PET, PP and PA staple fiber and filament yarn.',
  url: 'https://www.fibertrade.com/how-it-works/',
  isPartOf: { '@type': 'WebSite', name: 'FiberTrade', url: 'https://www.fibertrade.com' },
}

export default function HowItWorksPage() {
  return (
    <>
      <SchemaMarkup schemas={[webPageSchema]} />
      <div className="page-hero">
        <div className="page-hero-inner">
          <p className="badge-line">How It Works</p>
          <h1>From listing to settlement</h1>
          <p className="desc">A structured process built for the realities of the fiber trade: spec-matched sourcing, verified counterparties, certified material and secure settlement at every stage.</p>
        </div>
      </div>

      <section className="content-section">
        <div className="content-inner">
          <div className="steps-3">
            <div className="step-3">
              <div className="step-num">1</div>
              <h3>Verify</h3>
              <p>Every producer, trader and buyer completes KYC verification before their first trade. No anonymous listings, no unverifiable claims.</p>
            </div>
            <div className="step-3">
              <div className="step-num">2</div>
              <h3>List or discover</h3>
              <p>Producers and traders list verified grades with full spec data: dtex, cut length, profile, crimp, color and origin. Buyers use the Fiber Finder to filter and discover matching listings.</p>
            </div>
            <div className="step-3">
              <div className="step-num">3</div>
              <h3>Agree terms</h3>
              <p>Price, volume, delivery terms and payment structure are agreed on-platform with full specification documentation and transparent, market-referenced pricing.</p>
            </div>
          </div>
          <div className="steps-3" style={{ marginTop: '24px' }}>
            <div className="step-3">
              <div className="step-num">4</div>
              <h3>Settle securely</h3>
              <p>Settlement, logistics and compliance support are handled on-platform, trade to delivery: a trade isn&apos;t done until material arrives.</p>
            </div>
            <div className="step-3">
              <div className="step-num">5</div>
              <h3>Trace the claim</h3>
              <p>For regenerated grades, recycled-content certification (GRS) travels with the listing, auditable on demand.</p>
            </div>
            <div className="step-3">
              <div className="step-num">6</div>
              <h3>Trade again</h3>
              <p>Trade history and verification status carry forward, making every subsequent transaction faster to close.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="content-section alt">
        <div className="content-inner" style={{ textAlign: 'center' }}>
          <h2>Choose your path</h2>
          <div style={{ display: 'flex', gap: '16px', justifyContent: 'center', flexWrap: 'wrap', marginTop: '24px' }}>
            <Link href="/for-buyers" className="btn-primary">I&apos;m a buyer</Link>
            <Link href="/for-sellers" className="btn-secondary on-light">I&apos;m a seller</Link>
          </div>
        </div>
      </section>

      <div className="cta-section">
        <h2>Join the FiberTrade marketplace</h2>
        <p>Every fiber, one market, verified counterparties.</p>
        <a href="/contact" className="btn-primary">Join the marketplace</a>
      </div>
    </>
  )
}
