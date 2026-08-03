import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import SchemaMarkup from '../../../components/SchemaMarkup'

const articleSchema = {
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline: "What Is Dtex? A Buyer's Guide to Fiber Linear Density",
  author: { '@type': 'Organization', name: 'FiberTrade', url: 'https://www.fibertrade.com' },
  publisher: {
    '@type': 'Organization',
    name: 'FiberTrade',
    logo: { '@type': 'ImageObject', url: 'https://www.fibertrade.com/logo.svg' },
  },
  datePublished: '2026-08-02',
  dateModified: '2026-08-02',
  mainEntityOfPage: { '@type': 'WebPage', '@id': 'https://www.fibertrade.com/guides/what-is-dtex/' },
  about: { '@type': 'Thing', name: 'Linear density (textiles)' },
  keywords: ['dtex', 'denier', 'fiber linear density', 'dtex to denier conversion', 'staple fiber specification'],
}

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'What does dtex mean in fiber?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Dtex (decitex) is a unit of linear density: the mass in grams of 10,000 metres of fiber. A fiber rated at 1.4 dtex weighs 1.4 grams per 10,000 metres of length. Lower dtex means a finer fiber; higher dtex means a thicker, coarser fiber.',
      },
    },
    {
      '@type': 'Question',
      name: 'How do you convert dtex to denier?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Denier is the mass in grams of 9,000 metres of fiber, so denier equals dtex multiplied by 0.9, and dtex equals denier multiplied by 1.111. A 1.5 denier fiber is approximately 1.67 dtex.',
      },
    },
    {
      '@type': 'Question',
      name: 'What dtex is used for nonwoven fiber?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Nonwoven-grade PP and PET staple fiber is commonly specified between 1.7 and 6.7 dtex, with finer deniers used for lightweight hygiene nonwovens and coarser deniers used for structural or filtration nonwovens.',
      },
    },
    {
      '@type': 'Question',
      name: 'Does higher dtex mean stronger fiber?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Higher dtex fiber has more mass per unit length and typically carries higher absolute tenacity, but strength also depends on polymer type, draw ratio and cross-section. Dtex alone does not determine tensile strength; it determines fiber thickness.',
      },
    },
  ],
}

const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'FiberTrade', item: 'https://www.fibertrade.com' },
    { '@type': 'ListItem', position: 2, name: 'Guides', item: 'https://www.fibertrade.com/guides/' },
    { '@type': 'ListItem', position: 3, name: 'What Is Dtex?', item: 'https://www.fibertrade.com/guides/what-is-dtex/' },
  ],
}

export const metadata: Metadata = {
  alternates: { canonical: 'https://www.fibertrade.com/guides/what-is-dtex/' },
  title: "What Is Dtex? A Buyer's Guide to Fiber Linear Density",
  description:
    'Dtex explained: what it measures, how to convert dtex to denier, typical dtex ranges by application, and why linear density is the spec that determines whether a fiber fits your spinning line.',
}

