import type { ReactNode } from 'react'

type PageHeroProps = {
  kicker: string
  title: ReactNode
  lede: string
  children?: ReactNode
}

export function PageHero({ kicker, title, lede, children }: PageHeroProps) {
  return (
    <section className="page-hero">
      <div className="container page-hero-inner">
        <span className="kicker">{kicker}</span>
        <h1>{title}</h1>
        <p className="page-lede">{lede}</p>
        {children}
      </div>
    </section>
  )
}
