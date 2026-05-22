import Link from 'next/link'

export default function NotFound() {
  return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center text-center px-4">
      <div className="text-[#F59E0B] font-heading font-extrabold text-8xl mb-4">404</div>
      <h2 className="font-heading font-bold text-[#0A1628] text-2xl mb-3">Halaman tidak ditemukan</h2>
      <p className="text-gray-500 mb-8">Halaman yang Anda cari tidak ada atau sudah dipindahkan.</p>
      <Link href="/" className="px-6 py-3 bg-[#2563EB] text-white font-semibold rounded-xl hover:bg-[#1d4ed8] transition-colors">
        Kembali ke Beranda
      </Link>
    </div>
  )
}

