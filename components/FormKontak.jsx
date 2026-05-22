'use client'

import { useState } from 'react'

export default function FormKontak() {
  const [form, setForm] = useState({
    nama: '',
    hp: '',
    kebutuhan: 'Beli Laptop',
    merek: '',
    pesan: '',
  })

  const handleSubmit = (e) => {
    e.preventDefault()
    const text = encodeURIComponent(
      `Halo Lotus Computer! Berikut data saya:\n\n` +
      `Nama: ${form.nama}\n` +
      `No. HP: ${form.hp}\n` +
      `Kebutuhan: ${form.kebutuhan}\n` +
      `Merek/Spesifikasi: ${form.merek}\n` +
      `Pesan: ${form.pesan}`
    )
    window.open(`https://wa.me/620811325330?text=${text}`, '_blank')
  }

  const inputClass = "w-full px-4 py-3 bg-white border border-gray-200 rounded-xl text-[#0A1628] text-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#F59E0B]/40 focus:border-[#F59E0B] transition-colors"

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-[#0A1628] mb-1.5" htmlFor="nama">
            Nama Lengkap <span className="text-red-500">*</span>
          </label>
          <input
            id="nama"
            type="text"
            required
            placeholder="Contoh: Budi Santoso"
            className={inputClass}
            value={form.nama}
            onChange={(e) => setForm({ ...form, nama: e.target.value })}
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-[#0A1628] mb-1.5" htmlFor="hp">
            No. HP / WhatsApp <span className="text-red-500">*</span>
          </label>
          <input
            id="hp"
            type="tel"
            required
            placeholder="Contoh: 08123456789"
            className={inputClass}
            value={form.hp}
            onChange={(e) => setForm({ ...form, hp: e.target.value })}
          />
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-[#0A1628] mb-1.5" htmlFor="kebutuhan">
          Kebutuhan <span className="text-red-500">*</span>
        </label>
        <select
          id="kebutuhan"
          required
          className={inputClass}
          value={form.kebutuhan}
          onChange={(e) => setForm({ ...form, kebutuhan: e.target.value })}
        >
          <option value="Beli Laptop">Beli Laptop Bekas</option>
          <option value="Sewa Laptop">Sewa / Rental Laptop</option>
          <option value="Konsultasi">Konsultasi Laptop</option>
          <option value="Lainnya">Lainnya</option>
        </select>
      </div>

      <div>
        <label className="block text-sm font-medium text-[#0A1628] mb-1.5" htmlFor="merek">
          Merek / Spesifikasi yang Diinginkan
        </label>
        <input
          id="merek"
          type="text"
          placeholder="Contoh: ThinkPad i5, budget 5 juta"
          className={inputClass}
          value={form.merek}
          onChange={(e) => setForm({ ...form, merek: e.target.value })}
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-[#0A1628] mb-1.5" htmlFor="pesan">
          Pesan Tambahan
        </label>
        <textarea
          id="pesan"
          rows={4}
          placeholder="Ceritakan lebih detail kebutuhan Anda..."
          className={inputClass + ' resize-none'}
          value={form.pesan}
          onChange={(e) => setForm({ ...form, pesan: e.target.value })}
        />
      </div>

      <button
        type="submit"
        className="w-full flex items-center justify-center gap-2 px-6 py-3.5 bg-[#16A34A] hover:bg-[#15803d] text-white font-semibold rounded-xl transition-colors duration-150 shadow-[0_4px_14px_rgba(22,163,74,0.35)] hover:shadow-[0_6px_20px_rgba(22,163,74,0.45)] active:scale-[0.98]"
      >
        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
        </svg>
        Kirim via WhatsApp
      </button>
    </form>
  )
}

