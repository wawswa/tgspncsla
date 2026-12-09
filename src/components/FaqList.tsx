import { faqs } from '../data/faq'

type FaqListProps = {
  openFirst?: boolean
}

export function FaqList({ openFirst = true }: FaqListProps) {
  return (
    <div className="faq">
      {faqs.map((faq, index) => (
        <details
          className="faq-item"
          key={faq.question}
          open={openFirst && index === 0}
        >
          <summary>
            <span>{faq.question}</span>
          </summary>
          <p>{faq.answer}</p>
        </details>
      ))}
    </div>
  )
}
