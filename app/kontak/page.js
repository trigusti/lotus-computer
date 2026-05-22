import Link from 'next/link'
import FormKontak from '../../components/FormKontak'

export const metadata = {
  title: 'Kontak & Order Laptop Surabaya',
  description: 'Hubungi Lotus Computer Surabaya via WhatsApp untuk konsultasi laptop bekas atau sewa laptop. Jl. Kusuma Bangsa No.53A, Genteng. Buka Senin-Sabtu 09.00-18.00 WIB.',
  alternates: { canonical: 'https://lotuscomputer.com/kontak/' },
  openGraph: {
    title: 'Kontak & Order Laptop Surabaya | Lotus Computer',
    description: 'Hubungi Lotus Computer Surabaya via WhatsApp untuk konsultasi laptop bekas atau sewa laptop. Jl. Kusuma Bangsa No.53A, Genteng. Buka Senin-Sabtu 09.00-18.00 WIB.',
    url: 'https://lotuscomputer.com/kontak/',
    locale: 'id_ID',
  },
}

const infoKontak = [
  {
    judul: 'WhatsApp',
    nilai: '+62 0811-325-330',
    href: 'https://wa.me/620811325330',
    icon: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
      </svg>
    ),
  },
  {
    judul: 'Alamat',
    nilai: 'Jl. Kusuma Bangsa No.53A, Ketabang, Kec. Genteng, Surabaya 60272',
    href: 'https://maps.app.goo.gl/KfdC22FuZYXKptrw5',
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/>
        <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/>
      </svg>
    ),
  },
  {
    judul: 'Jam Operasional',
    nilai: 'Senin–Sabtu, 09.00–18.00 WIB',
    href: null,
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/>
      </svg>
    ),
  },
]

export default function KontakPage() {
  return (
    <>
      {/* Header */}
      <section className="bg-[#0A1628] py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav className="flex items-center gap-2 text-white/40 text-sm mb-6">
            <Link href="/" className="hover:text-white transition-colors">Beranda</Link>
            <span>/</span>
            <span className="text-white">Kontak</span>
          </nav>
          <h1 className="font-heading font-extrabold text-white text-4xl sm:text-5xl tracking-tighter mb-4">
            Konsultasi & Order<br />
            <span className="text-[#F59E0B]">Laptop Bekas & Sewa Laptop Surabaya</span>
          </h1>
          <p className="text-white/60 text-lg max-w-2xl leading-relaxed">
            Isi form di bawah atau hubungi kami langsung via WhatsApp. Tim kami siap membantu Anda memilih laptop yang tepat.
          </p>
        </div>
      </section>

      {/* Form + Info */}
      <section className="py-16 bg-[#FAFAF8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-3 gap-10">
            {/* Info kontak */}
            <div>
              <h2 className="font-heading font-bold text-[#0A1628] text-xl mb-6">Informasi Kontak</h2>
              <div className="space-y-4 mb-8">
                {infoKontak.map((info, i) => (
                  <div key={i} className="flex items-start gap-4 p-4 bg-white rounded-xl border border-gray-100">
                    <div className="w-10 h-10 bg-[#F59E0B]/10 text-[#F59E0B] rounded-lg flex items-center justify-center shrink-0">
                      {info.icon}
                    </div>
                    <div>
                      <div className="text-xs text-gray-400 mb-0.5">{info.judul}</div>
                      {info.href ? (
                        <a href={info.href} target="_blank" rel="noopener noreferrer" className="text-[#0A1628] font-medium text-sm hover:text-[#F59E0B] transition-colors">
                          {info.nilai}
                        </a>
                      ) : (
                        <div className="text-[#0A1628] font-medium text-sm">{info.nilai}</div>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              {/* Beli online */}
              <h3 className="font-heading font-bold text-[#0A1628] text-base mb-4">Beli Online</h3>
              <div className="space-y-3">
                <a
                  href="https://shopee.co.id/lotuscomputer"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 p-3.5 bg-[#ee4d2d]/5 border border-[#ee4d2d]/20 rounded-xl hover:bg-[#ee4d2d]/10 transition-colors"
                >
                  <div className="w-8 h-8 bg-[#ee4d2d] rounded-lg flex items-center justify-center">
                    <span className="text-white font-bold text-xs">S</span>
                  </div>
                  <span className="font-medium text-[#0A1628] text-sm">Shopee — @lotuscomputer</span>
                </a>
                <a
                  href="https://tokopedia.com/lotuscomputer"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 p-3.5 bg-[#03AC0E]/5 border border-[#03AC0E]/20 rounded-xl hover:bg-[#03AC0E]/10 transition-colors"
                >
                  <div className="w-8 h-8 bg-[#03AC0E] rounded-lg flex items-center justify-center">
                    <span className="text-white font-bold text-xs">T</span>
                  </div>
                  <span className="font-medium text-[#0A1628] text-sm">Tokopedia — @lotuscomputer</span>
                </a>
              </div>
            </div>

            {/* Form */}
            <div className="lg:col-span-2 bg-white rounded-2xl border border-gray-100 p-8 shadow-[0_2px_8px_rgba(15,27,45,0.06)]">
              <h2 className="font-heading font-bold text-[#0A1628] text-xl mb-6">Kirim Pesan via WhatsApp</h2>
              <FormKontak />
            </div>
          </div>
        </div>
      </section>

      {/* Maps */}
      <section className="bg-white pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-heading font-bold text-[#0A1628] text-xl mb-6">Lokasi Toko</h2>
          <div className="rounded-2xl overflow-hidden h-80 shadow-[0_4px_16px_rgba(15,27,45,0.1)]">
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
          <div className="mt-4 text-center">
            <a
              href="https://maps.app.goo.gl/KfdC22FuZYXKptrw5"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-[#F59E0B] font-semibold text-sm hover:underline"
            >
              Buka di Google Maps
              <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"/>
              </svg>
            </a>
          </div>
        </div>
      </section>
    </>
  )
}

