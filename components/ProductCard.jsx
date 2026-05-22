import Link from 'next/link'
import Image from 'next/image'

export default function ProductCard({ product }) {
  return (
    <article className="group bg-white rounded-2xl overflow-hidden shadow-[0_2px_8px_rgba(15,27,45,0.08)] hover:shadow-[0_8px_24px_rgba(15,27,45,0.14)] transition-shadow duration-300 flex flex-col">
      {/* Image */}
      <div className="relative h-48 overflow-hidden bg-gray-100">
        <Image
          src={product.foto[0]}
          alt={`${product.nama} bekas bergaransi Surabaya`}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-500"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
        <span className="absolute top-3 right-3 bg-[#F59E0B] text-[#0A1628] text-xs font-bold px-2.5 py-1 rounded-full">
          {product.garansi}
        </span>
      </div>

      {/* Content */}
      <div className="flex flex-col flex-1 p-5">
        <div className="flex items-start justify-between gap-2 mb-2">
          <h3 className="font-heading font-semibold text-[#0A1628] text-base leading-tight group-hover:text-[#F59E0B] transition-colors">
            {product.nama}
          </h3>
        </div>
        <span className="text-xs text-gray-400 mb-3">{product.kondisi}</span>
        <p className="text-sm text-gray-500 leading-relaxed flex-1 mb-4 line-clamp-2">
          {product.deskripsi}
        </p>

        {/* Specs mini */}
        <div className="flex flex-wrap gap-1.5 mb-4">
          <span className="text-xs bg-gray-50 text-gray-600 px-2 py-1 rounded-md border border-gray-100">
            {product.spesifikasi.prosesor.split(' ').slice(0, 3).join(' ')}
          </span>
          <span className="text-xs bg-gray-50 text-gray-600 px-2 py-1 rounded-md border border-gray-100">
            {product.spesifikasi.ram}
          </span>
          <span className="text-xs bg-gray-50 text-gray-600 px-2 py-1 rounded-md border border-gray-100">
            {product.spesifikasi.storage}
          </span>
        </div>

        <div className="flex items-center justify-between mt-auto">
          <span className="font-heading font-bold text-[#0A1628] text-lg">
            {product.harga}
          </span>
          <Link
            href={`/laptop-bekas/${product.slug}/`}
            className="px-4 py-2 bg-[#2563EB] hover:bg-[#1d4ed8] text-white text-sm font-semibold rounded-lg transition-colors duration-150"
          >
            Lihat Detail
          </Link>
        </div>
      </div>
    </article>
  )
}