export default function WhatIsDtexGuide() {
  return (
    <>
      <SchemaMarkup schemas={[articleSchema, faqSchema, breadcrumbSchema]} />
      <div className="page-hero">
        <div className="page-hero-inner">
          <p className="section-label">FiberTrade Guide</p>
          <h1>What Is Dtex?<br /><span>A Buyer&apos;s Guide to Fiber Linear Density</span></h1>
          <p className="desc">Dtex is the single most important number on a synthetic fiber spec sheet. Get it wrong and the fiber will not run on your line, will not blend correctly, or will not meet the end-product feel and performance you need. Here is what it means and how to use it.</p>
        </div>
      </div>

      <section className="content-section">
        <div className="content-inner">
          <h2>What dtex actually measures</h2>
          <p>
            Dtex, short for decitex, is a unit of linear density: the mass, in grams, of 10,000 metres of a single fiber filament. It is not a measure of diameter, and it is not a measure of strength on its own. It is simply weight per unit length, and it is the standard way the global fiber industry specifies how fine or coarse a fiber is.
          </p>
          <p>
            A 1.4 dtex fiber weighs 1.4 grams for every 10,000 metres of continuous length. A 17 dtex fiber, common in geotextile and technical applications, weighs more than ten times as much per unit length and is correspondingly thicker and coarser to the touch. The lower the dtex number, the finer the fiber; the higher the number, the coarser it is.
          </p>
          <p>
            Because dtex is a ratio of mass to length rather than a physical measurement of diameter, it does not vary with polymer density the way a direct diameter measurement would. This is exactly why the textile and technical fiber industries adopted it as the standard unit: it lets buyers compare fiber fineness across different polymer types, including <Link href="/pet-fiber">PET</Link>, <Link href="/pp-fiber">PP</Link> and <Link href="/pa-fiber">PA</Link>, on a consistent basis.
          </p>

          <Image
            src="/images/guide-dtex-fiber-macro.jpg"
            alt="Macro photograph of a caliper measuring the diameter of individual staple fiber filaments in a lab setting"
            width={1376}
            height={768}
            style={{ width: '100%', height: 'auto', borderRadius: '10px', margin: '32px 0' }}
          />

          <h2 style={{ marginTop: '40px' }}>Dtex vs denier: the conversion</h2>
          <p>
            Denier is an older, related unit still used widely in North America and in some technical and carpet-fiber specifications. Denier is defined as the mass in grams of 9,000 metres of fiber, rather than 10,000 metres. The conversion between the two is fixed and simple:
          </p>
          <div className="price-table-wrap">
            <table className="specs-table">
              <thead>
                <tr>
                  <th>To convert</th>
                  <th>Formula</th>
                  <th>Example</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Denier to dtex</td>
                  <td className="mono">dtex = denier &times; 1.111</td>
                  <td className="mono">1.5 denier &asymp; 1.67 dtex</td>
                </tr>
                <tr>
                  <td>Dtex to denier</td>
                  <td className="mono">denier = dtex &times; 0.9</td>
                  <td className="mono">1.67 dtex &asymp; 1.5 denier</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p style={{ marginTop: '16px' }}>
            Because the two units differ by a fixed ratio (10,000 metres versus 9,000 metres of reference length), any spec sheet quoted in denier can be converted to dtex with a single multiplication, and vice versa. When comparing quotes from different suppliers, always confirm which unit is being used: a supplier quoting "1.5" without specifying dtex or denier is leaving real ambiguity on the table.
          </p>

          <h2 style={{ marginTop: '40px' }}>Typical dtex ranges by application</h2>
          <p>Different end uses call for very different linear densities. As a general reference across PET, PP and PA staple fiber:</p>
          <div className="price-table-wrap">
            <table className="specs-table">
              <thead>
                <tr>
                  <th>Application</th>
                  <th>Typical dtex range</th>
                  <th>Why</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Hygiene / lightweight nonwoven</td>
                  <td className="mono">1.2&ndash;2.2 dtex</td>
                  <td>Fine fiber gives softness and low basis weight for diapers, wipes and medical nonwovens.</td>
                </tr>
                <tr>
                  <td>Spinning (staple to yarn)</td>
                  <td className="mono">1.3&ndash;3.3 dtex</td>
                  <td>Fine, consistent fiber spins cleanly into yarn with fewer breaks on ring or open-end frames.</td>
                </tr>
                <tr>
                  <td>Filling / hometextile</td>
                  <td className="mono">4&ndash;15 dtex</td>
                  <td>Coarser hollow-profile fiber gives loft and resilience for pillows and duvets without matting.</td>
                </tr>
                <tr>
                  <td>Nonwoven (structural, filtration)</td>
                  <td className="mono">3.3&ndash;6.7 dtex</td>
                  <td>Mid-range dtex balances strength, air permeability and processability on carding lines.</td>
                </tr>
                <tr>
                  <td>Geotextile / technical</td>
                  <td className="mono">6&ndash;28 dtex</td>
                  <td>Coarse, high-tenacity fiber is needed for soil stabilization, drainage and industrial felts.</td>
                </tr>
                <tr>
                  <td>Carpet (PA staple)</td>
                  <td className="mono">15&ndash;22 dtex</td>
                  <td>Coarse fiber gives the bulk, resilience and abrasion resistance carpet pile requires.</td>
                </tr>
              </tbody>
            </table>
          </div>

          <h2 style={{ marginTop: '40px' }}>Why dtex matters more than most buyers expect</h2>
          <p>
            Dtex determines how a fiber will behave through every downstream process. On a spinning frame, fiber that is too coarse for the intended yarn count will not draft evenly and will produce an uneven, weak yarn. On a nonwoven carding line, fiber that is too fine for the target basis weight will not open and card cleanly, leading to neps and uneven web formation. In filling applications, fiber that is too fine will mat down and lose loft after a handful of wash cycles.
          </p>
          <p>
            Dtex also interacts with cut length and crimp. A given dtex fiber cut too long for the processing equipment will tangle; cut too short, it will fly and generate excessive waste. Crimp frequency and amplitude are usually tuned to a specific dtex range to give the right bulk without over-compacting. This is why a genuine spec on FiberTrade always lists dtex alongside cut length, profile and crimp, rather than dtex in isolation.
          </p>
          <p>
            When comparing suppliers, always confirm the dtex is a controlled specification with a stated tolerance (commonly &plusmn;5 to &plusmn;10 percent for staple fiber), not just a nominal target. Variation outside tolerance is one of the most common causes of processing complaints in the staple fiber trade, and it is exactly the kind of detail that gets lost when fiber is described only as "polyester fiber" rather than specified by dtex, cut length and profile.
          </p>
          <p>
            Dtex is also independent of fiber origin: virgin, semi-virgin and regenerated grades are all specified and traded by the same dtex ranges, though origin can affect how tight a dtex tolerance is achievable in practice. See our <Link href="/guides/virgin-vs-semi-virgin-vs-regenerated-fiber">virgin vs semi-virgin vs regenerated fiber guide</Link> for how origin affects achievable spec range, and our <Link href="/guides/staple-fiber-vs-filament-yarn">staple fiber vs filament yarn guide</Link> for how dtex applies differently once fiber is spun into yarn.
          </p>
        </div>
      </section>

      <div className="cta-section">
        <h2>Source fiber by exact dtex</h2>
        <p>Filter listings by dtex, cut length, profile and origin with the FiberTrade Fiber Finder.</p>
        <div style={{ display: 'flex', gap: '16px', justifyContent: 'center', flexWrap: 'wrap' }}>
          <Link href="/marketplace" className="btn-primary">Open the Fiber Finder</Link>
          <Link href="/guides" className="btn-secondary">More guides</Link>
        </div>
      </div>
    </>
  )
}
