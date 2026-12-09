import { Icon } from './Icon'
import { waHref } from '../lib/site'

export function FloatingWhatsApp() {
  return (
    <a
      className="wa-float"
      href={waHref()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Pesan Berkah Laundry via WhatsApp"
    >
      <Icon name="whatsapp" size={23} />
      <span className="wa-float-label">Pesan via WhatsApp</span>
    </a>
  )
}
