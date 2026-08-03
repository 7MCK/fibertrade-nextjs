import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import SchemaMarkup from '../../../components/SchemaMarkup'

const articleSchema = {
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline: "Virgin vs Semi-Virgin vs Regenerated Fiber: What's the Difference",
  author: { '@type': 'Organization', name: 'FiberTrade', url: 'https://www.fibertrade.com' },
  publisher: {
    '@type': 'Organization',
    name: 'FiberTrade',
    logo: { '@type': 'ImageObject', url: 'https://www.fibertrade.com/logo.svg' },
  },
  datePublished: '2026-08-02',
  dateModified: '2026-08-02',
  mainEntityOfPage: { '@type': 'WebPage', '@id': 'https://www.fibertrade.com/guides/virgin-vs-semi-virgin-vs-regenerated-fiber/' },
  about: { '@type': 'Thing', name: 'Synthetic fiber origin classification' },
  keywords: ['virgin fiber', 'semi-virgin fiber', 'regenerated fiber', 'rPET vs virgin PET', 'recycled polyester fiber grades'],
}

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'What is virgin fiber?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Virgin fiber is made entirely from newly polymerized resin, with no recycled or reprocessed input. It offers the most consistent quality and the widest range of achievable specifications, since the polymer has not been through a prior thermal or mechanical processing cycle.',
      },
    },
    {
      '@type': 'Question',
      name: 'What is semi-virgin fiber?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Semi-virgin fiber is produced from a blend of virgin resin and recycled or reprocessed input, typically post-industrial waste such as edge trim, off-spec fiber or polymerization byproduct, rather than post-consumer waste. It sits between virgin and fully regenerated grades on both cost and sustainability profile.',
      },
    },
    {
      '@type': 'Question',
      name: 'What is regenerated fiber?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Regenerated fiber is made from recycled input, most commonly post-consumer PET bottles or post-consumer/post-industrial textile waste, that has been mechanically or chemically reprocessed back into fiber-grade polymer. GRS certification verifies the recycled content and chain of custody for these grades.',
      },
    },
    {
      '@type': 'Question',
      name: 'Is regenerated fiber lower quality than virgin fiber?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Not inherently. Well-processed regenerated fiber, particularly from mechanically recycled bottle-grade PET, can match virgin fiber on most physical specs. However, regenerated fiber generally has a narrower achievable range for high-tenacity or highly technical grades because recycled input carries more intrinsic viscosity variation than virgin resin.',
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
    { '@type': 'ListItem', position: 3, name: 'Virgin vs Semi-Virgin vs Regenerated Fiber', item: 'https://www.fibertrade.com/guides/virgin-vs-semi-virgin-vs-regenerated-fiber/' },
  ],
}

export const metadata: Metadata = {
  alternates: { canonical: 'https://www.fibertrade.com/guides/virgin-vs-semi-virgin-vs-regenerated-fiber/' },
  title: "Virgin vs Semi-Virgin vs Regenerated Fiber: What's the Difference",
  description:
    'What separates virgin, semi-virgin and regenerated synthetic fiber: input source, processing, typical spec ranges, cost, and what each origin means for a sustainability claim.',
}

