import Link from 'next/link'
import Image from 'next/image'

export const metadata = {
  title: 'Tentang Lotus Computer — Toko Laptop Surabaya Sejak 2017',
  description: 'Lotus Computer adalah toko laptop bekas bergaransi dan rental laptop di Surabaya, berpengalaman sejak 2017. Berlokasi di Jl. Kusuma Bangsa No.53A, Genteng, Surabaya.',
  alternates: { canonical: 'https://lotuscomputer.com/tentang-kami/' },
  openGraph: {
    title: 'Tentang Lotus Computer — Toko Laptop Surabaya Sejak 2017 | Lotus Computer',
    description: 'Lotus Computer adalah toko laptop bekas bergaransi dan rental laptop di Surabaya, berpengalaman sejak 2017. Berlokasi di Jl. Kusuma Bangsa No.53A, Genteng, Surabaya.',
    url: 'https://lotuscomputer.com/tentang-kami/',
    locale: 'id_ID',
  },
}

const nilaiPerusahaan = [
  {
    judul: 'Jujur',
    deskripsi: 'Harga transparan, kondisi unit dideskripsikan apa adanya. Tidak ada biaya tersembunyi atau klaim berlebihan.',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>
      </svg>
    ),
  },
  {
    judul: 'Bergaransi',
    deskripsi: 'Setiap unit yang kami jual disertai garansi toko resmi 2 minggu — bukan janji kosong, tapi komitmen yang bisa dipegang.',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"/>
      </svg>
    ),
  },
  {
    judul: 'Terjangkau',
    deskripsi: 'Kami percaya laptop berkualitas bisa dimiliki semua kalangan. Harga kami kompetitif tanpa mengorbankan kualitas.',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/>
      </svg>
    ),
  },
]

const pencapaian = [
  { angka: '8+', label: 'Tahun Berpengalaman', sub: 'Sejak 2017' },
  { angka: '1000+', label: 'Unit Terjual', sub: 'Laptop bekas bergaransi' },
  { angka: '50+', label: 'Instansi Dilayani', sub: 'Rental & grosir' },
  { angka: '2', label: 'Minggu Garansi', sub: 'Setiap unit' },
]

