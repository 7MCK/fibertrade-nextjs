import type { Metadata } from 'next'
import Link from 'next/link'
import ContactForm from '../components/ContactForm'
import { productLines } from '../lib/product-lines'

export const metadata: Metadata = {
  alternates: { canonical: 'https://www.fibertrade.com/' },
  title: 'FiberTrade: Every Fiber. One Market.',
  description:
    'The marketplace for synthetic staple fiber and filament yarn. PET, PP and PA, across virgin, semi-virgin and regenerated grades, traded between verified counterparties, with spec-matched sourcing and transparent pricing.',
}

const pillars = [
  {
    title: 'Spec-matched sourcing',
    desc: 'Filter and source by dtex, cut length, profile, crimp, color and origin, whether virgin, semi-virgin or regenerated, not generic listings.',
  },
  {
    title: 'Verified counterparties',
    desc: 'KYC-verified producers, traders and buyers. No anonymous listings, no unverifiable claims.',
  },
  {
    title: 'Certified recycled content',
    desc: 'GRS-certified regenerated fiber with traceable claims, from waste bale to fiber thread.',
  },
  {
    title: 'Transparent pricing',
    desc: 'Real market data in a trade historically run on relationship-based, opaque pricing.',
  },
  {
    title: 'Trade to delivery',
    desc: 'Logistics and compliance support so a trade isn\u2019t done until material arrives.',
  },
]

