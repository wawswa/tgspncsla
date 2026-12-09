import { mapsEmbedHref, site } from '../lib/site'

type MapEmbedProps = {
  className?: string
}

export function MapEmbed({ className }: MapEmbedProps) {
  return (
    <div className={className ? `map-card ${className}` : 'map-card'}>
      <iframe
        src={mapsEmbedHref}
        title={`Peta lokasi ${site.name}, ${site.addressShort}`}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        allowFullScreen
      />
    </div>
  )
}
