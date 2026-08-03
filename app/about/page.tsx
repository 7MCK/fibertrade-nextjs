import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import SchemaMarkup from '../../components/SchemaMarkup'

const articleSchema = {
  '@context': 'https://schema.org',
  '@type': 'AboutPage',
  name: 'About FiberTrade',
  description:
    'FiberTrade is the digital marketplace for synthetic staple fiber and filament yarn, connecting verified producers, traders and manufacturers worldwide.',
  author: { '@type': 'Organization', name: 'FiberTrade', url: 'https://www.fibertrade.com' },
  publisher: {
    '@type': 'Organization',
    name: 'FiberTrade',
    logo: { '@type': 'ImageObject', url: 'https://www.fibertrade.com/logo.svg' },
  },
  mainEntityOfPage: { '@type': 'WebPage', '@id': 'https://www.fibertrade.com/about/' },
}

const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'FiberTrade', item: 'https://www.fibertrade.com' },
    { '@type': 'ListItem', position: 2, name: 'About', item: 'https://www.fibertrade.com/about/' },
  ],
}

export const metadata: Metadata = {
  alternates: { canonical: 'https://www.fibertrade.com/about/' },
  title: 'About FiberTrade: The Marketplace for Synthetic Staple Fiber',
  description:
    'FiberTrade is the digital marketplace for synthetic staple fiber and filament yarn, covering PET, PP and PA across virgin, semi-virgin and regenerated grades. Spec-matched sourcing, GRS-certified recycled content, verified counterparties.',
}

export default function AboutPage() {
  return (
    <>
      <SchemaMarkup schemas={[articleSchema, breadcrumbSchema]} />
      <div className="page-hero">
        <div className="page-hero-inner">
          <p className="badge-line">About FiberTrade</p>
          <h1>The marketplace for<br />synthetic staple fiber</h1>
          <p className="desc">
            For fiber producers, traders, spinners and nonwoven/technical manufacturers, FiberTrade is the digital marketplace covering synthetic staple fiber and filament yarn, spanning PET, PP and PA across virgin, semi-virgin and regenerated grades, with spec-matched sourcing, verified counterparties and transparent pricing on every trade.
          </p>
          <a href="/contact" className="btn-primary">Get in Touch</a>
        </div>
      </div>

      <section className="content-section">
        <div className="content-inner">
          <Image
            src="/images/about-hero-fiber-mill.jpg"
            alt="Technician monitoring synthetic staple fiber spinning lines in an industrial fiber mill"
            width={1376}
            height={768}
            style={{ width: '100%', height: 'auto', borderRadius: '10px', marginBottom: '40px' }}
          />
          <h2>Mission, Vision, Promise</h2>
          <div className="info-grid">
            <div className="info-card">
              <div className="card-icon">🎯</div>
              <h3>Mission</h3>
              <p>To make the world&apos;s synthetic fiber markets transparent, spec-matched and trusted in one place.</p>
            </div>
            <div className="info-card">
              <div className="card-icon">🔭</div>
              <h3>Vision</h3>
              <p>Every tonne of staple fiber, virgin or regenerated, sourced by spec, not by guesswork.</p>
            </div>
            <div className="info-card">
              <div className="card-icon">🤝</div>
              <h3>Promise</h3>
              <p>Verified counterparties. Real prices. Certified recycled content. Delivered material.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="content-section alt">
        <div className="content-inner">
          <h2>What FiberTrade Does</h2>
          <p>
            FiberTrade is the marketplace for synthetic staple fiber and <Link href="/guides/staple-fiber-vs-filament-yarn">filament yarn</Link>: <Link href="/pet-fiber">PET</Link>, <Link href="/pp-fiber">PP</Link> and <Link href="/pa-fiber">PA</Link>, across <Link href="/guides/virgin-vs-semi-virgin-vs-regenerated-fiber">virgin, semi-virgin and regenerated grades</Link>, with every counterparty verified and every listing carrying full specification data: <Link href="/guides/what-is-dtex">linear density (dtex)</Link>, cut length, profile, crimp, matting, color and origin.
          </p>
          <p>
            Unlike broker networks and generic listing portals, FiberTrade brings spec-based sourcing and institutional-grade trust to a market that still runs on phone calls and relationships. <Link href="/guides/grs-certification-explained">GRS certification and recycled-content claims</Link> travel with the listing, not in a separate data sheet.
          </p>
          <p>
            This is not a financial exchange. FiberTrade facilitates physical B2B trading between industrial counterparties: producers, traders, spinners, nonwoven manufacturers and technical/automotive buyers. All counterparties are KYC verified before their first trade, and settlement is handled securely with full documentation on every transaction.
          </p>
        </div>
      </section>

      <section className="content-section">
        <div className="content-inner">
          <h2>The Problem We Solve</h2>
          <p>
            The synthetic fiber industry spans polymer producers, fiber spinners, traders, converters and thousands of downstream spinning, nonwoven and technical manufacturers, yet most of that trade is negotiated by phone, priced opaquely, and specified inconsistently. A listing described only as &quot;polyester fiber&quot; tells a buyer almost nothing about whether it fits their spinning line.
          </p>
          <p>
            Recycled-content claims are hard to verify at scale. Buyers of regenerated <Link href="/pet-fiber">PET</Link> and <Link href="/pp-fiber">PP fiber</Link> increasingly need proof, not assurances, that recycled content is real and <Link href="/guides/grs-certification-explained">GRS certified</Link>, particularly as brand-owner sustainability commitments push demand for traceable circular fiber.
          </p>
          <p>
            FiberTrade solves this by building spec-matched sourcing and verification infrastructure purpose-built for the fiber trade, filtering by <Link href="/guides/what-is-dtex">dtex</Link>, cut length, profile and origin, with certification attached to every listing. See <Link href="/how-it-works">how it works</Link> from listing to settlement.
          </p>
        </div>
      </section>

      <section className="content-section alt">
        <div className="content-inner">
          <h2>Traceability across the value chain</h2>
          <p>
            FiberTrade is built by the team behind a small group of vertical commodity marketplaces, and recycled-content traceability can carry through a digital product passport from waste bale to resin pellet to fiber thread, so a claim made at the start of the chain stays verifiable at the end of it. Explore fiber origin in more depth in our <Link href="/guides/virgin-vs-semi-virgin-vs-regenerated-fiber">virgin vs semi-virgin vs regenerated fiber guide</Link>, or browse all <Link href="/guides">buyer guides</Link>.
          </p>
        </div>
      </section>

      <section className="content-section">
        <div className="content-inner">
          <h2>Contact</h2>
          <p>General enquiries: <a href="mailto:hello@fibertrade.com">hello@fibertrade.com</a></p>
          <p>Investor enquiries: <a href="mailto:investors@fibertrade.com">investors@fibertrade.com</a></p>
          <p>Website: <a href="https://www.fibertrade.com">www.fibertrade.com</a></p>
          <div style={{ marginTop: '32px', display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
            <Link href="/verification" className="btn-primary">Verification &amp; Certifications</Link>
            <Link href="/prices" className="btn-secondary on-light">Live Prices</Link>
          </div>
        </div>
      </section>

      <div className="cta-section">
        <h2>Join the FiberTrade marketplace</h2>
        <p>Be among the first verified members trading PET, PP and PA fiber in one place.</p>
        <a href="/contact" className="btn-primary">Join the marketplace</a>
      </div>
    </>
  )
}
