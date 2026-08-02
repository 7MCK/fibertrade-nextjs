import type { Metadata } from 'next'
import ProductLinePage from '../../components/ProductLinePage'
import { getProductLine } from '../../lib/product-lines'

export const metadata: Metadata = {
  alternates: { canonical: 'https://www.fibertrade.com/pet-fiber/' },
  title: 'PET Fiber — Virgin & Regenerated Polyester Staple Fiber',
  description:
    'Virgin and regenerated polyester staple fiber and filament yarn on FiberTrade. Solid & hollow profile, siliconized, high-tenacity and flame-retardant grades. 1.3–28 dtex, 32–150mm cut length. GRS-certified regenerated grades.',
}

export default function Page() {
  const line = getProductLine('pet-fiber')!
  return <ProductLinePage line={line} />
}
