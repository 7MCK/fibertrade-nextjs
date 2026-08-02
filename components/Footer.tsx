import Link from 'next/link'
import { FiberTradeMark, FiberTradeWordmark } from './Logo'
import { productLines } from '../lib/product-lines'

export default function Footer() {
  return (
    <footer className="main-footer">
      <div className="footer-inner">
        <div className="footer-top">
          <div className="footer-brand">
            <Link href="/" className="logo">
              <FiberTradeMark size={28} dark />
              <FiberTradeWordmark dark size={18} />
            </Link>
            <p>The marketplace for synthetic staple fiber and filament yarn: PET, PP and PA, virgin, semi-virgin and regenerated grades. Every fiber. One market.</p>
          </div>
          <div className="footer-col">
            <h4>Product Lines</h4>
            <ul>
              {productLines.map((p) => (
                <li key={p.slug}><Link href={`/${p.slug}`}>{p.name}</Link></li>
              ))}
            </ul>
          </div>
          <div className="footer-col">
            <h4>Platform</h4>
            <ul>
              <li><Link href="/prices">Live Prices</Link></li>
              <li><Link href="/marketplace">Marketplace</Link></li>
              <li><Link href="/how-it-works">How It Works</Link></li>
              <li><Link href="/for-buyers">For Buyers</Link></li>
              <li><Link href="/for-sellers">For Sellers</Link></li>
              <li><Link href="/verification">Verification &amp; Certifications</Link></li>
              <li><Link href="/guides">Guides</Link></li>
            </ul>
          </div>
          <div className="footer-col">
            <h4>Company</h4>
            <ul>
              <li><Link href="/about">About</Link></li>
              <li><Link href="/careers">Careers</Link></li>
              <li><Link href="/contact">Contact</Link></li>
              <li><Link href="/privacy">Privacy Policy</Link></li>
              <li><Link href="/terms">Terms of Service</Link></li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <div className="footer-copy">© {new Date().getFullYear()} FiberTrade.com. Every fiber. One market.</div>
          <div className="footer-social">
            <a href="https://www.linkedin.com/company/fibertrade" target="_blank" rel="noopener noreferrer">LinkedIn</a>
            <a href="https://x.com/fibertrade" target="_blank" rel="noopener noreferrer">X</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
