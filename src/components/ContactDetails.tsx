import { Icon } from './Icon'
import { WhatsAppButton } from './WhatsAppButton'
import { mapsHref, site, waHref } from '../lib/site'

export function ContactDetails() {
  return (
    <>
      <ul className="contact-list">
        <li>
          <span className="contact-icon">
            <Icon name="pin" size={20} />
          </span>
          <div>
            <span className="contact-label">Alamat</span>
            <a
              className="contact-value"
              href={mapsHref}
              target="_blank"
              rel="noopener noreferrer"
            >
              {site.address}
            </a>
          </div>
        </li>
        <li>
          <span className="contact-icon">
            <Icon name="whatsapp" size={20} />
          </span>
          <div>
            <span className="contact-label">WhatsApp</span>
            <a
              className="contact-value"
              href={waHref()}
              target="_blank"
              rel="noopener noreferrer"
            >
              {site.phoneDisplay}
            </a>
          </div>
        </li>
      </ul>

      <div className="contact-actions">
        <WhatsAppButton />
        <a
          className="btn btn--ghost"
          href={mapsHref}
          target="_blank"
          rel="noopener noreferrer"
        >
          Buka Google Maps
          <Icon name="arrow" size={17} />
        </a>
      </div>
    </>
  )
}
