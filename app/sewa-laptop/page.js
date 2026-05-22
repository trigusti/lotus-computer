import Link from 'next/link'
import Image from 'next/image'

export const metadata = {
  title: 'Sewa Laptop Surabaya Harian & Bulanan',
  description: 'Rental laptop Surabaya untuk event, ujian CBT, pelatihan, dan kantor. Tersedia harian hingga bulanan. Bisa request software. Antar ke lokasi. Hubungi kami sekarang!',
  alternates: { canonical: 'https://lotuscomputer.com/sewa-laptop/' },
  openGraph: {
    title: 'Sewa Laptop Surabaya Harian & Bulanan | Lotus Computer',
    description: 'Rental laptop Surabaya untuk event, ujian CBT, pelatihan, dan kantor. Tersedia harian hingga bulanan. Bisa request software. Antar ke lokasi. Hubungi kami sekarang!',
    url: 'https://lotuscomputer.com/sewa-laptop/',
    locale: 'id_ID',
  },
}

const segmen = [
  {
    judul: 'Event & Seminar',
    deskripsi: 'Ujian CBT, pelatihan, recruitment, presentasi bisnis, dan workshop. Tersedia unit dalam jumlah besar dengan teknisi pendamping.',
    items: ['Ujian CPNS / SBMPTN', 'CBT Sekolah & Perguruan Tinggi', 'Pelatihan & Training', 'Seminar & Workshop', 'Recruitment Online'],
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z"/>
      </svg>
    ),
  },
  {
    judul: 'Kantor & Instansi',
    deskripsi: 'Sewa jangka menengah untuk proyek, operasional kantor, dan kebutuhan bisnis. Cicilan bulanan dengan harga terjangkau.',
    items: ['Sewa Bulanan Kantor', 'Proyek Jangka Menengah', 'Penambahan Unit Sementara', 'Instansi Pemerintah', 'Perusahaan Swasta'],
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"/>
      </svg>
    ),
  },
  {
    judul: 'Perorangan',
    deskripsi: 'Mahasiswa, freelancer, atau kebutuhan pribadi sementara. Sewa harian atau mingguan tanpa komitmen panjang.',
    items: ['Mahasiswa Mengerjakan Skripsi', 'Freelancer Proyek Jangka Pendek', 'Laptop Sementara saat Servis', 'Perjalanan Bisnis', 'Keperluan Pribadi Lainnya'],
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"/>
      </svg>
    ),
  },
]

const spesUnit = [
  { prosesor: 'Intel Core i3', ram: '4–8 GB', storage: '128–256 GB SSD', cocok: 'Penggunaan dasar, office, browsing' },
  { prosesor: 'Intel Core i5', ram: '8 GB', storage: '256 GB SSD', cocok: 'Presentasi, ujian CBT, pekerjaan kantor' },
  { prosesor: 'Intel Core i7', ram: '8–16 GB', storage: '256–512 GB SSD', cocok: 'Desain, programming, pekerjaan berat' },
]

const paketDurasi = [
  { durasi: 'Harian', rentang: '1–6 hari', keterangan: 'Cocok untuk event satu atau beberapa hari' },
  { durasi: 'Mingguan', rentang: '1–3 minggu', keterangan: 'Untuk pelatihan atau proyek jangka pendek' },
  { durasi: 'Bulanan', rentang: '1 bulan+', keterangan: 'Sewa jangka panjang kantor atau instansi' },
]

const caraSewa = [
  { step: '01', judul: 'Hubungi via WhatsApp', deskripsi: 'Sampaikan jumlah unit, durasi sewa, lokasi pengantaran, dan kebutuhan software khusus.' },
  { step: '02', judul: 'Dapatkan Penawaran', deskripsi: 'Kami kirimkan penawaran harga terbaik sesuai kebutuhan dan durasi sewa Anda.' },
  { step: '03', judul: 'Konfirmasi & DP', deskripsi: 'Konfirmasi pesanan dan lakukan down payment untuk menjamin ketersediaan unit.' },
  { step: '04', judul: 'Unit Siap Digunakan', deskripsi: 'Unit diantar ke lokasi atau diambil di toko. Teknisi pendamping tersedia untuk event besar.' },
]

