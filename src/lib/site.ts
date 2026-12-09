export const site = {
  name: 'Berkah Laundry',
  tagline: 'Laundry kiloan di Tembalang',
  description:
    'Laundry kiloan Rp5.000 per kg di Bulusan, Tembalang. Pesan langsung via WhatsApp, tanpa aplikasi.',
  address:
    'Jl. Gondang Timur IV No.60, Bulusan, Kec. Tembalang, Kota Semarang, Jawa Tengah 50277',
  addressShort: 'Bulusan, Kec. Tembalang, Semarang',
  phoneDisplay: '0858-6876-1436',
  phoneIntl: '+62 858-6876-1436',
  waNumber: '6285868761436',
  pricePerKg: 5000,
  priceDisplay: 'Rp5.000',
  defaultWaMessage:
    'Halo Berkah Laundry, saya ingin pesan laundry. Bisa dibantu informasinya?',
} as const

export const waHref = (message: string = site.defaultWaMessage) =>
  `https://wa.me/${site.waNumber}?text=${encodeURIComponent(message)}`

export const mapsQuery = encodeURIComponent(site.address)

export const mapsHref = `https://www.google.com/maps/search/?api=1&query=${mapsQuery}`

export const mapsEmbedHref = `https://maps.google.com/maps?q=${mapsQuery}&t=&z=16&ie=UTF8&iwloc=&hl=id&output=embed`
