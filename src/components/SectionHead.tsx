import type { ReactNode } from 'react'

type SectionHeadProps = {
  kicker: string
  title: ReactNode
  lede?: string
  action?: ReactNode
}

export function SectionHead({ kicker, title, lede, action }: SectionHeadProps) {
  return (
    <div className={action ? 'section-head section-head--split' : 'section-head'}>
      <div className="section-head-copy">
        <span className="kicker">{kicker}</span>
        <h2>{title}</h2>
        {lede && <p className="section-lede">{lede}</p>}
      </div>
      {action}
    </div>
  )
}