const faq = [
  {
    q: 'Berapa minimum jumlah unit yang bisa disewa?',
    a: 'Tidak ada minimum untuk sewa perorangan. Untuk event, kami biasanya melayani mulai dari 5 unit ke atas dengan harga khusus.',
  },
  {
    q: 'Apakah bisa request instalasi software tertentu?',
    a: 'Ya, kami dapat menginstal software yang Anda butuhkan sebelum unit dikirimkan. Harap informasikan kebutuhan software saat pemesanan.',
  },
  {
    q: 'Apakah tersedia teknisi pendamping selama event?',
    a: 'Ya, tersedia teknisi pendamping untuk event besar seperti ujian CBT, pelatihan, dan seminar. Biaya teknisi terpisah dari sewa unit.',
  },
  {
    q: 'Bagaimana sistem pembayaran sewa laptop?',
    a: 'Pembayaran dapat dilakukan via transfer bank, QRIS, atau tunai di toko. Untuk sewa event besar, kami meminta DP minimal 50% saat konfirmasi.',
  },
  {
    q: 'Apakah bisa sewa untuk ujian CPNS atau CBT sekolah?',
    a: 'Tentu. Kami berpengalaman melayani ujian CBT untuk instansi pemerintah, sekolah, dan perguruan tinggi. Hubungi kami untuk paket khusus ujian.',
  },
]

