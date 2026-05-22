import Link from 'next/link'
import { products, getProductBySlug, getOtherProducts } from '../../../lib/products'
import ProductCard from '../../../components/ProductCard'
import ProductGallery from '../../../components/ProductGallery'
import { notFound } from 'next/navigation'

export async function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }))
}

export async function generateMetadata({ params }) {
  const product = getProductBySlug(params.slug)
  if (!product) return {}

  const titles = {
    'lenovo-thinkpad-e14-gen2': 'Lenovo ThinkPad E14 Gen 2 Bekas Bergaransi Surabaya',
    'macbook-air-m1': 'MacBook Air M1 Bekas Bergaransi Surabaya',
    'asus-vivobook-14': 'ASUS VivoBook 14 Bekas Bergaransi Surabaya',
    'lenovo-ideapad-slim3-15': 'Lenovo IdeaPad Slim 3 15 Bekas Bergaransi Surabaya | Lotus Computer',
    'lenovo-thinkpad-x1-carbon-gen9': 'Lenovo ThinkPad X1 Carbon Gen 9 Bekas Bergaransi Surabaya | Lotus Computer',
    'lenovo-thinkpad-l14-gen1': 'Lenovo ThinkPad L14 Gen 1 Bekas Bergaransi Surabaya | Lotus Computer',
    'macbook-pro-13-m1': 'MacBook Pro 13 M1 Bekas Bergaransi Surabaya | Lotus Computer',
    'macbook-air-m2': 'MacBook Air M2 Bekas Bergaransi Surabaya | Lotus Computer',
    'macbook-pro-14-m3': 'MacBook Pro 14 M3 Bekas Bergaransi Surabaya | Lotus Computer',
    'asus-expertbook-b1400': 'ASUS ExpertBook B1400 Bekas Bergaransi Surabaya | Lotus Computer',
    'asus-rog-strix-g15': 'ASUS ROG Strix G15 Bekas Bergaransi Surabaya | Lotus Computer',
    'asus-zenbook-14-ux425': 'ASUS ZenBook 14 UX425 Bekas Bergaransi Surabaya | Lotus Computer',
    'hp-elitebook-840-g8': 'HP EliteBook 840 G8 Bekas Bergaransi Surabaya | Lotus Computer',
    'hp-probook-450-g8': 'HP ProBook 450 G8 Bekas Bergaransi Surabaya | Lotus Computer',
    'hp-14s-dq': 'HP 14s-dq Bekas Bergaransi Surabaya | Lotus Computer',
    'dell-latitude-5420': 'Dell Latitude 5420 Bekas Bergaransi Surabaya | Lotus Computer',
    'dell-inspiron-15-3501': 'Dell Inspiron 15 3501 Bekas Bergaransi Surabaya | Lotus Computer',
    'dell-xps-13-9310': 'Dell XPS 13 9310 Bekas Bergaransi Surabaya | Lotus Computer',
    'acer-aspire-5-a515': 'Acer Aspire 5 A515 Bekas Bergaransi Surabaya | Lotus Computer',
    'acer-swift-3-sf314': 'Acer Swift 3 SF314 Bekas Bergaransi Surabaya | Lotus Computer',
    'acer-nitro-5-an515': 'Acer Nitro 5 AN515 Bekas Bergaransi Surabaya | Lotus Computer',
  }
  const descs = {
    'lenovo-thinkpad-e14-gen2': 'Jual Lenovo ThinkPad E14 Gen 2 bekas bergaransi toko di Surabaya. Core i5 Gen 11, RAM 8GB, SSD 256GB, layar FHD anti-glare. Harga Rp 4.500.000. Cek stok sekarang!',
    'macbook-air-m1': 'Jual MacBook Air M1 2020 bekas bergaransi toko di Surabaya. Chip Apple M1, RAM 8GB, SSD 256GB, baterai health 88%+. Harga Rp 8.900.000. Order via WA atau Shopee!',
    'asus-vivobook-14': 'Jual ASUS VivoBook 14 A416 bekas bergaransi toko di Surabaya. Core i3 Gen 11, RAM 8GB, SSD 512GB. Harga Rp 3.200.000, cocok untuk pelajar & mahasiswa. Cek stok!',
    'lenovo-ideapad-slim3-15': 'Jual Lenovo IdeaPad Slim 3 bekas bergaransi toko Surabaya. Core i5 Gen 12, RAM 8GB, SSD 512GB, layar 15.6 inci FHD. Harga Rp 3.800.000. Cek stok sekarang!',
    'lenovo-thinkpad-x1-carbon-gen9': 'Jual ThinkPad X1 Carbon Gen 9 bekas Surabaya. Core i7 Gen 11, RAM 16GB, SSD 512GB, bobot 1.13 kg. Harga Rp 9.500.000. Laptop bisnis ultra-tipis premium bergaransi toko.',
    'lenovo-thinkpad-l14-gen1': 'Jual ThinkPad L14 Gen 1 bekas bergaransi toko Surabaya. Core i5 Gen 10, RAM 8GB, SSD 256GB. Harga Rp 3.200.000. Laptop bisnis ThinkPad tangguh harga terjangkau.',
    'macbook-pro-13-m1': 'Jual MacBook Pro 13 M1 2020 bekas bergaransi toko Surabaya. Apple M1, RAM 8GB, SSD 256GB, baterai 90%+. Harga Rp 11.500.000. Cek stok & order via WhatsApp!',
    'macbook-air-m2': 'Jual MacBook Air M2 2022 bekas bergaransi toko Surabaya. Apple M2, RAM 8GB, SSD 256GB, layar Liquid Retina. Harga Rp 13.500.000. Kondisi sangat baik, baterai 92%+.',
    'macbook-pro-14-m3': 'Jual MacBook Pro 14 M3 2023 bekas bergaransi Surabaya. Apple M3, SSD 512GB, layar XDR 120Hz. Harga Rp 19.500.000. Kondisi hampir baru, baterai 95%+.',
    'asus-expertbook-b1400': 'Jual ASUS ExpertBook B1400 bekas bergaransi Surabaya. Core i5 Gen 11, RAM 8GB, SSD 512GB, Windows 11 Pro. Harga Rp 4.200.000. Laptop bisnis tangguh bergaransi toko.',
    'asus-rog-strix-g15': 'Jual ASUS ROG Strix G15 bekas bergaransi Surabaya. Ryzen 7, RAM 16GB, SSD 512GB, layar 144Hz. Harga Rp 8.500.000. Laptop gaming bergaransi toko, cek stok sekarang!',
    'asus-zenbook-14-ux425': 'Jual ASUS ZenBook 14 UX425 bekas bergaransi Surabaya. Core i5 Gen 11, RAM 8GB, SSD 512GB, bobot 1.17 kg. Harga Rp 5.500.000. Laptop tipis premium kondisi sangat baik.',
    'hp-elitebook-840-g8': 'Jual HP EliteBook 840 G8 bekas bergaransi Surabaya. Core i5 Gen 11, RAM 16GB, SSD 256GB, Windows 11 Pro. Harga Rp 6.500.000. Laptop bisnis enterprise bergaransi toko.',
    'hp-probook-450-g8': 'Jual HP ProBook 450 G8 bekas bergaransi Surabaya. Core i5 Gen 11, RAM 8GB, SSD 256GB, layar 15.6 inci. Harga Rp 4.800.000. Laptop bisnis HP bergaransi toko Surabaya.',
    'hp-14s-dq': 'Jual HP 14s-dq bekas bergaransi Surabaya. Intel Celeron, RAM 4GB, layar 14 inci. Harga Rp 1.800.000. Laptop murah bergaransi toko, cocok untuk pelajar budget terbatas.',
    'dell-latitude-5420': 'Jual Dell Latitude 5420 bekas bergaransi Surabaya. Core i5 Gen 11, RAM 16GB, SSD 256GB, Windows 11 Pro. Harga Rp 5.800.000. Laptop bisnis Dell enterprise bergaransi toko.',
    'dell-inspiron-15-3501': 'Jual Dell Inspiron 15 3501 bekas bergaransi Surabaya. Core i3 Gen 11, RAM 8GB, SSD 256GB, layar 15.6 inci. Harga Rp 3.500.000. Laptop harian Dell bergaransi toko.',
    'dell-xps-13-9310': 'Jual Dell XPS 13 9310 bekas bergaransi Surabaya. Core i7 Gen 11, RAM 16GB, SSD 512GB, layar InfinityEdge. Harga Rp 10.500.000. Laptop premium Dell kondisi sangat baik.',
    'acer-aspire-5-a515': 'Jual Acer Aspire 5 A515 bekas bergaransi Surabaya. Core i5 Gen 11, RAM 8GB, SSD 512GB, layar 15.6 inci FHD. Harga Rp 3.300.000. Laptop murah bergaransi toko Surabaya.',
    'acer-swift-3-sf314': 'Jual Acer Swift 3 SF314 bekas bergaransi Surabaya. AMD Ryzen 5, RAM 8GB, SSD 512GB, bobot 1.2 kg. Harga Rp 4.500.000. Laptop tipis ringan bergaransi toko Surabaya.',
    'acer-nitro-5-an515': 'Jual Acer Nitro 5 AN515 bekas bergaransi Surabaya. Core i5 H-series, RAM 8GB, SSD 512GB, layar 144Hz. Harga Rp 6.800.000. Laptop gaming bergaransi toko, harga terjangkau.',
  }

  const title = titles[params.slug] || `${product.nama} Bekas Bergaransi Surabaya`
  const desc = descs[params.slug] || product.deskripsi

  return {
    title,
    description: desc,
    alternates: { canonical: `https://lotuscomputer.com/laptop-bekas/${params.slug}/` },
    openGraph: {
      title: `${title} | Lotus Computer`,
      description: desc,
      url: `https://lotuscomputer.com/laptop-bekas/${params.slug}/`,
      locale: 'id_ID',
      images: [{ url: product.foto[0], alt: `${product.nama} bekas bergaransi Surabaya` }],
    },
  }
}

