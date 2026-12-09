import { Footer } from '@/components/Footer'
import { Header } from '@/components/Header'

export function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className="site-shell">
      <a className="site-skip" href="#main-content">
        Skip to content
      </a>
      <Header />
      <main id="main-content" className="flex-auto" tabIndex={-1}>
        {children}
      </main>
      <Footer />
    </div>
  )
}
