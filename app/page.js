import Image from 'next/image'
import Link from 'next/link'
import ProductCard from '../components/ProductCard'
import { products } from '../lib/products'

export const metadata = {
  title: 'Laptop Bekas Bergaransi Surabaya | Lotus Computer',
  description: 'Beli laptop bekas bergaransi toko di Lotus Computer Surabaya. Stok ThinkPad, MacBook, HP, Dell, ASUS & Acer. Harga transparan, tersedia sewa laptop harian & bulanan.',
  alternates: { canonical: 'https://lotuscomputer.com/' },
  openGraph: {
    title: 'Laptop Bekas Bergaransi Surabaya | Lotus Computer',
    description: 'Beli laptop bekas bergaransi toko di Lotus Computer Surabaya. Stok ThinkPad, MacBook, HP, Dell, ASUS & Acer. Harga transparan, tersedia sewa laptop harian & bulanan.',
    url: 'https://lotuscomputer.com/',
    locale: 'id_ID',
  },
}

const keunggulan = [
  {
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"/>
      </svg>
    ),
    judul: 'Garansi Toko Resmi',
    deskripsi: 'Setiap unit dilengkapi garansi resmi toko yang bisa dipegang langsung, bukan garansi pabrikan.',
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/>
      </svg>
    ),
    judul: 'Harga Transparan',
    deskripsi: 'Tidak ada biaya tersembunyi. Harga yang tertera adalah harga yang Anda bayar.',
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 3H5a2 2 0 00-2 2v4m6-6h10a2 2 0 012 2v4M9 3v18m0 0h10a2 2 0 002-2V9M9 21H5a2 2 0 01-2-2V9m0 0h18"/>
      </svg>
    ),
    judul: 'Stok Lengkap',
    deskripsi: 'ThinkPad, MacBook, HP EliteBook, Dell Latitude, ASUS, Acer — semua ada di sini.',
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"/>
      </svg>
    ),
    judul: 'Melayani Instansi',
    deskripsi: 'Jual grosir dan sewa massal untuk event, ujian CBT, pelatihan, dan kebutuhan kantor.',
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/>
      </svg>
    ),
    judul: 'Pengalaman Sejak 2017',
    deskripsi: 'Lebih dari 8 tahun dipercaya warga Surabaya untuk jual beli dan rental laptop.',
  },
]

const prosesBeli = [
  { step: '01', judul: 'Lihat Katalog', deskripsi: 'Telusuri katalog online atau langsung datang ke toko kami di Jl. Kusuma Bangsa.' },
  { step: '02', judul: 'Pilih Unit', deskripsi: 'Pilih laptop sesuai budget dan kebutuhan. Kami siap bantu rekomendasikan.' },
  { step: '03', judul: 'Cek Kondisi', deskripsi: 'Cek kondisi langsung di toko atau via video call bersama staf kami.' },
  { step: '04', judul: 'Bawa Pulang', deskripsi: 'Bawa pulang laptop pilihan Anda lengkap dengan garansi toko resmi.' },
]

const testimoni = [
  {
    nama: 'Rizki Firmansyah',
    lokasi: 'Surabaya',
    rating: 5,
    pesan: 'Beli ThinkPad E14 di sini, kondisinya mulus banget dan sesuai deskripsi. Pelayanannya ramah, harga transparan. Garansi tokonya bikin tenang. Recommended!',
  },
  {
    nama: 'Dewi Anggraini',
    lokasi: 'Sidoarjo',
    rating: 5,
    pesan: 'MacBook Air M1 yang saya beli bagus sekali, baterai masih health 90%. Proses belinya cepat, langsung WhatsApp langsung direspon. Puas banget!',
  },
  {
    nama: 'PT. Karya Maju',
    lokasi: 'Surabaya',
    rating: 5,
    pesan: 'Sewa 20 unit laptop untuk ujian CPNS perusahaan kami. Semua unit normal, diantar tepat waktu, ada teknisi pendamping. Akan sewa lagi untuk event berikutnya.',
  },
]

