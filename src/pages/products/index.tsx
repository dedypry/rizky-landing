import { useCallback, useEffect, useMemo, useState } from 'react'
import { Button } from '@heroui/react'
import { ChevronLeft, ChevronRight, Database, Pencil, Plus, Search, Trash2 } from 'lucide-react'
import { ProductFormModal } from '../../components/admin/ProductFormModal'
import { ProductImage } from '../../components/landing/ProductCard'
import { AppModal } from '../../components/ui/AppModal'
import { Toggle, inputCls, AppSelect } from '../../components/ui/form'
import {
  BROCHURE_PRODUCTS,
  DUSTBIN_BROCHURE_PRODUCTS,
  LADDER_BROCHURE_PRODUCTS,
} from '../../data/brochureProducts'
import {
  createProduct,
  fetchProducts,
  seedProducts,
  setProductActive,
  softDeleteProduct,
  updateProduct,
} from '../../services/productService'
import { CATEGORY_LABEL, type Category, type Product, type ProductInput } from '../../types/product'
import { priceRange, rupiah } from '../../utils/format'

export default function ProductsPage() {
  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState<Category | 'all'>('all')
  const [page, setPage] = useState(1)
  const [pageSize, setPageSize] = useState(10)
  const [formOpen, setFormOpen] = useState(false)
  const [editing, setEditing] = useState<Product | null>(null)
  const [deleting, setDeleting] = useState<Product | null>(null)
  const [busy, setBusy] = useState(false)

  const load = useCallback(async () => {
    try {
      setProducts(await fetchProducts())
      setError('')
    } catch {
      setError('Gagal memuat produk. Periksa aturan Firestore.')
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    let active = true
    fetchProducts()
      .then((data) => {
        if (!active) return
        setProducts(data)
        setError('')
      })
      .catch(() => {
        if (active) setError('Gagal memuat produk. Periksa aturan Firestore.')
      })
      .finally(() => {
        if (active) setLoading(false)
      })
    return () => {
      active = false
    }
  }, [])

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return products.filter(
      (p) =>
        (category === 'all' || p.category === category) &&
        (!q || p.name.toLowerCase().includes(q) || p.variants.some((v) => v.sku.toLowerCase().includes(q))),
    )
  }, [products, query, category])

  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize))
  const safePage = Math.min(page, totalPages)
  const paginated = useMemo(
    () => filtered.slice((safePage - 1) * pageSize, safePage * pageSize),
    [filtered, safePage, pageSize],
  )

  const save = async (data: ProductInput) => {
    if (editing) await updateProduct(editing.id, data)
    else await createProduct(data)
    await load()
  }

  const toggleActive = async (p: Product, v: boolean) => {
    setProducts((list) => list.map((x) => (x.id === p.id ? { ...x, isActive: v } : x)))
    try {
      await setProductActive(p.id, v)
    } catch {
      await load()
    }
  }

  const confirmDelete = async () => {
    if (!deleting) return
    setBusy(true)
    try {
      await softDeleteProduct(deleting.id)
      setDeleting(null)
      await load()
    } finally {
      setBusy(false)
    }
  }

  const missingSeeds = useMemo(() => {
    const existing = new Set(products.map((p) => p.name.trim().toLowerCase()))
    return BROCHURE_PRODUCTS.filter((b) => !existing.has(b.name.trim().toLowerCase()))
  }, [products])

  const missingLadder = useMemo(
    () => missingSeeds.filter((p) => p.category === 'tangga'),
    [missingSeeds],
  )
  const missingDustbin = useMemo(
    () => missingSeeds.filter((p) => p.category === 'tempat-sampah'),
    [missingSeeds],
  )

  const seed = async (items: typeof missingSeeds) => {
    if (items.length === 0) return
    setBusy(true)
    setError('')
    try {
      await seedProducts(items)
      await load()
    } catch (err) {
      console.error('Seed products error:', err)
      const msg = err instanceof Error ? err.message : String(err)
      setError(`Gagal migrasi data contoh: ${msg}. Pastikan Anda login dan aturan Firestore di Firebase Console sudah diupdate.`)
    } finally {
      setBusy(false)
    }
  }

  return (
    <div className="mx-auto max-w-6xl space-y-5">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900">Kelola Katalog</h1>
          <p className="text-slate-500">{products.length} produk terdaftar</p>
        </div>
        <div className="flex flex-wrap gap-2">
          {products.length > 0 && missingSeeds.length > 0 && (
            <>
              {missingDustbin.length > 0 && (
                <Button variant="secondary" onPress={() => seed(missingDustbin)} isDisabled={busy}>
                  <Database className="size-4" /> {busy ? 'Memuat…' : `+${missingDustbin.length} tempat sampah`}
                </Button>
              )}
              {missingLadder.length > 0 && (
                <Button variant="secondary" onPress={() => seed(missingLadder)} isDisabled={busy}>
                  <Database className="size-4" /> {busy ? 'Memuat…' : `+${missingLadder.length} tangga`}
                </Button>
              )}
              {missingDustbin.length > 0 && missingLadder.length > 0 && (
                <Button variant="secondary" onPress={() => seed(missingSeeds)} isDisabled={busy}>
                  <Database className="size-4" /> {busy ? 'Memuat…' : `Migrasi semua (+${missingSeeds.length})`}
                </Button>
              )}
            </>
          )}
          <Button
            variant="primary"
            onPress={() => {
              setEditing(null)
              setFormOpen(true)
            }}
          >
            <Plus className="size-4" /> Tambah produk
          </Button>
        </div>
      </div>

      <div className="flex flex-col gap-3 rounded-2xl border border-slate-200 bg-white p-3 sm:flex-row sm:items-center">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-slate-400" />
          <input value={query} onChange={(e) => { setQuery(e.target.value); setPage(1) }} placeholder="Cari nama atau SKU…" aria-label="Cari" className={`${inputCls} pl-10`} />
        </div>
        <div className="sm:w-48">
          <AppSelect
            value={category}
            onChange={(e) => { setCategory(e.target.value as Category | 'all'); setPage(1) }}
            aria-label="Kategori"
            options={[
              { value: 'all', label: 'Semua kategori' },
              { value: 'tangga', label: 'Tangga' },
              { value: 'tempat-sampah', label: 'Tempat Sampah' },
            ]}
          />
        </div>
      </div>

      {error && <p role="alert" className="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700">{error}</p>}

      {loading ? (
        <div className="h-48 animate-pulse rounded-2xl bg-slate-200" />
      ) : products.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center">
          <Database className="mx-auto size-12 text-slate-300" />
          <p className="mt-3 font-bold text-slate-800">Belum ada produk</p>
          <p className="mx-auto max-w-md text-sm text-slate-500">
            Migrasi dari brosur:{' '}
            <b>{DUSTBIN_BROCHURE_PRODUCTS.length} seri tempat sampah</b> (HDPE U-Series, roda, pedal, medis, tiang, indoor)
            dan <b>{LADDER_BROCHURE_PRODUCTS.length} seri tangga</b> (Dalton, Denko, Triple S). Varian, dimensi, berat, &amp; stok
            terisi — harga diisi sendiri.
          </p>
          <div className="mt-4 flex flex-wrap justify-center gap-2">
            <Button variant="primary" onPress={() => seed(missingDustbin)} isDisabled={busy || missingDustbin.length === 0}>
              {busy ? 'Memuat…' : `Muat ${DUSTBIN_BROCHURE_PRODUCTS.length} seri tempat sampah`}
            </Button>
            <Button variant="primary" onPress={() => seed(missingLadder)} isDisabled={busy || missingLadder.length === 0}>
              {busy ? 'Memuat…' : `Muat ${LADDER_BROCHURE_PRODUCTS.length} seri tangga`}
            </Button>
            <Button variant="secondary" onPress={() => seed(missingSeeds)} isDisabled={busy}>
              {busy ? 'Memuat…' : `Muat semua (${BROCHURE_PRODUCTS.length})`}
            </Button>
          </div>
        </div>
      ) : (
        <>
          <ul className="space-y-3">
            {paginated.map((p) => {
              const range = priceRange(p)
              return (
                <li key={p.id} className={`flex flex-col gap-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:flex-row sm:items-center ${p.isActive ? '' : 'opacity-60'}`}>
                  <div className="size-20 shrink-0 overflow-hidden rounded-xl">
                    <ProductImage product={p} />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-xs font-bold tracking-wider text-brand uppercase">
                      {p.brand} • {CATEGORY_LABEL[p.category]} • {p.subCategory}
                    </p>
                    <h2 className="truncate font-bold text-slate-900">{p.name}</h2>
                    <p className="text-sm text-slate-500">
                      {p.variants.length} varian •{' '}
                      {range ? `${rupiah(range.min)}${range.max > range.min ? ` – ${rupiah(range.max)}` : ''}` : 'Harga belum diisi'}
                    </p>
                  </div>
                  <div className="flex items-center justify-between gap-4 sm:justify-end">
                    <label className="flex items-center gap-2 text-xs font-semibold text-slate-500">
                      <Toggle checked={p.isActive} onChange={(v) => toggleActive(p, v)} label={`Aktifkan ${p.name}`} />
                      {p.isActive ? 'Aktif' : 'Nonaktif'}
                    </label>
                    <div className="flex gap-1">
                      <button type="button" aria-label={`Edit ${p.name}`} onClick={() => { setEditing(p); setFormOpen(true) }} className="cursor-pointer rounded-lg p-2 text-slate-600 hover:bg-slate-100">
                        <Pencil className="size-4" />
                      </button>
                      <button type="button" aria-label={`Hapus ${p.name}`} onClick={() => setDeleting(p)} className="cursor-pointer rounded-lg p-2 text-red-500 hover:bg-red-50">
                        <Trash2 className="size-4" />
                      </button>
                    </div>
                  </div>
                </li>
              )
            })}
            {filtered.length === 0 && <p className="py-8 text-center text-slate-500">Tidak ada produk yang cocok.</p>}
          </ul>

          {filtered.length > 0 && (
            <div className="flex flex-col items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm sm:flex-row">
              <div className="flex items-center gap-3 text-slate-600">
                <span>
                  Menampilkan <b>{(safePage - 1) * pageSize + 1}</b>–<b>{Math.min(safePage * pageSize, filtered.length)}</b> dari <b>{filtered.length}</b> produk
                </span>
                <div className="w-28">
                  <AppSelect
                    value={pageSize}
                    variant="sm"
                    aria-label="Jumlah per halaman"
                    onChange={(e) => { setPageSize(Number(e.target.value)); setPage(1) }}
                    options={[
                      { value: '5', label: '5 / hal' },
                      { value: '10', label: '10 / hal' },
                      { value: '20', label: '20 / hal' },
                      { value: '50', label: '50 / hal' },
                    ]}
                  />
                </div>
              </div>
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  aria-label="Halaman sebelumnya"
                  disabled={safePage <= 1}
                  onClick={() => setPage((p) => Math.max(1, p - 1))}
                  className="cursor-pointer rounded-lg border border-slate-200 p-2 text-slate-600 hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <ChevronLeft className="size-4" />
                </button>
                {Array.from({ length: totalPages }, (_, i) => i + 1).map((n) => (
                  <button
                    key={n}
                    type="button"
                    onClick={() => setPage(n)}
                    aria-current={n === safePage ? 'page' : undefined}
                    className={`min-w-8 cursor-pointer rounded-lg px-2.5 py-1.5 text-xs font-bold transition ${
                      n === safePage ? 'bg-brand text-white shadow' : 'text-slate-600 hover:bg-slate-100'
                    }`}
                  >
                    {n}
                  </button>
                ))}
                <button
                  type="button"
                  aria-label="Halaman berikutnya"
                  disabled={safePage >= totalPages}
                  onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                  className="cursor-pointer rounded-lg border border-slate-200 p-2 text-slate-600 hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <ChevronRight className="size-4" />
                </button>
              </div>
            </div>
          )}
        </>
      )}

      <ProductFormModal isOpen={formOpen} product={editing} onSave={save} onClose={() => setFormOpen(false)} />

      <AppModal
        isOpen={!!deleting}
        onClose={() => setDeleting(null)}
        size="sm"
        title="Hapus produk?"
        footer={
          <div className="flex w-full justify-end gap-3">
            <Button variant="secondary" onPress={() => setDeleting(null)}>Batal</Button>
            <Button variant="danger" onPress={confirmDelete} isDisabled={busy}>{busy ? 'Menghapus…' : 'Hapus'}</Button>
          </div>
        }
      >
        <p className="text-sm text-slate-600">
          <b>{deleting?.name}</b> akan disembunyikan dari katalog (soft delete, data tetap tersimpan di database).
        </p>
      </AppModal>
    </div>
  )
}
