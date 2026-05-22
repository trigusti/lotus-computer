'use client'

import { useState } from 'react'
import Lightbox from './Lightbox'

export default function ProductGallery({ foto, nama }) {
  const [lightboxIndex, setLightboxIndex] = useState(null)

  const open = (i) => setLightboxIndex(i)
  const close = () => setLightboxIndex(null)
  const prev = () => setLightboxIndex((i) => ((i - 1) % foto.length + foto.length) % foto.length)
  const next = () => setLightboxIndex((i) => (i + 1) % foto.length)

  return (
    <>
      {/* Main image */}
      <div
        className="relative aspect-[4/3] rounded-2xl overflow-hidden bg-gray-100 shadow-[0_4px_16px_rgba(15,27,45,0.1)] cursor-zoom-in"
        onClick={() => open(0)}
      >
        <img
          src={foto[0]}
          alt={`${nama} bekas bergaransi Surabaya`}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
        {/* Zoom hint */}
        <div className="absolute bottom-3 right-3 bg-black/50 text-white text-xs px-2.5 py-1 rounded-full flex items-center gap-1.5">
          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7"/>
          </svg>
          Klik untuk perbesar
        </div>
      </div>

      {/* Thumbnails */}
      <div className="grid grid-cols-2 gap-3">
        {foto.slice(1).map((src, i) => (
          <div
            key={i}
            className="relative aspect-video rounded-xl overflow-hidden bg-gray-100 cursor-zoom-in hover:opacity-90 transition-opacity"
            onClick={() => open(i + 1)}
          >
            <img
              src={src}
              alt={`${nama} foto ${i + 2}`}
              className="w-full h-full object-cover"
            />
          </div>
        ))}
      </div>

      {/* Lightbox */}
      {lightboxIndex !== null && (
        <Lightbox
          images={foto}
          currentIndex={lightboxIndex}
          onClose={close}
          onPrev={prev}
          onNext={next}
        />
      )}
    </>
  )
}
