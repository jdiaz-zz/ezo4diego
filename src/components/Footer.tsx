import Link from 'next/link'

import { SiteBrand, siteNavigation } from '@/components/SiteBrand'

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="site-wrap footer-inner">
        <SiteBrand />
        <nav aria-label="Footer navigation">
          {siteNavigation.map(({ href, label }) => (
            <Link key={href} href={href}>
              {label}
            </Link>
          ))}
        </nav>
        <small>© {new Date().getFullYear()} Ezo4Diego Scholarship Fund</small>
      </div>
    </footer>
  )
}
