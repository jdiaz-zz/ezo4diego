'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'

import { SiteBrand, siteNavigation } from '@/components/SiteBrand'

export function Header() {
  const pathname = usePathname()

  return (
    <header className="site-header">
      <div className="site-wrap site-header-inner">
        <SiteBrand />
        <nav aria-label="Main navigation">
          {siteNavigation.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              aria-current={pathname === href ? 'page' : undefined}
            >
              {label}
            </Link>
          ))}
        </nav>
        <Link href="/scholarship-fund#give" className="site-button header-give">
          Give <span aria-hidden="true">→</span>
        </Link>
      </div>
    </header>
  )
}