export default function TentangKamiPage() {
  return (
    <>
      {/* Header */}
      <section className="bg-[#0A1628] py-16 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[400px] h-[400px] rounded-full bg-[#F59E0B] opacity-10 blur-[80px] -translate-y-1/2 translate-x-1/3" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav className="flex items-center gap-2 text-white/40 text-sm mb-6">
            <Link href="/" className="hover:text-white transition-colors">Beranda</Link>
            <span>/</span>
            <span className="text-white">Tentang Kami</span>
          </nav>
          <h1 className="font-heading font-extrabold text-white text-4xl sm:text-5xl tracking-tighter mb-4">
            Tentang Lotus Computer<br />
            <span className="text-[#F59E0B]">Toko Laptop Terpercaya Sejak 2017</span>
          </h1>
          <p className="text-white/60 text-lg max-w-2xl leading-relaxed">
            Berdiri sejak 2017 di Surabaya, Lotus Computer hadir untuk menjawab kebutuhan laptop berkualitas dengan harga terjangkau dan garansi yang bisa dipegang.
          </p>
        </div>
      </section>

      {/* Cerita */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="text-[#F59E0B] font-semibold text-sm uppercase tracking-widest">Sejarah Kami</span>
              <h2 className="font-heading font-bold text-[#0A1628] text-3xl sm:text-4xl mt-2 mb-6">Dimulai dari Jl. Kusuma Bangsa, Surabaya</h2>
              <div className="space-y-4 text-gray-600 leading-relaxed">
                <p>
                  Lotus Computer berdiri pada tahun 2017 di Jl. Kusuma Bangsa No.53A, Ketabang, Kec. Genteng, Surabaya. Diawali dari sebuah toko fisik kecil, kami memulai perjalanan dengan satu misi sederhana: menyediakan laptop bekas berkualitas dengan garansi yang jelas dan harga yang jujur.
                </p>
                <p>
                  Selama lebih dari 8 tahun, kami telah melayani ratusan pelanggan individu — dari pelajar, mahasiswa, hingga profesional — serta puluhan instansi, perusahaan, dan event organizer yang membutuhkan unit sewaan massal.
                </p>
                <p>
                  Kepercayaan pelanggan adalah modal utama kami. Setiap unit yang kami jual telah melalui pengecekan ketat, dan setiap janji garansi kami penuhi dengan serius.
                </p>
              </div>
            </div>
            <div className="relative h-80 lg:h-96 rounded-2xl overflow-hidden shadow-[0_8px_32px_rgba(15,27,45,0.12)]">
              <Image
                src="https://images.unsplash.com/photo-1560472355-109703aa3edc?w=800&q=80"
                alt="Toko Lotus Computer Surabaya"
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0A1628]/40 to-transparent" />
              <div className="absolute inset-0 bg-[#F59E0B]/5 mix-blend-multiply" />
            </div>
          </div>
        </div>
      </section>

      {/* Angka pencapaian */}
      <section className="py-20 bg-[#0A1628]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            {pencapaian.map((p, i) => (
              <div key={i} className="text-center">
                <div className="font-heading font-extrabold text-[#F59E0B] text-5xl mb-1">{p.angka}</div>
                <div className="font-heading font-semibold text-white text-base mb-1">{p.label}</div>
                <div className="text-white/40 text-xs">{p.sub}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Visi Misi */}
      <section className="py-20 bg-[#FAFAF8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-white rounded-2xl p-8 border border-gray-100 shadow-[0_2px_8px_rgba(15,27,45,0.06)]">
              <div className="w-12 h-12 bg-[#F59E0B]/10 text-[#F59E0B] rounded-xl flex items-center justify-center mb-5">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"/>
                </svg>
              </div>
              <h3 className="font-heading font-bold text-[#0A1628] text-xl mb-3">Visi</h3>
              <p className="text-gray-600 leading-relaxed">
                Menjadi toko laptop bekas dan rental laptop terpercaya nomor satu di Surabaya, yang dikenal karena kejujuran, kualitas, dan layanan purna jual yang bertanggung jawab.
              </p>
            </div>
            <div className="bg-white rounded-2xl p-8 border border-gray-100 shadow-[0_2px_8px_rgba(15,27,45,0.06)]">
              <div className="w-12 h-12 bg-[#F59E0B]/10 text-[#F59E0B] rounded-xl flex items-center justify-center mb-5">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4"/>
                </svg>
              </div>
              <h3 className="font-heading font-bold text-[#0A1628] text-xl mb-3">Misi</h3>
              <p className="text-gray-600 leading-relaxed">
                Menyediakan laptop berkualitas bergaransi dengan harga jujur untuk semua kalangan — dari pelajar hingga instansi besar — serta memberikan layanan sewa yang andal dan profesional.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Nilai perusahaan */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <span className="text-[#F59E0B] font-semibold text-sm uppercase tracking-widest">Nilai Kami</span>
            <h2 className="font-heading font-bold text-[#0A1628] text-3xl sm:text-4xl mt-2">Yang Kami Pegang Teguh</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            {nilaiPerusahaan.map((n, i) => (
              <div key={i} className="text-center p-8 rounded-2xl bg-[#FAFAF8] border border-gray-100">
                <div className="w-14 h-14 bg-[#F59E0B] text-white rounded-xl flex items-center justify-center mx-auto mb-5 shadow-[0_4px_14px_rgba(245,158,11,0.35)]">
                  {n.icon}
                </div>
                <h3 className="font-heading font-bold text-[#0A1628] text-xl mb-3">{n.judul}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{n.deskripsi}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-[#2563EB]">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center">
          <h2 className="font-heading font-extrabold text-white text-3xl sm:text-4xl mb-4">Siap Cari Laptop yang Tepat?</h2>
          <p className="text-white/80 text-lg mb-8">Kunjungi toko kami atau hubungi via WhatsApp. Tim kami siap membantu Anda menemukan laptop sesuai kebutuhan dan budget.</p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link
              href="/laptop-bekas/"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-white text-[#2563EB] font-semibold rounded-xl hover:bg-gray-50 transition-colors"
            >
              Lihat Katalog
            </Link>
            <a
              href="https://wa.me/620811325330"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-[#16A34A] hover:bg-[#15803d] text-white font-semibold rounded-xl transition-colors shadow-[0_2px_8px_rgba(22,163,74,0.4)]"
            >
              Hubungi via WhatsApp
            </a>
          </div>
        </div>
      </section>
    </>
  )
}

