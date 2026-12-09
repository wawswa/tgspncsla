const items = [
  'Bersih',
  'Wangi',
  'Rapi',
  'Harga bersahabat',
  'Pesan via WhatsApp',
  'Bulusan · Tembalang',
]

export function Marquee() {
  return (
    <div className="marquee" aria-label="Bersih, wangi, rapi, harga bersahabat">
      <div className="marquee-track">
        {[0, 1].map((group) => (
          <div className="marquee-group" key={group} aria-hidden={group === 1}>
            {items.map((item) => (
              <span className="marquee-item" key={`${group}-${item}`}>
                <span className="marquee-dot" aria-hidden="true" />
                {item}
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}
