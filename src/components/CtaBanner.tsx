import type { ReactNode } from 'react'
import { WhatsAppButton } from './WhatsAppButton'

type CtaBannerProps = {
  title: ReactNode
  lede: string
  label?: string
}

export function CtaBanner({ title, lede, label = 'Pesan via WhatsApp' }: CtaBannerProps) {
  return (
    <section className="section">
      <div className="container">
        <div className="cta-banner">
          <div className="cta-banner-copy">
            <span className="kicker kicker--light">Pesan sekarang</span>
            <h2>{title}</h2>
            <p>{lede}</p>
          </div>
          <WhatsAppButton className="btn--sun" label={label} />
        </div>
      </div>
    </section>
  )
}
