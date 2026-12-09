export type Review = {
  name: string
  area: string
  rating: number
  quote: string
}

export const reviews: Review[] = [
  {
    name: 'Sari Wulandari',
    area: 'Bulusan',
    rating: 5,
    quote:
      'Cucian saya wangi dan lipatannya rapi. Pesan lewat WhatsApp juga dibalas cepat. Harga Rp5.000 per kg sangat masuk akal untuk hasilnya.',
  },
  {
    name: 'Dimas Prakoso',
    area: 'Tembalang',
    rating: 5,
    quote:
      'Awalnya coba sekali, sekarang jadi langganan. Baju kerja bersih, kerah dan manset ikut bersih. Prosesnya juga nggak lama.',
  },
  {
    name: 'Rina Kusuma',
    area: 'Bulusan',
    rating: 5,
    quote:
      'Tinggal chat, antar cucian, lalu ambil. Nggak pakai aplikasi ribet. Pemiliknya ramah dan menjelaskan dengan detail.',
  },
  {
    name: 'Andi Saputra',
    area: 'Tembalang',
    rating: 4,
    quote:
      'Handuk dan seprai jadi lebih lembut, nggak ada bau apek. Recommended buat yang malas antre di laundry lain.',
  },
  {
    name: 'Nadia Pramesti',
    area: 'Tembalang',
    rating: 5,
    quote:
      'Pakaian anak saya dicuci bersih, warnanya tetap bagus. Yang penting harganya jelas per kilo, jadi nggak ada kejutan.',
  },
  {
    name: 'Fajar Nugroho',
    area: 'Bulusan',
    rating: 5,
    quote:
      'Antar cucian pagi, sore sudah bisa diambil. Komunikasinya enak lewat WhatsApp. Terima kasih Berkah Laundry!',
  },
]

export const averageRating =
  reviews.reduce((total, review) => total + review.rating, 0) / reviews.length

export const averageRatingLabel = averageRating.toFixed(1).replace('.', ',')

export const reviewCount = reviews.length
