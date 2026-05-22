import ProductCard from '../../components/ProductCard'
import { products } from '../../lib/products'
import Link from 'next/link'

export const metadata = {
  title: 'Katalog Laptop Bekas Bergaransi Surabaya',
  description: 'Katalog lengkap laptop bekas bergaransi toko di Lotus Computer Surabaya. ThinkPad, MacBook Air M1, ASUS VivoBook, dan banyak lagi. Cek harga & stok sekarang!',
  alternates: { canonical: 'https://lotuscomputer.com/laptop-bekas/' },
  openGraph: {
    title: 'Katalog Laptop Bekas Bergaransi Surabaya | Lotus Computer',
    description: 'Katalog lengkap laptop bekas bergaransi toko di Lotus Computer Surabaya. ThinkPad, MacBook Air M1, ASUS VivoBook, dan banyak lagi. Cek harga & stok sekarang!',
    url: 'https://lotuscomputer.com/laptop-bekas/',
    locale: 'id_ID',
  },
}

const faq = [
  {
    q: 'Apakah semua laptop bekas di sini bergaransi?',
    a: 'Ya, semua unit laptop bekas yang kami jual sudah melalui pengecekan dan dilengkapi garansi resmi toko selama 2 minggu.',
  },
  {
    q: 'Bisa beli online dan dikirim ke luar Surabaya?',
    a: 'Bisa. Kami melayani pengiriman ke Sidoarjo, Gresik, dan daerah lainnya. Hubungi kami via WhatsApp untuk detail ongkos kirim dan asuransi.',
  },
  {
    q: 'Apakah bisa request spesifikasi atau merek tertentu?',
    a: 'Tentu. Jika unit yang Anda cari belum ada di katalog, hubungi kami dan kami akan berusaha mencarikannya sesuai kebutuhan dan budget Anda.',
  },
]

export default function KatalogPage() {
  return (
    <>
      {/* Header */}
      <section className="bg-[#0A1628] py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Breadcrumb */}
          <nav className="flex items-center gap-2 text-white/40 text-sm mb-6">
            <Link href="/" className="hover:text-white transition-colors">Beranda</Link>
            <span>/</span>
            <span className="text-white">Laptop Bekas</span>
          </nav>
          <h1 className="font-heading font-extrabold text-white text-4xl sm:text-5xl tracking-tighter mb-4">
            Katalog Laptop Bekas<br />
            <span className="text-[#F59E0B]">Bergaransi Surabaya</span>
          </h1>
          <p className="text-white/60 text-lg max-w-2xl leading-relaxed">
            Semua unit telah melalui pengecekan ketat dan dilengkapi garansi toko 2 minggu. Harga transparan, tanpa biaya tersembunyi.
          </p>
        </div>
      </section>

      {/* Grid produk */}
      <section className="py-16 bg-[#FAFAF8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-8">
            <p className="text-gray-500 text-sm">{products.length} produk tersedia</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {products.map((product) => (
              <ProductCard key={product.slug} product={product} />
            ))}
          </div>

          {/* CTA bawah */}
          <div className="mt-14 bg-[#0A1628] rounded-2xl p-8 text-center">
            <h3 className="font-heading font-bold text-white text-2xl mb-3">Tidak menemukan yang dicari?</h3>
            <p className="text-white/60 mb-6">Tanya stok via WhatsApp — kami siap bantu carikan laptop sesuai kebutuhan dan budget Anda.</p>
            <a
              href="https://wa.me/620811325330?text=Halo%20Lotus%20Computer%2C%20saya%20mencari%20laptop%20bekas%20dengan%20spesifikasi%20tertentu.%20Apakah%20bisa%20dibantu%3F"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3.5 bg-[#16A34A] hover:bg-[#15803d] text-white font-semibold rounded-xl transition-colors shadow-[0_4px_14px_rgba(22,163,74,0.35)]"
            >
              Tanya Stok via WhatsApp
            </a>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <h2 className="font-heading font-bold text-[#0A1628] text-2xl sm:text-3xl mb-8 text-center">Pertanyaan Seputar Katalog</h2>
          <div className="space-y-4">
            {faq.map((item, i) => (
              <details key={i} className="group border border-gray-100 rounded-2xl overflow-hidden">
                <summary className="flex items-center justify-between gap-4 px-6 py-5 cursor-pointer list-none font-heading font-semibold text-[#0A1628] hover:text-[#F59E0B] transition-colors">
                  {item.q}
                  <svg className="w-5 h-5 shrink-0 text-gray-400 group-open:rotate-180 transition-transform duration-200" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7"/>
                  </svg>
                </summary>
                <div className="px-6 pb-5 text-gray-500 text-sm leading-relaxed border-t border-gray-50 pt-4">
                  {item.a}
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}

