import { Link } from '@tanstack/react-router'

type LogoProps = {
  className?: string
}

export function BrandMark({ className }: { className?: string }) {
  return (
    <span className={className ? `brand-mark ${className}` : 'brand-mark'} aria-hidden="true">
      <svg viewBox="0 0 44 44">
        <rect width="44" height="44" rx="14" fill="currentColor" />
        <circle cx="22" cy="24.5" r="9.4" fill="none" stroke="#fffaf2" strokeWidth="2.2" />
        <circle cx="22" cy="24.5" r="3.2" fill="#fffaf2" />
        <circle cx="33" cy="11.5" r="3.1" fill="#f2b544" />
        <circle cx="37" cy="18" r="1.6" fill="#fffaf2" opacity=".65" />
        <path
          d="M13 16.5c2-1.5 4-2.2 6.3-2.2"
          fill="none"
          stroke="#fffaf2"
          strokeWidth="2"
          strokeLinecap="round"
          opacity=".55"
        />
      </svg>
    </span>
  )
}

export function Logo({ className }: LogoProps) {
  return (
    <Link
      to="/"
      className={className ? `brand ${className}` : 'brand'}
      aria-label="Berkah Laundry — Beranda"
    >
      <BrandMark />
      <span className="brand-copy">
        <span className="brand-name">Berkah</span>
        <span className="brand-sub">Laundry</span>
      </span>
    </Link>
  )
}
