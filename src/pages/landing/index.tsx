import { useEffect, useMemo, useState, type ReactNode } from 'react'
import { Search, PackageSearch, FileText } from 'lucide-react'
import { AppSelect } from '../../components/ui/form'
import { Hero } from '../../components/landing/Hero'
import { CategorySection } from '../../components/landing/CategorySection'
import { ProductCard } from '../../components/landing/ProductCard'
import { ProductDetailModal } from '../../components/landing/ProductDetailModal'
import { DownloadCatalogModal } from '../../components/landing/DownloadCatalogModal'
import { Features, HowToOrder } from '../../components/landing/Sections'
import { fetchProducts } from '../../services/productService'
import { CATEGORY_LABEL, SUB_CATEGORIES, type Category, type Product } from '../../types/product'

const productBullets = [
  'Produk Lengkap',
  'Harga Terjangkau',
  'Tersedia Banyak Ukuran',
  'Pengiriman Seluruh Indonesia',
]

export default function LandingPage() {
  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(false)
  const [category, setCategory] = useState<Category | 'all'>('all')
  const [subCategory, setSubCategory] = useState<string>('all')
  const [brand, setBrand] = useState('all')
  const [query, setQuery] = useState('')
  const [selected, setSelected] = useState<Product | null>(null)
  const [downloadOpen, setDownloadOpen] = useState(false)

  useEffect(() => {
    fetchProducts()
      .then((list) => setProducts(list.filter((p) => p.isActive)))
      .catch(() => setError(true))
      .finally(() => setLoading(false))
  }, [])

  const brands = useMemo(() => [...new Set(products.map((p) => p.brand))], [products])

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return products.filter((p) => {
      if (category !== 'all' && p.category !== category) return false
      if (subCategory !== 'all' && p.subCategory !== subCategory) return false
      if (brand !== 'all' && p.brand !== brand) return false
      if (!q) return true
      return (
        p.name.toLowerCase().includes(q) ||
        p.subCategory.toLowerCase().includes(q) ||
        p.variants.some((v) => v.sku.toLowerCase().includes(q))
      )
    })
  }, [products, category, subCategory, brand, query])

  const subTypeOptions = useMemo(() => {
    if (category === 'all') return []
    const inCatalog = new Set(products.filter((p) => p.category === category).map((p) => p.subCategory))
    return SUB_CATEGORIES[category].filter((s) => inCatalog.has(s))
  }, [products, category])

  const tabs: { key: Category | 'all'; label: string }[] = [
    { key: 'all', label: 'Semua Produk' },
    { key: 'tangga', label: CATEGORY_LABEL.tangga },
    { key: 'tempat-sampah', label: CATEGORY_LABEL['tempat-sampah'] },
  ]

  return (
    <>
      <Hero />
      <CategorySection
        onPick={(c) => {
          setCategory(c)
          setSubCategory('all')
        }}
      />

      <section id="katalog" className="bg-surface-section">
        <div className="mx-auto max-w-content px-4 py-12 sm:px-6 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-8">
              <h2 className="font-display text-3xl font-semibold text-black">Produk Kami</h2>
              <p className="mt-3 text-sm leading-relaxed text-ink-body">
                Tangga teleskopik, multipurpose, fiberglass, dan tempat sampah HDPE virgin — distributor dengan stok
                gudang siap kirim. Pilih varian lalu hubungi WhatsApp untuk pemesanan dan harga grosir.
              </p>
              <button
                type="button"
                onClick={() => setDownloadOpen(true)}
                className="mt-4 inline-flex cursor-pointer items-center gap-2 text-sm font-semibold text-plj hover:underline"
              >
                <FileText className="size-4" /> Unduh Katalog PDF
              </button>
            </div>
            <ul className="lg:col-span-4 space-y-2 text-sm text-ink-body">
              {productBullets.map((item) => (
                <li key={item} className="flex gap-2">
                  <span className="text-[#dbdbdb]">*</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-10 flex flex-col gap-4 rounded-xl border border-slate-200/80 bg-white p-4 shadow-sm lg:flex-row lg:items-center lg:justify-between">
            <div className="flex flex-wrap gap-2" role="tablist" aria-label="Kategori">
              {tabs.map((t) => (
                <button
                  key={t.key}
                  type="button"
                  role="tab"
                  aria-selected={category === t.key}
                  onClick={() => {
                    setCategory(t.key)
                    setSubCategory('all')
                  }}
                  className={`btn-pill cursor-pointer px-4 py-2 text-xs font-semibold uppercase tracking-wide transition ${
                    category === t.key
                      ? 'bg-plj text-white'
                      : 'bg-cta-btn text-ink-body hover:bg-cta-btn-hover'
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>

            {subTypeOptions.length > 0 && (
              <div className="flex flex-wrap gap-2 border-t border-slate-100 pt-3 lg:border-t-0 lg:pt-0">
                <button
                  type="button"
                  onClick={() => setSubCategory('all')}
                  className={`cursor-pointer rounded-full px-3 py-1.5 text-[11px] font-semibold transition ${
                    subCategory === 'all' ? 'bg-slate-800 text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  Semua tipe
                </button>
                {subTypeOptions.map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => setSubCategory(s)}
                    className={`cursor-pointer rounded-full px-3 py-1.5 text-[11px] font-semibold transition ${
                      subCategory === s ? 'bg-slate-800 text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            )}

            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              {brands.length > 0 && (
                <div className="sm:w-44">
                  <AppSelect
                    value={brand}
                    onChange={(e) => setBrand(e.target.value)}
                    variant="rounded"
                    aria-label="Filter merek"
                    options={[
                      { value: 'all', label: 'Semua Merek' },
                      ...brands.map((b) => ({ value: b, label: `Merek ${b}` })),
                    ]}
                  />
                </div>
              )}
              <div className="relative flex-1 sm:w-72">
                <Search className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-slate-400" />
                <input
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Cari nama atau SKU…"
                  aria-label="Cari produk"
                  className="w-full rounded-full border border-slate-300 bg-white py-2.5 pr-3.5 pl-10 text-xs font-medium outline-none focus:border-plj focus:ring-2 focus:ring-plj/20"
                />
              </div>
            </div>
          </div>

          {!loading && !error && (
            <p className="mt-6 text-xs font-medium text-slate-500">
              Menampilkan {filtered.length} dari {products.length} produk
            </p>
          )}

          {loading ? (
            <CatalogSkeleton />
          ) : error ? (
            <StateBox tone="error" title="Gagal memuat katalog" desc="Periksa koneksi atau aturan Firestore." />
          ) : filtered.length === 0 ? (
            <StateBox
              tone="empty"
              title="Produk tidak ditemukan"
              desc="Sesuaikan filter atau kata kunci pencarian."
              icon={<PackageSearch className="mx-auto size-12 text-slate-300" />}
            />
          ) : (
            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {filtered.map((p) => (
                <ProductCard key={p.id} product={p} onOpen={() => setSelected(p)} />
              ))}
            </div>
          )}
        </div>
      </section>

      <Features />
      <HowToOrder />
      <ProductDetailModal product={selected} onClose={() => setSelected(null)} />
      <DownloadCatalogModal isOpen={downloadOpen} onClose={() => setDownloadOpen(false)} />
    </>
  )
}

function CatalogSkeleton() {
  return (
    <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {Array.from({ length: 8 }).map((_, i) => (
        <div key={i} className="h-72 animate-pulse rounded-xl bg-slate-200/70" />
      ))}
    </div>
  )
}

function StateBox({
  tone,
  title,
  desc,
  icon,
}: {
  tone: 'error' | 'empty'
  title: string
  desc: string
  icon?: ReactNode
}) {
  const styles =
    tone === 'error'
      ? 'border-red-200 bg-red-50 text-red-800'
      : 'border-dashed border-slate-300 bg-white text-slate-700'
  return (
    <div className={`mt-6 rounded-xl border p-12 text-center ${styles}`}>
      {icon}
      <p className="mt-2 font-semibold">{title}</p>
      <p className="mt-1 text-sm opacity-80">{desc}</p>
    </div>
  )
}