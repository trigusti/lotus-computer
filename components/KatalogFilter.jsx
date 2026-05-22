'use client'

import { useState, useMemo } from 'react'
import ProductCard from './ProductCard'

const MEREK_OPTIONS = ['Lenovo', 'MacBook', 'ASUS', 'HP', 'Dell', 'Acer']
const RAM_OPTIONS = ['4 GB', '8 GB', '16 GB', '32 GB']
const PROSESOR_OPTIONS = [
  'Intel Celeron',
  'Intel Core i3',
  'Intel Core i5',
  'Intel Core i7',
  'Intel Core i9',
  'AMD Ryzen 5',
  'AMD Ryzen 7',
  'Apple M1',
  'Apple M2',
  'Apple M3',
]
const STORAGE_OPTIONS = ['128 GB', '256 GB', '512 GB', '1 TB']

function parseRAM(ramStr) {
  const m = ramStr.match(/^(\d+)\s*GB/)
  return m ? `${m[1]} GB` : null
}

function parseStorage(storageStr) {
  if (storageStr.includes('1 TB') || storageStr.includes('1TB')) return '1 TB'
  const m = storageStr.match(/^(\d+)\s*GB/)
  return m ? `${m[1]} GB` : null
}

export default function KatalogFilter({ products }) {
  const [open, setOpen] = useState(false)

  // pending (in popup)
  const [pendingMerek, setPendingMerek] = useState([])
  const [pendingRAM, setPendingRAM] = useState([])
  const [pendingProsesor, setPendingProsesor] = useState([])
  const [pendingStorage, setPendingStorage] = useState([])
  const [pendingSort, setPendingSort] = useState('')

  // applied
  const [filterMerek, setFilterMerek] = useState([])
  const [filterRAM, setFilterRAM] = useState([])
  const [filterProsesor, setFilterProsesor] = useState([])
  const [filterStorage, setFilterStorage] = useState([])
  const [sortHarga, setSortHarga] = useState('')

  function openPopup() {
    setPendingMerek(filterMerek)
    setPendingRAM(filterRAM)
    setPendingProsesor(filterProsesor)
    setPendingStorage(filterStorage)
    setPendingSort(sortHarga)
    setOpen(true)
  }

  function applyFilter() {
    setFilterMerek(pendingMerek)
    setFilterRAM(pendingRAM)
    setFilterProsesor(pendingProsesor)
    setFilterStorage(pendingStorage)
    setSortHarga(pendingSort)
    setOpen(false)
  }

  function resetFilter() {
    setPendingMerek([])
    setPendingRAM([])
    setPendingProsesor([])
    setPendingStorage([])
    setPendingSort('')
  }

  function toggle(arr, setArr, val) {
    setArr(arr.includes(val) ? arr.filter((x) => x !== val) : [...arr, val])
  }

  function removeChip(type, val) {
    if (type === 'merek') setFilterMerek((p) => p.filter((x) => x !== val))
    if (type === 'ram') setFilterRAM((p) => p.filter((x) => x !== val))
    if (type === 'prosesor') setFilterProsesor((p) => p.filter((x) => x !== val))
    if (type === 'storage') setFilterStorage((p) => p.filter((x) => x !== val))
    if (type === 'sort') setSortHarga('')
  }

  const filtered = useMemo(() => {
    let result = products.filter((p) => {
      if (filterMerek.length > 0 && !filterMerek.includes(p.merek)) return false
      if (filterRAM.length > 0) {
        const ramVal = parseRAM(p.spesifikasi.ram)
        if (!ramVal || !filterRAM.includes(ramVal)) return false
      }
      if (filterProsesor.length > 0 && !filterProsesor.includes(p.spesifikasi.generasiProsesor)) return false
      if (filterStorage.length > 0) {
        const storVal = parseStorage(p.spesifikasi.storage)
        if (!storVal || !filterStorage.includes(storVal)) return false
      }
      return true
    })
    if (sortHarga === 'termurah') result = [...result].sort((a, b) => a.hargaAngka - b.hargaAngka)
    if (sortHarga === 'termahal') result = [...result].sort((a, b) => b.hargaAngka - a.hargaAngka)
    return result
  }, [products, filterMerek, filterRAM, filterProsesor, filterStorage, sortHarga])

  const activeChips = [
    ...filterMerek.map((v) => ({ type: 'merek', val: v, label: v })),
    ...filterRAM.map((v) => ({ type: 'ram', val: v, label: `RAM ${v}` })),
    ...filterProsesor.map((v) => ({ type: 'prosesor', val: v, label: v })),
    ...filterStorage.map((v) => ({ type: 'storage', val: v, label: `Storage ${v}` })),
    ...(sortHarga ? [{ type: 'sort', val: sortHarga, label: sortHarga === 'termurah' ? 'Termurah Dulu' : 'Termahal Dulu' }] : []),
  ]

  return (
    <>
      {/* Toolbar */}
      <div className="flex items-center justify-between mb-6 flex-wrap gap-3">
        <p className="text-gray-500 text-sm">{filtered.length} produk tersedia</p>
        <button
          onClick={openPopup}
          className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#0A1628] hover:bg-[#0f2040] text-white text-sm font-semibold rounded-xl transition-colors"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M3 4h18M7 8h10M11 12h2M9 16h6"/>
          </svg>
          Filter &amp; Urutkan
          {activeChips.length > 0 && (
            <span className="bg-[#F59E0B] text-[#0A1628] text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center">
              {activeChips.length}
            </span>
          )}
        </button>
      </div>

      {/* Active chips */}
      {activeChips.length > 0 && (
        <div className="flex flex-wrap gap-2 mb-6">
          {activeChips.map((chip) => (
            <button
              key={`${chip.type}-${chip.val}`}
              onClick={() => removeChip(chip.type, chip.val)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#F59E0B]/10 text-[#d97706] border border-[#F59E0B]/30 text-xs font-semibold rounded-full hover:bg-[#F59E0B]/20 transition-colors"
            >
              {chip.label}
              <svg className="w-3 h-3" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12"/>
              </svg>
            </button>
          ))}
        </div>
      )}

      {/* Product grid */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.length > 0 ? (
          filtered.map((product) => <ProductCard key={product.slug} product={product} />)
        ) : (
          <div className="col-span-3 text-center py-16 text-gray-400">
            <p className="text-lg font-medium mb-2">Tidak ada produk yang cocok</p>
            <p className="text-sm">Coba ubah atau reset filter</p>
          </div>
        )}
      </div>

      {/* Popup overlay */}
      {open && (
        <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center">
          <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={() => setOpen(false)} />
          <div className="relative bg-white w-full sm:max-w-lg rounded-t-3xl sm:rounded-2xl shadow-2xl max-h-[85vh] flex flex-col">
            {/* Header */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
              <h2 className="font-heading font-bold text-[#0A1628] text-lg">Filter &amp; Urutkan</h2>
              <button onClick={() => setOpen(false)} className="text-gray-400 hover:text-gray-600 transition-colors">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12"/>
                </svg>
              </button>
            </div>

            {/* Scrollable body */}
            <div className="overflow-y-auto px-6 py-5 space-y-6">
              {/* Sort */}
              <FilterSection title="Urutkan Harga">
                {[
                  { val: 'termurah', label: 'Harga: Termurah Dulu' },
                  { val: 'termahal', label: 'Harga: Termahal Dulu' },
                ].map((opt) => (
                  <RadioOption
                    key={opt.val}
                    label={opt.label}
                    checked={pendingSort === opt.val}
                    onChange={() => setPendingSort(pendingSort === opt.val ? '' : opt.val)}
                  />
                ))}
              </FilterSection>

              {/* Merek */}
              <FilterSection title="Merek">
                {MEREK_OPTIONS.map((m) => (
                  <CheckOption
                    key={m}
                    label={m}
                    checked={pendingMerek.includes(m)}
                    onChange={() => toggle(pendingMerek, setPendingMerek, m)}
                  />
                ))}
              </FilterSection>

              {/* RAM */}
              <FilterSection title="RAM">
                {RAM_OPTIONS.map((r) => (
                  <CheckOption
                    key={r}
                    label={r}
                    checked={pendingRAM.includes(r)}
                    onChange={() => toggle(pendingRAM, setPendingRAM, r)}
                  />
                ))}
              </FilterSection>

              {/* Prosesor */}
              <FilterSection title="Prosesor">
                {PROSESOR_OPTIONS.map((p) => (
                  <CheckOption
                    key={p}
                    label={p}
                    checked={pendingProsesor.includes(p)}
                    onChange={() => toggle(pendingProsesor, setPendingProsesor, p)}
                  />
                ))}
              </FilterSection>

              {/* Storage */}
              <FilterSection title="Storage">
                {STORAGE_OPTIONS.map((s) => (
                  <CheckOption
                    key={s}
                    label={s}
                    checked={pendingStorage.includes(s)}
                    onChange={() => toggle(pendingStorage, setPendingStorage, s)}
                  />
                ))}
              </FilterSection>
            </div>

            {/* Footer */}
            <div className="px-6 py-4 border-t border-gray-100 flex gap-3">
              <button
                onClick={resetFilter}
                className="flex-1 px-4 py-3 border border-gray-200 text-gray-600 font-semibold text-sm rounded-xl hover:bg-gray-50 transition-colors"
              >
                Reset
              </button>
              <button
                onClick={applyFilter}
                className="flex-1 px-4 py-3 bg-[#0A1628] text-white font-semibold text-sm rounded-xl hover:bg-[#0f2040] transition-colors"
              >
                Terapkan Filter
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  )
}

function FilterSection({ title, children }) {
  return (
    <div>
      <p className="font-heading font-semibold text-[#0A1628] text-sm mb-3">{title}</p>
      <div className="space-y-2">{children}</div>
    </div>
  )
}

function CheckOption({ label, checked, onChange }) {
  return (
    <label className="flex items-center gap-3 cursor-pointer group">
      <div
        className={`w-5 h-5 rounded border-2 flex items-center justify-center shrink-0 transition-colors ${
          checked ? 'bg-[#0A1628] border-[#0A1628]' : 'border-gray-300 group-hover:border-[#0A1628]'
        }`}
        onClick={onChange}
      >
        {checked && (
          <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" strokeWidth="3" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7"/>
          </svg>
        )}
      </div>
      <input type="checkbox" className="sr-only" checked={checked} onChange={onChange} />
      <span className="text-sm text-gray-700 group-hover:text-[#0A1628] transition-colors">{label}</span>
    </label>
  )
}

function RadioOption({ label, checked, onChange }) {
  return (
    <label className="flex items-center gap-3 cursor-pointer group">
      <div
        className={`w-5 h-5 rounded-full border-2 flex items-center justify-center shrink-0 transition-colors ${
          checked ? 'border-[#0A1628]' : 'border-gray-300 group-hover:border-[#0A1628]'
        }`}
        onClick={onChange}
      >
        {checked && <div className="w-2.5 h-2.5 rounded-full bg-[#0A1628]" />}
      </div>
      <input type="radio" className="sr-only" checked={checked} onChange={onChange} />
      <span className="text-sm text-gray-700 group-hover:text-[#0A1628] transition-colors">{label}</span>
    </label>
  )
}
