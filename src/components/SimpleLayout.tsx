export function SimpleLayout({
  title,
  intro,
  children,
}: {
  title: string
  intro: string
  children?: React.ReactNode
}) {
  return (
    <>
      <header className="site-page-hero">
        <div className="site-wrap">
          <h1 className="site-display">{title}</h1>
          <p className="site-lede">{intro}</p>
        </div>
      </header>
      {children && (
        <div className="site-wrap site-page-content">{children}</div>
      )}
    </>
  )
}
