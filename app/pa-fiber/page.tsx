import type { Metadata } from 'next'
import ProductLinePage from '../../components/ProductLinePage'
import { getProductLine } from '../../lib/product-lines'

export const metadata: Metadata = {
  alternates: { canonical: 'https://www.fibertrade.com/pa-fiber/' },
  title: 'PA Fiber — Polyamide 6 / 6.6 Staple Fiber & Filament Yarn',
  description:
    'Polyamide 6 and 6.6 staple fiber and technical filament yarn on FiberTrade. Carpet, technical textile and industrial spinning grades.',
}

export default function Page() {
  const line = getProductLine('pa-fiber')!
  return <ProductLinePage line={line} />
}
