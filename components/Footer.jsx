import Link from 'next/link'

const LOGO = 'https://res.cloudinary.com/duqhnn1gc/image/upload/q_auto/f_auto/v1779437815/Logo_Lotus_wzpjbx.png'

export default function Footer() {
  return (
    <footer className="bg-[#060f1e] border-t border-white/5 text-white/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="mb-4">
              <img src={LOGO} alt="Lotus Computer" className="h-9 w-auto object-contain" />
            </div>
            <p className="text-sm leading-relaxed mb-4 max-w-xs">
              Toko laptop bekas bergaransi dan rental laptop terpercaya di Surabaya sejak 2017. Harga transparan, garansi toko, stok lengkap.
            </p>
            <div className="space-y-2 text-sm">
              <div className="flex items-start gap-2">
                <svg className="w-4 h-4 text-[#2563EB] mt-0.5 shrink-0" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/>
                </svg>
                <span>Jl. Kusuma Bangsa No.53A, Ketabang, Kec. Genteng, Surabaya 60272</span>
              </div>
              <div className="flex items-center gap-2">
                <svg className="w-4 h-4 text-[#16A34A] shrink-0" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                </svg>
                <a href="https://wa.me/620811325330" className="hover:text-[#16A34A] transition-colors">+62 0811-325-330</a>
              </div>
              <div className="flex items-center gap-2">
                <svg className="w-4 h-4 text-[#2563EB] shrink-0" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/>
                </svg>
                <span>Senin–Sabtu, 09.00–18.00 WIB</span>
              </div>
            </div>
          </div>

          {/* Navigasi */}
          <div>
            <h3 className="text-white font-semibold text-sm mb-4">Navigasi</h3>
            <ul className="space-y-2 text-sm">
              {[
                { href: '/', label: 'Beranda' },
                { href: '/laptop-bekas/', label: 'Katalog Laptop Bekas' },
                { href: '/sewa-laptop/', label: 'Sewa Laptop' },
                { href: '/tentang-kami/', label: 'Tentang Kami' },
                { href: '/kontak/', label: 'Kontak' },
              ].map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="hover:text-[#2563EB] transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Produk */}
          <div>
            <h3 className="text-white font-semibold text-sm mb-4">Produk</h3>
            <ul className="space-y-2 text-sm">
              {[
                { href: '/laptop-bekas/lenovo-thinkpad-e14-gen2/', label: 'ThinkPad E14 Gen 2' },
                { href: '/laptop-bekas/macbook-air-m1/', label: 'MacBook Air M1' },
                { href: '/laptop-bekas/asus-vivobook-14/', label: 'ASUS VivoBook 14' },
              ].map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="hover:text-[#2563EB] transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="mt-6">
              <h3 className="text-white font-semibold text-sm mb-3">Beli Online</h3>
              <div className="space-y-2 text-sm">
                <a href="https://shopee.co.id/lotuscomputer" target="_blank" rel="noopener noreferrer" className="block hover:text-[#2563EB] transition-colors">Shopee</a>
                <a href="https://tokopedia.com/lotuscomputer" target="_blank" rel="noopener noreferrer" className="block hover:text-[#2563EB] transition-colors">Tokopedia</a>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-white/5 mt-10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
          <span>© {new Date().getFullYear()} Lotus Computer. Semua hak dilindungi.</span>
          <span>Jl. Kusuma Bangsa No.53A, Surabaya, Jawa Timur</span>
        </div>
      </div>
    </footer>
  )
}
