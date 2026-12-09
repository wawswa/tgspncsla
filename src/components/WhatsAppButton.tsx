import { Icon } from './Icon'
import { waHref } from '../lib/site'

type WhatsAppButtonProps = {
  label?: string
  message?: string
  className?: string
  size?: number
  onClick?: () => void
}

export function WhatsAppButton({
  label = 'Pesan via WhatsApp',
  message,
  className,
  size = 18,
  onClick,
}: WhatsAppButtonProps) {
  return (
    <a
      className={className ? `btn btn--primary ${className}` : 'btn btn--primary'}
      href={waHref(message)}
      target="_blank"
      rel="noopener noreferrer"
      onClick={onClick}
    >
      <Icon name="whatsapp" size={size} />
      <span>{label}</span>
    </a>
  )
}
