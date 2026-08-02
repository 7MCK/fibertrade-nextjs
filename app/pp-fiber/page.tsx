import type { Metadata } from 'next'
import ProductLinePage from '../../components/ProductLinePage'
import { getProductLine } from '../../lib/product-lines'

export const metadata: Metadata = {
  alternates: { canonical: 'https://www.fibertrade.com/pp-fiber/' },
  title: 'PP Fiber — Virgin & Regenerated Polypropylene Staple Fiber',
  description:
    'Virgin and regenerated polypropylene staple fiber on FiberTrade. Nonwoven, geotextile, technical and hygiene-grade fiber; mono and bi-component grades. GRS-certified regenerated grades.',
}

export default function Page() {
  const line = getProductLine('pp-fiber')!
  return <ProductLinePage line={line} />
}
