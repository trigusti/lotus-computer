export const products = [
  {
    slug: 'lenovo-thinkpad-e14-gen2',
    nama: 'Lenovo ThinkPad E14 Gen 2',
    harga: 'Rp 4.500.000',
    hargaAngka: 4500000,
    kondisi: 'Bekas - Kondisi Baik',
    garansi: '2 Minggu Garansi Toko',
    merek: 'Lenovo',
    spesifikasi: {
      prosesor: 'Intel Core i5-1135G7 (Gen 11)',
      ram: '8 GB DDR4',
      storage: '256 GB SSD NVMe',
      layar: '14 inci FHD IPS Anti-Glare',
      os: 'Windows 11 Home (Lisensi Asli)',
      baterai: 'Health 85%+',
      bobot: '1.77 kg',
    },
    deskripsi: 'Laptop bisnis andalan dari Lenovo seri ThinkPad, terkenal tangguh dan tahan lama. Prosesor Gen 11, layar anti-glare nyaman di mata, cocok untuk kerja, kuliah, dan produktivitas harian.',
    foto: [
      'https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=800&q=80',
      'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=800&q=80',
      'https://images.unsplash.com/photo-1525547719571-a2d4ac8945e2?w=800&q=80',
    ],
    linkWhatsApp: 'https://wa.me/620811325330?text=Halo%20Lotus%20Computer%2C%20saya%20tertarik%20dengan%20Lenovo%20ThinkPad%20E14%20Gen%202.%20Apakah%20masih%20tersedia%3F',
    linkShopee: 'https://shopee.co.id/lotuscomputer',
    linkTokopedia: 'https://tokopedia.com/lotuscomputer',
  },
  {
    slug: 'macbook-air-m1',
    nama: 'MacBook Air M1 (2020)',
    harga: 'Rp 8.900.000',
    hargaAngka: 8900000,
    kondisi: 'Bekas - Kondisi Sangat Baik',
    garansi: '2 Minggu Garansi Toko',
    merek: 'Apple',
    spesifikasi: {
      prosesor: 'Apple M1 (8-core CPU, 7-core GPU)',
      ram: '8 GB Unified Memory',
      storage: '256 GB SSD',
      layar: '13.3 inci Retina IPS',
      os: 'macOS Ventura / Sonoma',
      baterai: 'Health 88%+',
      bobot: '1.29 kg',
    },
    deskripsi: 'MacBook Air M1 generasi pertama chip Apple Silicon — performa kencang, baterai tahan lama hingga 15 jam, dan bobot ringan. Pilihan terbaik untuk kreator konten, desainer, dan profesional.',
    foto: [
      'https://images.unsplash.com/photo-1611186871348-b1ce696e52c9?w=800&q=80',
      'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=800&q=80',
      'https://images.unsplash.com/photo-1541807084-5c52b6b3adef?w=800&q=80',
    ],
    linkWhatsApp: 'https://wa.me/620811325330?text=Halo%20Lotus%20Computer%2C%20saya%20tertarik%20dengan%20MacBook%20Air%20M1%20(2020).%20Apakah%20masih%20tersedia%3F',
    linkShopee: 'https://shopee.co.id/lotuscomputer',
    linkTokopedia: 'https://tokopedia.com/lotuscomputer',
  },
  {
    slug: 'asus-vivobook-14',
    nama: 'ASUS VivoBook 14 (A416)',
    harga: 'Rp 3.200.000',
    hargaAngka: 3200000,
    kondisi: 'Bekas - Kondisi Baik',
    garansi: '2 Minggu Garansi Toko',
    merek: 'ASUS',
    spesifikasi: {
      prosesor: 'Intel Core i3-1115G4 (Gen 11)',
      ram: '8 GB DDR4',
      storage: '512 GB SSD',
      layar: '14 inci FHD IPS NanoEdge',
      os: 'Windows 11 Home (Lisensi Asli)',
      baterai: 'Health 80%+',
      bobot: '1.5 kg',
    },
    deskripsi: 'Laptop ringan dan terjangkau untuk pelajar dan mahasiswa. Storage 512 GB SSD lega, layar NanoEdge tipis elegan, dan performa harian yang cukup untuk tugas, browsing, dan streaming.',
    foto: [
      'https://images.unsplash.com/photo-1593642632559-0c6d3fc62b89?w=800&q=80',
      'https://images.unsplash.com/photo-1603302576837-37561b2e2302?w=800&q=80',
      'https://images.unsplash.com/photo-1484788984921-03950022c9ef?w=800&q=80',
    ],
    linkWhatsApp: 'https://wa.me/620811325330?text=Halo%20Lotus%20Computer%2C%20saya%20tertarik%20dengan%20ASUS%20VivoBook%2014%20(A416).%20Apakah%20masih%20tersedia%3F',
    linkShopee: 'https://shopee.co.id/lotuscomputer',
    linkTokopedia: 'https://tokopedia.com/lotuscomputer',
  },
]

export function getProductBySlug(slug) {
  return products.find((p) => p.slug === slug) || null
}

export function getOtherProducts(slug) {
  return products.filter((p) => p.slug !== slug).slice(0, 2)
}