export default function OriginGuide() {
  return (
    <>
      <SchemaMarkup schemas={[articleSchema, faqSchema, breadcrumbSchema]} />
      <div className="page-hero">
        <div className="page-hero-inner">
          <p className="section-label">FiberTrade Guide</p>
          <h1>Virgin vs Semi-Virgin<br /><span>vs Regenerated Fiber</span></h1>
          <p className="desc">Three origin categories, three different cost and performance profiles. Here is what actually separates them, and how to choose between them for your application.</p>
        </div>
      </div>

      <section className="content-section">
        <div className="content-inner">
          <h2>Virgin fiber</h2>
          <p>
            Virgin fiber is produced entirely from newly polymerized resin: <Link href="/pet-fiber">PET</Link>, <Link href="/pp-fiber">PP</Link> or <Link href="/pa-fiber">PA</Link> that has never been through a prior use cycle or reprocessing step. Because the polymer chain has not been degraded by a previous melt cycle, virgin resin offers the most predictable and widest achievable range of intrinsic viscosity, molecular weight distribution and melt flow, which translates directly into the widest range of specifiable fiber properties: finer achievable <Link href="/guides/what-is-dtex">dtex</Link>, higher achievable tenacity, and the tightest lot-to-lot consistency.
          </p>

          <Image
            src="/images/guide-virgin-regenerated-pellets.jpg"
            alt="Close-up of virgin and regenerated polymer resin pellets used as feedstock for staple fiber production"
            width={1376}
            height={768}
            style={{ width: '100%', height: 'auto', borderRadius: '10px', margin: '32px 0' }}
          />
          <p>
            Virgin fiber is the default choice for technical and high-performance applications, such as high-tenacity industrial yarn, fine hygiene-grade nonwoven fiber, and any application where consistent, guaranteed physical properties matter more than input cost or recycled-content credentials.
          </p>

          <h2 style={{ marginTop: '40px' }}>Semi-virgin fiber</h2>
          <p>
            Semi-virgin fiber is produced from a blend of virgin resin and recycled or reprocessed input, most commonly post-industrial material such as polymerization byproduct, edge trim from film or fiber production, or off-spec resin that did not meet virgin-grade tolerances but is chemically clean and well-characterized. This is distinct from post-consumer regenerated fiber, since the input has typically never left the industrial supply chain.
          </p>
          <p>
            Because the recycled fraction in semi-virgin fiber is post-industrial rather than post-consumer, it generally carries less contamination risk and less intrinsic viscosity variation than post-consumer recycled input, allowing semi-virgin grades to sit closer to virgin fiber on consistency while offering a modest cost and sustainability advantage. Semi-virgin fiber typically does not qualify for GRS certification unless the post-industrial content meets GRS's recycled-input definitions, so buyers should confirm certification status rather than assume it from the "semi-virgin" label alone.
          </p>

          <h2 style={{ marginTop: '40px' }}>Regenerated fiber</h2>
          <p>
            Regenerated fiber is made from recycled input that has been mechanically or chemically reprocessed back into fiber-grade polymer. For PET, this is overwhelmingly post-consumer bottle waste, sorted, washed, flaked and either directly melt-spun (mechanical recycling) or depolymerized and re-polymerized (chemical recycling) before being spun into fiber. For PP, input is more commonly post-industrial and post-consumer packaging waste.
          </p>
          <p>
            Mechanically recycled regenerated fiber can match virgin fiber closely on many physical specs, particularly for mid-range dtex nonwoven and filling applications, but the recycled input carries more inherent intrinsic-viscosity and color variation than virgin resin, which narrows the achievable range for very fine dtex or very high-tenacity technical grades. Chemically recycled (depolymerized) regenerated fiber can approach virgin-equivalent consistency at a higher production cost.
          </p>
          <p>
            Genuine regenerated fiber grades carry GRS certification with a Transaction Certificate verifying the recycled content and chain of custody; see our <Link href="/guides/grs-certification-explained">GRS certification guide</Link> for how that verification actually works.
          </p>

          <h2 style={{ marginTop: '40px' }}>Choosing between them</h2>
          <div className="price-table-wrap">
            <table className="specs-table">
              <thead>
                <tr>
                  <th>Factor</th>
                  <th>Virgin</th>
                  <th>Semi-virgin</th>
                  <th>Regenerated</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Input source</td>
                  <td>New polymer only</td>
                  <td>Virgin blended with post-industrial</td>
                  <td>Post-consumer / post-industrial recycled</td>
                </tr>
                <tr>
                  <td>Consistency</td>
                  <td>Highest</td>
                  <td>High</td>
                  <td>Good, wider tolerance typical</td>
                </tr>
                <tr>
                  <td>Achievable dtex range</td>
                  <td>Widest, finest available</td>
                  <td>Wide</td>
                  <td>Narrower at the fine end</td>
                </tr>
                <tr>
                  <td>Typical certification</td>
                  <td>None required</td>
                  <td>Case by case</td>
                  <td>GRS with Transaction Certificate</td>
                </tr>
                <tr>
                  <td>Best fit</td>
                  <td>Technical, high-tenacity, fine nonwoven</td>
                  <td>Cost-sensitive general nonwoven, filling</td>
                  <td>Sustainability-driven programs, general nonwoven, filling</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p style={{ marginTop: '16px' }}>
            On FiberTrade, every listing states its origin (virgin, semi-virgin or regenerated) explicitly, and the Fiber Finder lets buyers filter by origin alongside dtex, cut length and profile, so origin is never a guessing game buried in a data sheet.
          </p>
        </div>
      </section>

      <div className="cta-section">
        <h2>Filter fiber by origin</h2>
        <p>Use the Fiber Finder to filter listings by virgin, semi-virgin or regenerated origin.</p>
        <div style={{ display: 'flex', gap: '16px', justifyContent: 'center', flexWrap: 'wrap' }}>
          <Link href="/marketplace" className="btn-primary">Open the Fiber Finder</Link>
          <Link href="/guides" className="btn-secondary">More guides</Link>
        </div>
      </div>
    </>
  )
}
