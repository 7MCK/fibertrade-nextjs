import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import SchemaMarkup from '../../../components/SchemaMarkup'

const articleSchema = {
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline: 'GRS Certification Explained: What Recycled Content Claims Actually Mean',
  author: { '@type': 'Organization', name: 'FiberTrade', url: 'https://www.fibertrade.com' },
  publisher: {
    '@type': 'Organization',
    name: 'FiberTrade',
    logo: { '@type': 'ImageObject', url: 'https://www.fibertrade.com/logo.svg' },
  },
  datePublished: '2026-08-02',
  dateModified: '2026-08-02',
  mainEntityOfPage: { '@type': 'WebPage', '@id': 'https://www.fibertrade.com/guides/grs-certification-explained/' },
  about: { '@type': 'Thing', name: 'Global Recycled Standard' },
  keywords: ['GRS certification', 'Global Recycled Standard', 'recycled content claims', 'rPET certification', 'recycled polyester fiber'],
}

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'What does GRS certification verify?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'GRS, the Global Recycled Standard, verifies the recycled content of a product through chain-of-custody tracking from recycled input to finished product, and also audits social, environmental and chemical-use criteria at each certified facility in that chain.',
      },
    },
    {
      '@type': 'Question',
      name: 'Is GRS the same as saying a fiber is recycled?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'No. A supplier can claim recycled content without third-party verification. GRS certification means an accredited certification body has audited the recycled input, the chain of custody, and the production facilities, and issued a Transaction Certificate for that specific shipment.',
      },
    },
    {
      '@type': 'Question',
      name: 'What is the minimum recycled content for GRS certification?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'A product must contain a minimum of 20 percent recycled material to be eligible for GRS certification, though most GRS-certified regenerated fiber on the market carries substantially higher recycled content, often 50 to 100 percent.',
      },
    },
    {
      '@type': 'Question',
      name: 'Who issues GRS certificates?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'GRS is owned and managed by Textile Exchange, a nonprofit standards organization, and certification is carried out by independent, accredited third-party certification bodies, not by Textile Exchange itself.',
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
    { '@type': 'ListItem', position: 3, name: 'GRS Certification Explained', item: 'https://www.fibertrade.com/guides/grs-certification-explained/' },
  ],
}

export const metadata: Metadata = {
  alternates: { canonical: 'https://www.fibertrade.com/guides/grs-certification-explained/' },
  title: 'GRS Certification Explained: What Recycled Content Claims Actually Mean',
  description:
    'What the Global Recycled Standard actually verifies, how chain-of-custody claims work, minimum recycled content thresholds, and how to tell a genuine GRS claim from a marketing claim.',
}