const faq = [
  {
    q: 'Berapa lama garansi toko Lotus Computer?',
    a: 'Setiap laptop bekas yang kami jual dilengkapi garansi toko selama 2 minggu. Garansi mencakup kerusakan hardware yang bukan disebabkan oleh kelalaian pengguna.',
  },
  {
    q: 'Apakah bisa tukar tambah laptop lama?',
    a: 'Ya, kami menerima tukar tambah laptop lama. Hubungi kami via WhatsApp dengan foto dan spesifikasi laptop Anda untuk mendapatkan penawaran harga terbaik.',
  },
  {
    q: 'Apakah bisa pesan laptop dengan spesifikasi tertentu?',
    a: 'Bisa! Kami dapat membantu mencarikan unit dengan spesifikasi yang Anda inginkan. Hubungi kami via WhatsApp dan jelaskan kebutuhan serta budget Anda.',
  },
  {
    q: 'Apakah bisa sewa laptop harian untuk event?',
    a: 'Tentu. Kami melayani sewa laptop harian untuk event, seminar, ujian CBT, pelatihan, dan kebutuhan lainnya. Tersedia juga teknisi pendamping selama event berlangsung.',
  },
  {
    q: 'Apakah melayani pengiriman ke luar Surabaya?',
    a: 'Ya, kami melayani pengiriman ke Sidoarjo, Gresik, dan sekitarnya. Untuk luar kota, hubungi kami untuk pembahasan lebih lanjut terkait ongkos kirim dan asuransi pengiriman.',
  },
]

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="relative bg-[#0A1628] overflow-hidden min-h-[85vh] flex items-center">
        {/* Background pattern */}
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-0 right-0 w-[600px] h-[600px] rounded-full bg-[#2563EB] blur-[120px] -translate-y-1/2 translate-x-1/3" />
          <div className="absolute bottom-0 left-0 w-[400px] h-[400px] rounded-full bg-[#2d6289] blur-[100px] translate-y-1/3 -translate-x-1/4" />
        </div>
        <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg width=\'60\' height=\'60\' viewBox=\'0 0 60 60\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cg fill=\'none\' fill-rule=\'evenodd\'%3E%3Cg fill=\'%23ffffff\' fill-opacity=\'0.02\'%3E%3Ccircle cx=\'30\' cy=\'30\' r=\'1\'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')]" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28 grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <div className="inline-flex items-center gap-2 bg-[#F59E0B]/10 border border-[#F59E0B]/20 text-[#F59E0B] text-xs font-semibold px-3 py-1.5 rounded-full mb-6">
              <span className="w-1.5 h-1.5 rounded-full bg-[#F59E0B] animate-pulse" />
              Terpercaya Sejak 2017 · Surabaya
            </div>

            <h1 className="font-heading font-extrabold text-white text-4xl sm:text-5xl lg:text-6xl leading-tight tracking-tighter mb-6">
              Laptop Bekas<br />
              <span className="text-[#F59E0B]">Bergaransi</span><br />
              Surabaya
            </h1>

            <p className="text-white/60 text-lg leading-relaxed mb-8 max-w-lg">
              Lotus Computer — toko laptop bekas terpercaya di Surabaya. Stok lengkap, harga transparan, garansi toko 2 minggu. Melayani individu & instansi.
            </p>

            <div className="flex flex-col sm:flex-row gap-3">
              <Link
                href="/laptop-bekas/"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-[#2563EB] hover:bg-[#1d4ed8] text-white font-semibold rounded-xl transition-colors duration-150 shadow-[0_4px_14px_rgba(37,99,235,0.4)]"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 3H5a2 2 0 00-2 2v4m6-6h10a2 2 0 012 2v4M9 3v18m0 0h10a2 2 0 002-2V9M9 21H5a2 2 0 01-2-2V9m0 0h18"/>
                </svg>
                Lihat Katalog Laptop
              </Link>
              <a
                href="https://wa.me/620811325330"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-[#16A34A] hover:bg-[#15803d] text-white font-semibold rounded-xl transition-colors duration-150 shadow-[0_2px_8px_rgba(22,163,74,0.35)]"
              >
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                </svg>
                Tanya via WhatsApp
              </a>
            </div>

            {/* Stats */}
            <div className="flex flex-wrap gap-8 mt-10 pt-8 border-t border-white/10">
              {[
                { angka: '8+', label: 'Tahun Berpengalaman' },
                { angka: '1000+', label: 'Unit Terjual' },
                { angka: '50+', label: 'Instansi Dilayani' },
              ].map((stat) => (
                <div key={stat.label}>
                  <div className="font-heading font-extrabold text-[#F59E0B] text-2xl">{stat.angka}</div>
                  <div className="text-white/50 text-xs mt-0.5">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Hero image */}
          <div className="relative hidden lg:block">
            <div className="relative rounded-2xl overflow-hidden aspect-[4/3] shadow-[0_24px_80px_rgba(0,0,0,0.4)]">
              <Image
                src="https://images.unsplash.com/photo-1531297484001-80022131f5a1?w=800&q=80"
                alt="Stok laptop bekas bergaransi di Lotus Computer Surabaya"
                fill
                className="object-cover"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0A1628]/60 to-transparent" />
              <div className="absolute inset-0 bg-[#F59E0B]/10 mix-blend-multiply" />
            </div>
            {/* Badge floating */}
            <div className="absolute -bottom-4 -left-4 bg-white rounded-2xl p-4 shadow-[0_8px_24px_rgba(0,0,0,0.15)]">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-[#F59E0B]/10 rounded-xl flex items-center justify-center">
                  <svg className="w-5 h-5 text-[#F59E0B]" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"/>
                  </svg>
                </div>
                <div>
                  <div className="font-heading font-bold text-[#0A1628] text-sm">Garansi Toko</div>
                  <div className="text-gray-500 text-xs">2 Minggu per Unit</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Keunggulan */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <span className="text-[#F59E0B] font-semibold text-sm uppercase tracking-widest">Kenapa Lotus Computer?</span>
            <h2 className="font-heading font-bold text-[#0A1628] text-3xl sm:text-4xl mt-2">Keunggulan Kami</h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {keunggulan.map((item, i) => (
              <div key={i} className="group p-6 rounded-2xl border border-gray-100 hover:border-[#F59E0B]/30 bg-[#FAFAF8] hover:bg-white transition-all duration-200 hover:shadow-[0_4px_16px_rgba(15,27,45,0.08)]">
                <div className="w-12 h-12 bg-[#F59E0B]/10 text-[#F59E0B] rounded-xl flex items-center justify-center mb-4 group-hover:bg-[#F59E0B] group-hover:text-white transition-colors duration-200">
                  {item.icon}
                </div>
                <h3 className="font-heading font-semibold text-[#0A1628] text-lg mb-2">{item.judul}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{item.deskripsi}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Layanan */}
      <section className="py-20 bg-[#FAFAF8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <span className="text-[#F59E0B] font-semibold text-sm uppercase tracking-widest">Layanan Kami</span>
            <h2 className="font-heading font-bold text-[#0A1628] text-3xl sm:text-4xl mt-2">Apa yang Kami Tawarkan</h2>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            <Link href="/laptop-bekas/" className="group relative overflow-hidden rounded-2xl bg-[#0A1628] p-8 text-white hover:shadow-[0_12px_40px_rgba(15,27,45,0.3)] transition-shadow duration-300">
              <div className="absolute top-0 right-0 w-64 h-64 rounded-full bg-[#F59E0B] opacity-10 blur-[60px] translate-x-1/3 -translate-y-1/3" />
              <div className="relative">
                <div className="w-12 h-12 bg-[#F59E0B] rounded-xl flex items-center justify-center mb-6">
                  <svg className="w-6 h-6 text-[#0A1628]" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 3H5a2 2 0 00-2 2v4m6-6h10a2 2 0 012 2v4M9 3v18m0 0h10a2 2 0 002-2V9M9 21H5a2 2 0 01-2-2V9m0 0h18"/>
                  </svg>
                </div>
                <h3 className="font-heading font-bold text-2xl mb-3">Jual Laptop Bekas</h3>
                <p className="text-white/60 leading-relaxed mb-6">ThinkPad, MacBook, HP EliteBook, Dell Latitude, ASUS, Acer — semua bergaransi toko 2 minggu. Harga mulai Rp 3 juta.</p>
                <span className="inline-flex items-center gap-2 text-[#F59E0B] font-semibold text-sm group-hover:gap-3 transition-all">
                  Lihat Katalog
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3"/>
                  </svg>
                </span>
              </div>
            </Link>

            <Link href="/sewa-laptop/" className="group relative overflow-hidden rounded-2xl bg-[#2563EB] p-8 hover:shadow-[0_12px_40px_rgba(37,99,235,0.3)] transition-shadow duration-300">
              <div className="absolute top-0 right-0 w-64 h-64 rounded-full bg-white opacity-10 blur-[60px] translate-x-1/3 -translate-y-1/3" />
              <div className="relative">
                <div className="w-12 h-12 bg-white/15 rounded-xl flex items-center justify-center mb-6">
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"/>
                  </svg>
                </div>
                <h3 className="font-heading font-bold text-white text-2xl mb-3">Sewa / Rental Laptop</h3>
                <p className="text-white/70 leading-relaxed mb-6">Rental harian, mingguan, bulanan untuk event, ujian CBT, pelatihan, dan kantor. Tersedia teknisi pendamping.</p>
                <span className="inline-flex items-center gap-2 text-white font-semibold text-sm group-hover:gap-3 transition-all">
                  Info Sewa Laptop
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3"/>
                  </svg>
                </span>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* Proses Beli */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <span className="text-[#F59E0B] font-semibold text-sm uppercase tracking-widest">Mudah & Cepat</span>
            <h2 className="font-heading font-bold text-[#0A1628] text-3xl sm:text-4xl mt-2">Cara Beli Laptop Bekas</h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {prosesBeli.map((item, i) => (
              <div key={i} className="relative text-center">
                {i < prosesBeli.length - 1 && (
                  <div className="hidden lg:block absolute top-8 left-[calc(50%+2rem)] w-[calc(100%-4rem)] h-px bg-gradient-to-r from-[#F59E0B]/40 to-[#F59E0B]/10" />
                )}
                <div className="w-16 h-16 rounded-full bg-[#F59E0B]/10 border-2 border-[#F59E0B]/20 flex items-center justify-center mx-auto mb-4">
                  <span className="font-heading font-bold text-[#F59E0B] text-lg">{item.step}</span>
                </div>
                <h3 className="font-heading font-semibold text-[#0A1628] text-lg mb-2">{item.judul}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{item.deskripsi}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Produk Terbaru */}
      <section className="py-20 bg-[#FAFAF8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <span className="text-[#F59E0B] font-semibold text-sm uppercase tracking-widest">Stok Terkini</span>
              <h2 className="font-heading font-bold text-[#0A1628] text-3xl sm:text-4xl mt-2">Laptop Bekas Pilihan</h2>
            </div>
            <Link href="/laptop-bekas/" className="shrink-0 inline-flex items-center gap-2 px-5 py-2.5 border border-[#2563EB] text-[#2563EB] hover:bg-[#2563EB] hover:text-white font-semibold text-sm rounded-xl transition-colors duration-150">
              Lihat Semua Stok
              <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3"/>
              </svg>
            </Link>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {products.map((product) => (
              <ProductCard key={product.slug} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Testimoni */}
      <section className="py-20 bg-[#0A1628]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <span className="text-[#F59E0B] font-semibold text-sm uppercase tracking-widest">Ulasan Pelanggan</span>
            <h2 className="font-heading font-bold text-white text-3xl sm:text-4xl mt-2">Apa Kata Mereka?</h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {testimoni.map((t, i) => (
              <div key={i} className="bg-white/5 border border-white/10 rounded-2xl p-6">
                <div className="flex gap-0.5 mb-4">
                  {[...Array(t.rating)].map((_, j) => (
                    <svg key={j} className="w-4 h-4 text-[#F59E0B]" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
                    </svg>
                  ))}
                </div>
                <p className="text-white/70 text-sm leading-relaxed mb-5 italic">"{t.pesan}"</p>
                <div>
                  <div className="font-heading font-semibold text-white text-sm">{t.nama}</div>
                  <div className="text-white/40 text-xs">{t.lokasi}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-14">
            <span className="text-[#F59E0B] font-semibold text-sm uppercase tracking-widest">FAQ</span>
            <h2 className="font-heading font-bold text-[#0A1628] text-3xl sm:text-4xl mt-2">Pertanyaan Umum</h2>
          </div>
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

      {/* CTA + Maps */}
      <section className="py-20 bg-[#FAFAF8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-10 items-center">
            <div>
              <span className="text-[#F59E0B] font-semibold text-sm uppercase tracking-widest">Kunjungi Kami</span>
              <h2 className="font-heading font-bold text-[#0A1628] text-3xl sm:text-4xl mt-2 mb-4">Datang ke Toko Atau Hubungi Sekarang</h2>
              <p className="text-gray-500 leading-relaxed mb-6">
                Toko kami berlokasi di Jl. Kusuma Bangsa No.53A, Ketabang, Kec. Genteng, Surabaya. Buka Senin–Sabtu pukul 09.00–18.00 WIB.
              </p>
              <div className="flex flex-col sm:flex-row gap-3">
                <a
                  href="https://wa.me/620811325330"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-[#16A34A] hover:bg-[#15803d] text-white font-semibold rounded-xl transition-colors shadow-[0_4px_14px_rgba(22,163,74,0.35)]"
                >
                  Hubungi via WhatsApp
                </a>
                <a
                  href="https://maps.app.goo.gl/KfdC22FuZYXKptrw5"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 border border-gray-200 text-[#0A1628] hover:border-[#0A1628] font-semibold rounded-xl transition-colors"
                >
                  Buka di Google Maps
                </a>
              </div>
            </div>
            <div className="rounded-2xl overflow-hidden h-72 shadow-[0_4px_16px_rgba(15,27,45,0.1)]">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3957.4!2d112.7521!3d-7.2575!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zN8KwMTUnMjcuMCJTIDExMsKwNDUnMDcuNiJF!5e0!3m2!1sid!2sid!4v1234567890"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Lokasi Lotus Computer Surabaya"
              />
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

