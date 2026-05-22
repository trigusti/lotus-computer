import './globals.css'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import WhatsAppButton from '../components/WhatsAppButton'

export const metadata = {
  metadataBase: new URL('https://lotuscomputer.com'),
  title: {
    default: 'Laptop Bekas Bergaransi Surabaya | Lotus Computer',
    template: '%s | Lotus Computer',
  },
  description: 'Beli laptop bekas bergaransi toko di Lotus Computer Surabaya. Stok ThinkPad, MacBook, HP, Dell, ASUS & Acer. Harga transparan, tersedia sewa laptop harian & bulanan.',
  keywords: ['laptop bekas Surabaya', 'laptop second bergaransi', 'toko laptop Surabaya', 'sewa laptop Surabaya', 'rental laptop Surabaya'],
  authors: [{ name: 'Lotus Computer' }],
  robots: { index: true, follow: true },
  openGraph: {
    type: 'website',
    locale: 'id_ID',
    siteName: 'Lotus Computer',
    title: 'Laptop Bekas Bergaransi Surabaya | Lotus Computer',
    description: 'Beli laptop bekas bergaransi toko di Lotus Computer Surabaya. Stok ThinkPad, MacBook, HP, Dell, ASUS & Acer. Harga transparan, tersedia sewa laptop harian & bulanan.',
    url: 'https://lotuscomputer.com/',
  },
}

const localBusinessSchema = {
  '@context': 'https://schema.org',
  '@type': 'LocalBusiness',
  name: 'Lotus Computer',
  description: 'Toko laptop bekas bergaransi dan rental laptop Surabaya. Stok lengkap ThinkPad, MacBook, HP, Dell, ASUS, Acer. Melayani jual beli, sewa harian hingga bulanan, dan grosir instansi.',
  url: 'https://lotuscomputer.com',
  telephone: '+620811325330',
  foundingDate: '2017',
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'Jl. Kusuma Bangsa No.53A',
    addressLocality: 'Surabaya',
    addressRegion: 'Jawa Timur',
    postalCode: '60272',
    addressCountry: 'ID',
  },
  geo: {
    '@type': 'GeoCoordinates',
    latitude: -7.2575,
    longitude: 112.7521,
  },
  openingHoursSpecification: [
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
      opens: '09:00',
      closes: '18:00',
    },
  ],
  areaServed: 'Surabaya, Sidoarjo, Gresik',
  priceRange: 'Rp',
}

export default function RootLayout({ children }) {
  return (
    <html lang="id">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
        />
      </head>
      <body>
        <Navbar />
        <main>{children}</main>
        <Footer />
        <WhatsAppButton />
      </body>
    </html>
  )
}