const specIcons = {
  prosesor: (
    <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
      <rect x="4" y="4" width="16" height="16" rx="2"/>
      <rect x="9" y="9" width="6" height="6"/>
      <path d="M9 2v2M15 2v2M9 20v2M15 20v2M2 9h2M2 15h2M20 9h2M20 15h2"/>
    </svg>
  ),
  ram: (
    <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4"/>
    </svg>
  ),
  storage: (
    <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" d="M5 12H3a9 9 0 009 9 9 9 0 009-9h-2M5 12a9 9 0 019-9 9 9 0 019 9M5 12h14"/>
    </svg>
  ),
  layar: (
    <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
      <rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8M12 17v4"/>
    </svg>
  ),
  os: (
    <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" d="M9 3H5a2 2 0 00-2 2v4m6-6h10a2 2 0 012 2v4M9 3v18m0 0h10a2 2 0 002-2V9M9 21H5a2 2 0 01-2-2V9m0 0h18"/>
    </svg>
  ),
  baterai: (
    <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" d="M3 10h2m0 4H3m14-4h2m0 4h-2M7 7h10v10H7zM15 3v4M9 3v4"/>
    </svg>
  ),
  bobot: (
    <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" d="M3 6l3 1m0 0l-3 9a5.002 5.002 0 006.001 0M6 7l3 9M6 7l6-2m6 2l3-1m-3 1l-3 9a5.002 5.002 0 006.001 0M18 7l3 9m-3-9l-6-2m0-2v2m0 16V5m0 16H9m3 0h3"/>
    </svg>
  ),
}

