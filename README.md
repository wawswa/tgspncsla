# Berkah Laundry

Website profil dan pemesanan Berkah Laundry, laundry kiloan di Bulusan, Tembalang, Semarang.

- Tarif: **Rp5.000 / kg**
- Pemesanan: WhatsApp **0858-6876-1436**
- Alamat: **Jl. Gondang Timur IV No.60, Bulusan, Kec. Tembalang, Kota Semarang, Jawa Tengah 50277**

## Stack

- React 19 + TypeScript
- TanStack Router (file-based routes, code splitting)
- Vite

## Perintah

```bash
npm install
npm run dev
npm run typecheck
npm run build
npm run preview
```

## Struktur konten

- `src/lib/site.ts` — nama bisnis, alamat, nomor WhatsApp, tarif, tautan peta, dan pesan WhatsApp otomatis.
- `src/data/reviews.ts` — ulasan pelanggan (contoh/generated, silakan ganti dengan ulasan asli).
- `src/data/faq.ts` — daftar FAQ di halaman Kontak.
- `src/routes/` — halaman: `/`, `/tentang`, `/harga`, `/ulasan`, `/kontak`.
- `public/images/` — foto hero, foto tentang, dan gambar OG.

## Deploy

Build menghasilkan output statis di `dist/`. `vercel.json` menyertakan rewrite SPA agar rute TanStack Router tetap bekerja saat halaman di-refresh langsung.