export default function Home() {
  return (
    <>
      {/* HERO */}
      <div className="hero-wrap">
        <div className="hero">
          <div>
            <p className="section-label">The Fiber Marketplace</p>
            <h1>Every fiber.<br /><span>One market.</span></h1>
            <p className="tagline" style={{ color: 'var(--copper-bright)', fontSize: '18px', fontWeight: 600, marginBottom: '16px' }}>Fibre you can prove.</p>
            <p>The marketplace for synthetic staple fiber and filament yarn: PET, PP and PA, virgin, semi-virgin and regenerated grades, connecting fiber producers, traders, spinners and nonwoven/technical manufacturers with verified counterparties and transparent, spec-matched sourcing.</p>
            <div className="hero-btns">
              <a href="#contact" className="btn-primary">Join the marketplace</a>
              <Link href="/prices" className="btn-secondary">View live prices</Link>
            </div>
          </div>
          <div className="price-panel">
            <h3>Live Fiber Indices <span style={{ opacity: 0.6, fontWeight: 400 }}>(sample)</span></h3>
            <div className="price-grid">
              {[
                { name: 'PET Fiber', value: '€1,168', change: '▲ +0.5%', up: true },
                { name: 'PP Fiber', value: '€1,063', change: '▲ +0.3%', up: true },
                { name: 'PA Fiber', value: '€2,103', change: '▲ +0.1%', up: true },
                { name: 'rPET Staple', value: '€1,010', change: '▲ +1.1%', up: true },
                { name: 'PET Filament', value: '€1,360', change: '▼ -0.3%', up: false },
                { name: 'PA66 Staple', value: '€2,150', change: '▲ +0.1%', up: true },
              ].map((m) => (
                <div key={m.name} className="price-item">
                  <div className="price-metal">{m.name}</div>
                  <div className="price-value">{m.value}</div>
                  <div className={`price-change ${m.up ? 'up' : 'down'}`}>{m.change}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* PRODUCT LINES */}
      <section id="products">
        <div className="section-inner">
          <p className="section-label">Product Lines</p>
          <h2 className="section-title">Three fiber types, one marketplace</h2>
          <p className="section-sub">PET, PP and PA staple fiber and filament yarn, across virgin, semi-virgin and regenerated grades, spec-matched for spinning, nonwoven, filling, technical and carpet applications.</p>
          <div className="product-grid">
            {productLines.map((p) => (
              <Link key={p.slug} href={`/${p.slug}`} className="product-card" style={{ borderTopColor: p.color }}>
                <div className="tag" style={{ color: p.color, fontWeight: 600, fontSize: '13px', marginBottom: '10px' }}>{p.short} Fiber</div>
                <h3>{p.name}</h3>
                <div className="tag">{p.tagline}</div>
                <div className="pc-cta" style={{ color: p.color }}>Explore →</div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* PILLARS */}
      <section className="pillars">
        <div className="section-inner">
          <p className="section-label">Why FiberTrade</p>
          <h2 className="section-title">Built on verification, not on faith</h2>
          <p className="section-sub">The fiber trade still runs on phone calls and relationships. FiberTrade brings spec-matched sourcing and institutional-grade trust to every transaction.</p>
          <div className="pillars-grid">
            {pillars.map((p, i) => (
              <div key={p.title} className="pillar-card">
                <div className="pillar-num">{String(i + 1).padStart(2, '0')}</div>
                <h3>{p.title}</h3>
                <p>{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* STATS / PROOF POINTS */}
      <section className="stats-strip">
        <div className="section-inner">
          <p className="section-label" style={{ color: 'var(--copper-bright)' }}>The Opportunity</p>
          <h2 className="section-title" style={{ color: '#fff' }}>A market still running on phone calls</h2>
          <p className="section-sub" style={{ color: '#C7B8AC' }}>Placeholder figures, to be replaced with sourced market data ahead of launch.</p>
          <div className="stats-grid">
            {[
              { num: '$50B+', label: 'Global synthetic staple fiber & filament yarn market size' },
              { num: '50%+', label: 'Of volume still traded through offline channels' },
              { num: '3', label: 'Fiber types covered on one platform' },
              { num: '2026', label: 'FiberTrade launches' },
            ].map((s) => (
              <div key={s.num} className="stat-box">
                <div className="stat-num">{s.num}</div>
                <div className="stat-label">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section>
        <div className="section-inner">
          <p className="section-label">How It Works</p>
          <h2 className="section-title">From listing to settlement in four steps</h2>
          <p className="section-sub">A structured process built for the realities of the fiber trade.</p>
          <div className="steps">
            {[
              { n: '1', title: 'List or discover', desc: 'Producers and traders list verified fiber grades. Buyers browse or use the Fiber Finder to filter by dtex, cut length, profile and origin.' },
              { n: '2', title: 'Verify and connect', desc: 'Both parties complete KYC. FiberTrade confirms certifications and recycled-content claims.' },
              { n: '3', title: 'Agree terms', desc: 'Price, volume, delivery terms and payment structure agreed on-platform with full specification documentation.' },
              { n: '4', title: 'Trade and settle', desc: 'Settlement handled securely, with logistics and compliance support end to end.' },
            ].map((s) => (
              <div key={s.n} className="step">
                <div className="step-num">{s.n}</div>
                <h3>{s.title}</h3>
                <p>{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section className="contact" id="contact">
        <div className="section-inner">
          <div className="contact-inner">
            <div className="contact-info">
              <h2>Get in touch</h2>
              <p>Whether you&apos;re a fiber producer, trader, spinner, nonwoven manufacturer or technical/automotive buyer, we want to hear from you.</p>
              <div className="contact-detail">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#1E9BE9" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/></svg>
                <span>hello@fibertrade.com</span>
              </div>
              <div className="contact-detail">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#1E9BE9" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/></svg>
                <span>Global operations</span>
              </div>
              <div className="contact-detail">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#1E9BE9" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2c2.5 2.5 4 6 4 9.5 0 2-.8 3.8-2 5.3l-2 2.2-2-2.2c-1.2-1.5-2-3.3-2-5.3C8 8 9.5 4.5 12 2Z"/><circle cx="12" cy="10" r="1.6"/><path d="M9 17.5c-1 .7-1.6 1.8-1.6 3.5M15 17.5c1 .7 1.6 1.8 1.6 3.5"/></svg>
                <span>Platform launching 2026</span>
              </div>
            </div>
            <ContactForm />
          </div>
        </div>
      </section>
    </>
  )
}
