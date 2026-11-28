import { useEffect, useState } from 'react'
import { FileText, Download, FolderDown } from 'lucide-react'
import { AppModal } from '../ui/AppModal'
import { fetchCatalogs } from '../../services/catalogService'
import type { CatalogItem } from '../../types/catalog'

interface Props {
  isOpen: boolean
  onClose: () => void
}

export function DownloadCatalogModal({ isOpen, onClose }: Props) {
  const [catalogs, setCatalogs] = useState<CatalogItem[]>([])
  const [loading, setLoading] = useState(true)
  const [selectedCat, setSelectedCat] = useState('Semua')

  useEffect(() => {
    if (!isOpen) return
    let active = true
    fetchCatalogs()
      .then((list) => {
        if (active) setCatalogs(list.filter((c) => c.isActive))
      })
      .finally(() => {
        if (active) setLoading(false)
      })
    return () => {
      active = false
    }
  }, [isOpen])

  const uniqueCats = [
    ...new Set(
      catalogs
        .map((c) => c.category || 'Umum')
        .filter((c) => c !== 'Semua' && c !== 'Semua Produk'),
    ),
  ]
  const categories = ['Semua', ...uniqueCats]

  const filtered = selectedCat === 'Semua'
    ? catalogs
    : catalogs.filter((c) => (c.category || 'Umum') === selectedCat)

  return (
    <AppModal
      isOpen={isOpen}
      onClose={onClose}
      size="lg"
      title="Download Katalog & Brosur Produk PDF"
    >
      <div className="space-y-5">
        <p className="text-xs text-slate-500 font-medium">
          Unduh dokumen brosur spesifikasi teknis, daftar harga grosir, dan katalog resmi produk Tangga & Tempat Sampah Dalton & Denko.
        </p>

        {/* Category Tabs */}
        {catalogs.length > 0 && (
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCat(cat)}
                className={`cursor-pointer rounded-2xl px-3.5 py-1.5 text-xs font-black transition-all ${
                  selectedCat === cat
                    ? 'bg-navy-950 text-amber-300 shadow-sm'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        )}

        {/* Catalog List */}
        {loading ? (
          <div className="space-y-3">
            {Array.from({ length: 3 }).map((_, i) => (
              <div key={i} className="h-24 animate-pulse rounded-2xl bg-slate-100" />
            ))}
          </div>
        ) : filtered.length === 0 ? (
          <div className="rounded-3xl border border-dashed border-slate-300 bg-slate-50 p-8 text-center">
            <FolderDown className="mx-auto size-10 text-slate-300" />
            <p className="mt-2 font-bold text-slate-700 text-sm">Belum ada katalog untuk diunduh</p>
            <p className="text-xs text-slate-400">Silakan hubungi customer service via WhatsApp untuk meminta brosur terbaru.</p>
          </div>
        ) : (
          <div className="space-y-3 max-h-[60vh] overflow-y-auto pr-1">
            {filtered.map((cat) => (
              <div
                key={cat.id}
                className="group flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-2xl border border-slate-200/80 bg-white p-4.5 shadow-sm transition-all hover:border-brand/40 hover:shadow-md"
              >
                <div className="flex items-start gap-3.5">
                  <div className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-brand-soft text-brand font-black shadow-inner group-hover:bg-brand group-hover:text-white transition-colors">
                    <FileText className="size-6" />
                  </div>
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="rounded-md bg-amber-400/20 px-2 py-0.5 text-[10px] font-black text-amber-700 uppercase">
                        {cat.category || 'PDF'}
                      </span>
                      {cat.fileSize && <span className="text-[11px] font-bold text-slate-400">{cat.fileSize}</span>}
                    </div>
                    <h4 className="mt-1 font-extrabold text-slate-900 text-base leading-snug group-hover:text-brand transition-colors">
                      {cat.title}
                    </h4>
                    {cat.description && (
                      <p className="mt-0.5 text-xs text-slate-500 font-medium line-clamp-2">
                        {cat.description}
                      </p>
                    )}
                  </div>
                </div>

                <a
                  href={cat.fileUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  download
                  className="inline-flex shrink-0 items-center justify-center gap-2 rounded-2xl bg-navy-950 px-5 py-3 text-xs font-black text-amber-300 transition-all hover:bg-brand hover:text-white hover:shadow-lg hover:shadow-brand/20 active:scale-95"
                >
                  <Download className="size-4" />
                  <span>Download PDF</span>
                </a>
              </div>
            ))}
          </div>
        )}
      </div>
    </AppModal>
  )
}
