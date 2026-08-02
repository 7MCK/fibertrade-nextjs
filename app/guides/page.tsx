import type { Metadata } from 'next'
import Link from 'next/link'
import SchemaMarkup from '../../components/SchemaMarkup'

export const metadata: Metadata = {
  alternates: { canonical: 'https://www.fibertrade.com/guides/' },
  title: 'Fiber Buyer Guides',
  description:
    'Free technical guides to synthetic staple fiber and filament yarn: dtex explained, GRS certification, virgin vs regenerated grades, and staple fiber vs filament yarn.',
}

const webPageSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebPage',
  name: 'Fiber Buyer Guides | FiberTrade',
  description:
    'Free technical guides to synthetic staple fiber and filament yarn for buyers, spinners and manufacturers.',
  url: 'https://www.fibertrade.com/guides/',
  isPartOf: { '@type': 'WebSite', name: 'FiberTrade', url: 'https://www.fibertrade.com' },
}

const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'FiberTrade', item: 'https://www.fibertrade.com' },
    { '@type': 'ListItem', position: 2, name: 'Guides', item: 'https://www.fibertrade.com/guides/' },
  ],
}

const GUIDES = [
  {
    href: '/guides/what-is-dtex',
    icon: '📏',
    title: "What Is Dtex? A Buyer's Guide to Fiber Linear Density",
    desc: 'How dtex is measured, how it relates to denier, and why linear density is the single most important spec on any fiber order.',
  },
  {
    href: '/guides/grs-certification-explained',
    icon: '♻️',
    title: 'GRS Certification Explained',
    desc: 'What the Global Recycled Standard actually verifies, how chain-of-custody claims work, and why a GRS certificate is not the same as a recycled-content percentage.',
  },
  {
    href: '/guides/virgin-vs-semi-virgin-vs-regenerated-fiber',
    icon: '🔬',
    title: 'Virgin vs Semi-Virgin vs Regenerated Fiber',
    desc: 'What separates virgin polymer, semi-virgin blends and regenerated (recycled) fiber, and what each origin means for cost, consistency and sustainability claims.',
  },
  {
    href: '/guides/staple-fiber-vs-filament-yarn',
    icon: '🧵',
    title: 'Staple Fiber vs Filament Yarn',
    desc: 'The structural difference between staple fiber and filament yarn, and how that difference drives applications from spinning to nonwoven to technical textile.',
  },
]

export default function GuidesPage() {
  return (
    <>
      <SchemaMarkup schemas={[webPageSchema, breadcrumbSchema]} />
      <div className="page-hero">
        <div className="page-hero-inner">
          <p className="badge-line">FiberTrade Guides</p>
          <h1>Buyer guides to synthetic fiber</h1>
          <p className="desc">Technical, no-fluff guides to specifying, sourcing and certifying PET, PP and PA staple fiber and filament yarn. Written for buyers, spinners and manufacturers who need to get the spec right the first time.</p>
        </div>
      </div>

      <section className="content-section">
        <div className="content-inner">
          <div className="info-grid">
            {GUIDES.map((g) => (
              <Link key={g.href} href={g.href} style={{ textDecoration: 'none' }}>
                <div className="info-card" style={{ cursor: 'pointer', height: '100%' }}>
                  <div className="card-icon">{g.icon}</div>
                  <h3>{g.title}</h3>
                  <p>{g.desc}</p>
                  <span style={{ color: 'var(--copper)', fontWeight: 600, fontSize: '13px', display: 'inline-block', marginTop: '14px' }}>Read guide →</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <div className="cta-section">
        <h2>Ready to source fiber by spec?</h2>
        <p>Join FiberTrade and trade PET, PP and PA fiber with verified counterparties.</p>
        <a href="/contact" className="btn-primary">Join the marketplace</a>
      </div>
    </>
  )
}
