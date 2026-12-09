import Link from 'next/link'

export const siteNavigation = [
  { href: '/in-memory-of-ezo', label: 'Remembering Ezo' },
  { href: '/scholarship-fund', label: 'Scholarship Fund' },
  { href: '/memorial-services', label: 'Memorial Services' },
]

export function SiteBrand() {
  return (
    <Link href="/" className="site-brand" aria-label="Ezo4Diego home">
      <span className="site-mark" aria-hidden="true">
        <span className="site-mark-book" />
      </span>
      <span>
        Ezo4Diego<small>Scholarship Fund</small>
      </span>
    </Link>
  )
}
