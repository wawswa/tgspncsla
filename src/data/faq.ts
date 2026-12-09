import { site } from '../lib/site'

export type Faq = {
  question: string
  answer: string
}

export const faqs: Faq[] = [
  {
    question: 'Bagaimana cara memesan?',
    answer: `Pesan langsung lewat WhatsApp ${site.phoneDisplay}. Sebutkan perkiraan jumlah cucian dan kapan kamu ingin mengantarnya ke lokasi.`,
  },
  {
    question: 'Berapa tarif laundry-nya?',
    answer:
      'Rp5.000 per kilogram. Berat cucian ditimbang saat serah terima, lalu dikalikan tarif per kilogram.',
  },
  {
    question: 'Apakah bisa antar-jemput?',
    answer:
      'Silakan tanyakan ketersediaan antar-jemput lewat WhatsApp. Kami akan menjelaskan pilihan yang sedang tersedia untuk area kamu.',
  },
  {
    question: 'Berapa lama pengerjaannya?',
    answer:
      'Tergantung jumlah dan kondisi cucian. Estimasi pengerjaan akan diinformasikan saat kamu memesan lewat WhatsApp.',
  },
  {
    question: 'Bagaimana cara pembayarannya?',
    answer:
      'Metode pembayaran dikonfirmasi langsung saat pemesanan. Silakan tanyakan pilihan yang tersedia lewat WhatsApp.',
  },
  {
    question: 'Di mana lokasinya?',
    answer: `${site.address}. Peta lokasi bisa dilihat di halaman kontak ini.`,
  },
]