export default function SewaLaptopPage() {
  return (
    <>
      {/* Header */}
      <section className="bg-[#0A1628] py-16 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] rounded-full bg-[#F59E0B] opacity-10 blur-[100px] -translate-y-1/2 translate-x-1/3" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav className="flex items-center gap-2 text-white/40 text-sm mb-6">
            <Link href="/" className="hover:text-white transition-colors">Beranda</Link>
            <span>/</span>
            <span className="text-white">Sewa Laptop</span>
          </nav>
          <h1 className="font-heading font-extrabold text-white text-4xl sm:text-5xl tracking-tighter mb-4">
            Sewa Laptop Surabaya<br />
            <span className="text-[#F59E0B]">Harian & Bulanan</span>
          </h1>
          <p className="text-white/60 text-lg max-w-2xl leading-relaxed mb-8">
            Lotus Computer menyediakan rental laptop untuk event, ujian CBT, pelatihan, dan kebutuhan kantor. Bisa request software. Unit diantar ke lokasi Anda.
          </p>
          <a
            href="https://wa.me/620811325330?text=Halo%20Lotus%20Computer%2C%20saya%20ingin%20menanyakan%20sewa%20laptop.%20Bisa%20bantu%3F"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3.5 bg-[#16A34A] hover:bg-[#15803d] text-white font-semibold rounded-xl transition-colors shadow-[0_4px_14px_rgba(22,163,74,0.4)]"
          >
            Tanya Harga Sewa
          </a>
        </div>
      </section>

      {/* Segmen */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <span className="text-[#F59E0B] font-semibold text-sm uppercase tracking-widest">Siapa yang Kami Layani</span>
            <h2 className="font-heading font-bold text-[#0A1628] text-3xl sm:text-4xl mt-2">Segmen Layanan Sewa</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {segmen.map((s, i) => (
              <div key={i} className="p-6 rounded-2xl border border-gray-100 bg-[#FAFAF8]">
                <div className="w-12 h-12 bg-[#F59E0B]/10 text-[#F59E0B] rounded-xl flex items-center justify-center mb-5">
                  {s.icon}
                </div>
                <h3 className="font-heading font-bold text-[#0A1628] text-xl mb-2">{s.judul}</h3>
                <p className="text-gray-500 text-sm leading-relaxed mb-4">{s.deskripsi}</p>
                <ul className="space-y-1.5">
                  {s.items.map((item, j) => (
                    <li key={j} className="flex items-center gap-2 text-sm text-gray-600">
                      <svg className="w-3.5 h-3.5 text-[#F59E0B] shrink-0" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"/>
                      </svg>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Spesifikasi unit */}
      <section className="py-20 bg-[#FAFAF8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <span className="text-[#F59E0B] font-semibold text-sm uppercase tracking-widest">Unit Tersedia</span>
            <h2 className="font-heading font-bold text-[#0A1628] text-3xl sm:text-4xl mt-2">Spesifikasi Unit Sewaan</h2>
            <p className="text-gray-500 mt-3">Semua unit bisa request OS dan software sesuai kebutuhan Anda.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {spesUnit.map((u, i) => (
              <div key={i} className="bg-white rounded-2xl border border-gray-100 p-6 shadow-[0_2px_8px_rgba(15,27,45,0.06)]">
                <div className="text-[#F59E0B] font-heading font-bold text-xl mb-4">{u.prosesor}</div>
                <div className="space-y-2 mb-4 text-sm">
                  <div className="flex justify-between"><span className="text-gray-500">RAM</span><span className="font-medium text-[#0A1628]">{u.ram}</span></div>
                  <div className="flex justify-between"><span className="text-gray-500">Storage</span><span className="font-medium text-[#0A1628]">{u.storage}</span></div>
                </div>
                <div className="pt-3 border-t border-gray-100 text-xs text-gray-500 leading-relaxed">{u.cocok}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Paket durasi */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <span className="text-[#F59E0B] font-semibold text-sm uppercase tracking-widest">Fleksibel</span>
            <h2 className="font-heading font-bold text-[#0A1628] text-3xl sm:text-4xl mt-2">Paket Durasi Sewa</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-6 max-w-3xl mx-auto">
            {paketDurasi.map((p, i) => (
              <div key={i} className={`rounded-2xl p-6 text-center ${i === 1 ? 'bg-[#0A1628] text-white' : 'bg-[#FAFAF8] border border-gray-100'}`}>
                <div className={`font-heading font-bold text-2xl mb-1 ${i === 1 ? 'text-[#F59E0B]' : 'text-[#0A1628]'}`}>{p.durasi}</div>
                <div className={`text-sm font-medium mb-3 ${i === 1 ? 'text-white/60' : 'text-gray-500'}`}>{p.rentang}</div>
                <p className={`text-sm leading-relaxed ${i === 1 ? 'text-white/60' : 'text-gray-500'}`}>{p.keterangan}</p>
              </div>
            ))}
          </div>
          <div className="text-center mt-8">
            <p className="text-gray-500 text-sm mb-4">Harga sewa bervariasi tergantung spesifikasi, jumlah unit, dan durasi. Hubungi kami untuk penawaran terbaik.</p>
            <a
              href="https://wa.me/620811325330?text=Halo%20Lotus%20Computer%2C%20saya%20ingin%20tahu%20harga%20sewa%20laptop.%20Bisa%20berikan%20penawaran%3F"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3.5 bg-[#16A34A] hover:bg-[#15803d] text-white font-semibold rounded-xl transition-colors shadow-[0_4px_14px_rgba(22,163,74,0.35)]"
            >
              Minta Penawaran Harga
            </a>
          </div>
        </div>
      </section>

      {/* Cara sewa */}
      <section className="py-20 bg-[#0A1628]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <span className="text-[#F59E0B] font-semibold text-sm uppercase tracking-widest">Mudah & Cepat</span>
            <h2 className="font-heading font-bold text-white text-3xl sm:text-4xl mt-2">Cara Order Sewa Laptop</h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {caraSewa.map((item, i) => (
              <div key={i} className="text-center">
                <div className="w-16 h-16 rounded-full bg-[#F59E0B]/10 border border-[#F59E0B]/20 flex items-center justify-center mx-auto mb-4">
                  <span className="font-heading font-bold text-[#F59E0B] text-lg">{item.step}</span>
                </div>
                <h3 className="font-heading font-semibold text-white text-lg mb-2">{item.judul}</h3>
                <p className="text-white/50 text-sm leading-relaxed">{item.deskripsi}</p>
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
            <h2 className="font-heading font-bold text-[#0A1628] text-3xl sm:text-4xl mt-2">Pertanyaan Seputar Sewa</h2>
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
                <div className="px-6 pb-5 text-gray-500 text-sm leading-relaxed border-t border-gray-50 pt-4">{item.a}</div>
              </details>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}