const specLabels = {
  prosesor: 'Prosesor',
  ram: 'RAM',
  storage: 'Storage',
  layar: 'Layar',
  os: 'Sistem Operasi',
  baterai: 'Baterai',
  bobot: 'Bobot',
}

export default function ProductDetailPage({ params }) {
  const product = getProductBySlug(params.slug)
  if (!product) notFound()

  const otherProducts = getOtherProducts(params.slug)

  const productSchema = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.nama,
    description: product.deskripsi,
    image: product.foto,
    brand: { '@type': 'Brand', name: product.merek },
    offers: {
      '@type': 'Offer',
      priceCurrency: 'IDR',
      price: product.hargaAngka,
      availability: 'https://schema.org/InStock',
      itemCondition: 'https://schema.org/UsedCondition',
      seller: { '@type': 'LocalBusiness', name: 'Lotus Computer', url: 'https://lotuscomputer.com' },
    },
  }

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Beranda', item: 'https://lotuscomputer.com/' },
      { '@type': 'ListItem', position: 2, name: 'Laptop Bekas', item: 'https://lotuscomputer.com/laptop-bekas/' },
      { '@type': 'ListItem', position: 3, name: product.nama, item: `https://lotuscomputer.com/laptop-bekas/${product.slug}/` },
    ],
  }

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(productSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />

      {/* Breadcrumb */}
      <div className="bg-[#0F1B2D] border-b border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <nav className="flex items-center gap-2 text-white/40 text-sm flex-wrap">
            <Link href="/" className="hover:text-white transition-colors">Beranda</Link>
            <span>/</span>
            <Link href="/laptop-bekas/" className="hover:text-white transition-colors">Laptop Bekas</Link>
            <span>/</span>
            <span className="text-white">{product.nama}</span>
          </nav>
        </div>
      </div>

      {/* Detail produk */}
      <section className="py-12 bg-[#FAFAF8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-10">
            {/* Galeri */}
            <div className="space-y-3">
              <ProductGallery foto={product.foto} nama={product.nama} />
            </div>

            {/* Info */}
            <div>
              <div className="flex flex-wrap gap-2 mb-4">
                <span className="bg-[#F59E0B]/10 text-[#d97706] text-xs font-semibold px-3 py-1 rounded-full border border-[#F59E0B]/20">
                  {product.garansi}
                </span>
                <span className="bg-gray-100 text-gray-600 text-xs font-medium px-3 py-1 rounded-full">
                  {product.kondisi}
                </span>
              </div>

              <h1 className="font-heading font-extrabold text-[#0F1B2D] text-3xl sm:text-4xl tracking-tight mb-2">
                {product.nama} Bekas Bergaransi — Lotus Computer Surabaya
              </h1>

              <div className="text-3xl font-heading font-bold text-[#F59E0B] mb-6">
                {product.harga}
              </div>

              <p className="text-gray-600 leading-relaxed mb-8">{product.deskripsi}</p>

              {/* Spesifikasi */}
              <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden mb-8">
                <div className="px-5 py-3 bg-gray-50 border-b border-gray-100">
                  <h2 className="font-heading font-semibold text-[#0F1B2D] text-sm">Spesifikasi Lengkap</h2>
                </div>
                <div className="divide-y divide-gray-50">
                  {Object.entries(product.spesifikasi).map(([key, val]) => (
                    <div key={key} className="flex items-center gap-4 px-5 py-3.5">
                      <div className="w-6 text-[#F59E0B] shrink-0">{specIcons[key]}</div>
                      <span className="text-gray-500 text-sm w-28 shrink-0">{specLabels[key]}</span>
                      <span className="text-[#0F1B2D] font-medium text-sm">{val}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* CTA */}
              <div className="flex flex-col gap-3">
                <a
                  href={product.linkWhatsApp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2.5 px-6 py-4 bg-[#25D366] hover:bg-[#1ebe5d] text-white font-semibold rounded-xl transition-colors shadow-[0_4px_14px_rgba(37,211,102,0.3)]"
                >
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                  </svg>
                  Tanya via WhatsApp
                </a>
                <div className="grid grid-cols-2 gap-3">
                  <a
                    href={product.linkShopee}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 px-4 py-3.5 bg-[#ee4d2d] hover:bg-[#d94429] text-white font-semibold text-sm rounded-xl transition-colors"
                  >
                    Beli di Shopee
                  </a>
                  <a
                    href={product.linkTokopedia}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 px-4 py-3.5 bg-[#03AC0E] hover:bg-[#029a0c] text-white font-semibold text-sm rounded-xl transition-colors"
                  >
                    Beli di Tokopedia
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Produk lainnya */}
      {otherProducts.length > 0 && (
        <section className="py-16 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="font-heading font-bold text-[#0F1B2D] text-2xl mb-8">Produk Lainnya</h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-2 max-w-3xl gap-6">
              {otherProducts.map((p) => (
                <ProductCard key={p.slug} product={p} />
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  )
}
