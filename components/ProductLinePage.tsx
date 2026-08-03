import Link from 'next/link'
import Image from 'next/image'
import type { ProductLine } from '../lib/product-lines'
import SchemaMarkup from './SchemaMarkup'

export default function ProductLinePage({ line }: { line: ProductLine }) {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: line.name,
    description: line.description,
    category: 'Synthetic Staple Fiber',
    brand: { '@type': 'Brand', name: 'FiberTrade' },
  }
  const breadcrumb = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'FiberTrade', item: 'https://www.fibertrade.com' },
      { '@type': 'ListItem', position: 2, name: line.name, item: `https://www.fibertrade.com/${line.slug}/` },
    ],
  }

  return (
    <>
      <SchemaMarkup schemas={[schema, breadcrumb]} />
      <div className="page-hero" style={{ '--accent': line.color } as React.CSSProperties}>
        <div className="page-hero-inner">
          <p className="badge-line">{line.short} Fiber · FiberTrade</p>
          <h1>{line.name}</h1>
          <p className="tagline">{line.tagline}</p>
          <p className="desc">{line.description}</p>
          <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
            <a href="/contact" className="btn-primary" style={{ background: line.color }}>Request access</a>
            <Link href="/prices" className="btn-secondary">View live prices</Link>
          </div>
        </div>
      </div>

      <section className="content-section">
        <div className="content-inner">
          <h2>Specification</h2>
          <div style={{ borderRadius: '12px', overflow: 'hidden', marginBottom: '28px', border: '1px solid var(--line)' }}>
            <Image
              src="/images/guide-dtex-fiber-macro.jpg"
              alt={`${line.name} linear density measurement, close-up`}
              width={1376}
              height={768}
              style={{ width: '100%', height: 'auto', display: 'block' }}
            />
          </div>
          <p>Every listing on FiberTrade in this category carries full specification data: <Link href="/guides/what-is-dtex">linear density (dtex)</Link>, cut length, profile, crimp, matting and <Link href="/guides/virgin-vs-semi-virgin-vs-regenerated-fiber">origin</Link>, so buyers can spec-match before they trade.</p>
          <div className="price-table-wrap">
            <table className="specs-table">
              <thead>
                <tr>
                  <th style={{ width: '220px' }}>Specification</th>
                  <th>Value</th>
                </tr>
              </thead>
              <tbody>
                {line.specs.map((s) => (
                  <tr key={s.label}>
                    <td style={{ fontWeight: 600, color: 'var(--ink)', width: '220px' }}>{s.label}</td>
                    <td className="mono">{s.value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="content-section alt">
        <div className="content-inner">
          <h2>Grades &amp; variants</h2>
          <div className="grade-grid" style={{ '--accent': line.color } as React.CSSProperties}>
            {line.grades.map((g) => (
              <div key={g} className="grade-pill" style={{ borderTopColor: line.color }}>{g}</div>
            ))}
          </div>

          <h3 style={{ marginTop: '40px' }}>Base colors</h3>
          <p>{line.colorNote}</p>
          <div className="grade-grid" style={{ '--accent': line.color, maxWidth: '480px' } as React.CSSProperties}>
            {line.colors.map((c) => (
              <div key={c} className="grade-pill" style={{ borderTopColor: line.color }}>{c}</div>
            ))}
          </div>

          <h3 style={{ marginTop: '32px' }}>Matting / luster</h3>
          <p>Every grade is available across the full matting range below, specified per order to match the finish your process needs.</p>
          <div className="grade-grid" style={{ '--accent': line.color, maxWidth: '480px' } as React.CSSProperties}>
            {line.matting.map((m) => (
              <div key={m} className="grade-pill" style={{ borderTopColor: line.color }}>{m}</div>
            ))}
          </div>
        </div>
      </section>

      <section className="content-section">
        <div className="content-inner">
          <h2>Certifications &amp; verification</h2>
          <p>Certified claims, attached to the listing, not left to a data sheet in an email. See our <Link href="/guides/grs-certification-explained">GRS certification guide</Link> for what these claims actually verify, and the full <Link href="/verification">verification and certifications</Link> process for how counterparties are checked.</p>
          <div className="info-grid">
            {line.certifications.map((c) => (
              <div key={c} className="info-card">
                <div className="card-icon">✅</div>
                <h3>{c}</h3>
                <p>Verified as part of the listing record and carried through to settlement.</p>
                <span className="verified-chip" style={{ marginTop: '14px' }}>✓ Certified</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="content-section alt">
        <div className="content-inner">
          <h2>Why trade {line.short} fiber on FiberTrade</h2>
          <div className="steps-3">
            <div className="step-3">
              <div className="step-num" style={{ borderColor: line.color, color: line.color }}>1</div>
              <h3>Spec-matched sourcing</h3>
              <p>Filter and source by dtex, cut length, profile, crimp, color and origin, not generic listings.</p>
            </div>
            <div className="step-3">
              <div className="step-num" style={{ borderColor: line.color, color: line.color }}>2</div>
              <h3>Verified counterparties</h3>
              <p>Every producer, trader and buyer is KYC-verified before their first trade. No anonymous listings.</p>
            </div>
            <div className="step-3">
              <div className="step-num" style={{ borderColor: line.color, color: line.color }}>3</div>
              <h3>Trade to delivery</h3>
              <p>Logistics and compliance support so a trade isn&apos;t done until material arrives.</p>
            </div>
          </div>
          <p style={{ marginTop: '32px' }}>Not sure whether you need staple fiber or filament yarn for your process? See our <Link href="/guides/staple-fiber-vs-filament-yarn">staple fiber vs filament yarn guide</Link>, or browse all <Link href="/guides">buyer guides</Link>.</p>
        </div>
      </section>

      <div className="cta-section">
        <h2>Trade {line.name.toLowerCase()} on FiberTrade</h2>
        <p>Join as a verified producer, trader or buyer and access the {line.short.toLowerCase()} fiber market.</p>
        <a href="/contact" className="btn-primary">Join the marketplace</a>
      </div>
    </>
  )
}