export default function GrsGuide() {
  return (
    <>
      <SchemaMarkup schemas={[articleSchema, faqSchema, breadcrumbSchema]} />
      <div className="page-hero">
        <div className="page-hero-inner">
          <p className="section-label">FiberTrade Guide</p>
          <h1>GRS Certification Explained<br /><span>What Recycled Content Claims Actually Mean</span></h1>
          <p className="desc">"Recycled" is one of the most claimed and least verified words in the fiber trade. GRS certification exists to close that gap. Here is what it actually checks, and what it does not.</p>
        </div>
      </div>

      <section className="content-section">
        <div className="content-inner">
          <h2>What GRS is</h2>
          <p>
            The Global Recycled Standard (GRS) is an international, voluntary certification for products containing recycled material, owned and maintained by Textile Exchange, a nonprofit standards organization focused on textile materials. GRS certifies two things at once: the recycled content of the material, and the social, environmental and chemical practices used at every stage of processing that material into a finished product.
          </p>
          <p>
            For regenerated <Link href="/pet-fiber">PET</Link> and <Link href="/pp-fiber">PP</Link> fiber, GRS is the certification buyers ask for most often, because it is independently audited rather than self-declared, and because the certificate travels with the shipment as a specific, traceable document rather than a general marketing claim.
          </p>

          <Image
            src="/images/guide-grs-recycling-bales.jpg"
            alt="Baled recycled plastic bottles moving on a conveyor into a recycling facility for GRS-certified fiber production"
            width={1376}
            height={768}
            style={{ width: '100%', height: 'auto', borderRadius: '10px', margin: '32px 0' }}
          />

          <h2 style={{ marginTop: '40px' }}>Chain of custody: the part that actually matters</h2>
          <p>
            The core mechanism behind GRS is chain-of-custody tracking. Every facility that handles GRS-certified material, from the recycler processing waste bottles or textile waste into flake or pellet, through the fiber extrusion plant, to any subsequent converter, must hold its own GRS certification and issue a Transaction Certificate (TC) for each shipment of certified material it sells onward.
          </p>
          <p>
            This means a GRS claim on a bale of regenerated PET fiber is not a claim about the fiber alone; it is a claim backed by a documented, auditable chain running back through the extrusion facility to the recycling facility that first processed the waste input. If any link in that chain is not itself GRS-certified, the material cannot legitimately carry a GRS claim forward, even if the recycled content is genuinely there.
          </p>
          <p>
            This is exactly why FiberTrade requires GRS certification and the associated Transaction Certificate to be attached to the listing record for any regenerated-content grade, rather than accepting a supplier's recycled-content percentage as a standalone claim.
          </p>

          <h2 style={{ marginTop: '40px' }}>Recycled content thresholds</h2>
          <p>
            A product needs a minimum of 20 percent recycled material by weight to qualify for GRS certification at all. Above that floor, GRS requires the exact recycled content percentage to be stated and verified rather than rounded or estimated; a fiber certified at 100 percent recycled content must actually contain 100 percent recycled input, verified through mass-balance or physical tracking of material through the supply chain.
          </p>
          <p>
            Most regenerated fiber traded on FiberTrade sits well above the minimum threshold: bottle-flake-derived rPET fiber is commonly 100 percent recycled content, while blended or semi-virgin grades will state a specific percentage, such as 30 percent or 50 percent recycled, rather than using "recycled" as an unqualified label. See our <Link href="/guides/virgin-vs-semi-virgin-vs-regenerated-fiber">virgin vs semi-virgin vs regenerated fiber guide</Link> for how these origin categories differ beyond certification status.
          </p>

          <h2 style={{ marginTop: '40px' }}>What GRS certifies beyond recycled content</h2>
          <p>
            Because GRS certifies facilities as well as materials, certified sites are also audited against social criteria (covering labor practices) and environmental criteria (covering wastewater treatment, energy use and chemical management), plus a restricted substances list covering hazardous chemicals used in processing. A GRS certificate is therefore a broader assurance than a simple recycled-content percentage; it says something about how the material was processed, not just what it is made of.
          </p>

          <h2 style={{ marginTop: '40px' }}>How to tell a real GRS claim from a marketing claim</h2>
          <p>
            A genuine GRS claim comes with a scope certificate for the facility (listing the certified product categories and recycled input types) and a Transaction Certificate for the specific shipment or lot, both of which are issued by an accredited third-party certification body, not by the supplier itself. If a supplier describes material as "GRS certified" but cannot produce a current Transaction Certificate tied to that specific lot, the claim has not actually been verified for that shipment, regardless of whether the facility holds a GRS certificate in general.
          </p>
          <p>
            Buyers sourcing regenerated fiber for brand-owner sustainability programs, in particular, should confirm the Transaction Certificate matches the lot being purchased, since certification is issued per-shipment through the chain-of-custody system rather than as a blanket, ongoing claim independent of any specific transaction.
          </p>
        </div>
      </section>

      <div className="cta-section">
        <h2>Source certified regenerated fiber</h2>
        <p>Every regenerated grade on FiberTrade carries GRS certification, verified before listing.</p>
        <div style={{ display: 'flex', gap: '16px', justifyContent: 'center', flexWrap: 'wrap' }}>
          <Link href="/verification" className="btn-primary">Verification &amp; Certifications</Link>
          <Link href="/guides" className="btn-secondary">More guides</Link>
        </div>
      </div>
    </>
  )
}
