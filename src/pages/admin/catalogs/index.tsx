import { useCallback, useEffect, useState } from 'react'
import { Button } from '@heroui/react'
import { FileText, Plus, Trash2, Pencil, ExternalLink } from 'lucide-react'
import { CatalogFormModal } from '../../../components/admin/CatalogFormModal'
import { AppModal } from '../../../components/ui/AppModal'
import { Toggle } from '../../../components/ui/form'
import {
  createCatalog,
  deleteCatalog,
  fetchCatalogs,
  updateCatalog,
} from '../../../services/catalogService'
import type { CatalogInput, CatalogItem } from '../../../types/catalog'

export default function CatalogsPage() {
  const [catalogs, setCatalogs] = useState<CatalogItem[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [formOpen, setFormOpen] = useState(false)
  const [editing, setEditing] = useState<CatalogItem | null>(null)
  const [deleting, setDeleting] = useState<CatalogItem | null>(null)
  const [busy, setBusy] = useState(false)

  const load = useCallback(async () => {
    try {
      const data = await fetchCatalogs()
      setCatalogs(data)
      setError('')
    } catch {
      setError('Gagal memuat katalog PDF.')
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    let active = true
    fetchCatalogs()
      .then((data) => {
        if (!active) return
        setCatalogs(data)
        setError('')
      })
      .catch(() => {
        if (active) setError('Gagal memuat katalog PDF.')
      })
      .finally(() => {
        if (active) setLoading(false)
      })
    return () => {
      active = false
    }
  }, [])

  const handleSave = async (data: CatalogInput) => {
    if (editing) {
      await updateCatalog(editing.id, data)
    } else {
      await createCatalog(data)
    }
    await load()
  }

  const toggleActive = async (cat: CatalogItem, isActive: boolean) => {
    setCatalogs((list) => list.map((c) => (c.id === cat.id ? { ...c, isActive } : c)))
    try {
      await updateCatalog(cat.id, {
        title: cat.title,
        description: cat.description,
        fileUrl: cat.fileUrl,
        fileName: cat.fileName,
        fileSize: cat.fileSize,
        category: cat.category,
        isActive,
      })
    } catch {
      await load()
    }
  }

  const confirmDelete = async () => {
    if (!deleting) return
    setBusy(true)
    try {
      await deleteCatalog(deleting.id)
      setDeleting(null)
      await load()
    } finally {
      setBusy(false)
    }
  }

  return (
    <div className="mx-auto max-w-6xl space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-black text-slate-900">Kelola Katalog & Brosur PDF</h1>
          <p className="text-slate-500 text-sm">
            Upload dan atur berkas katalog PDF yang dapat di-download oleh pengunjung landing page.
          </p>
        </div>
        <Button
          variant="primary"
          onPress={() => {
            setEditing(null)
            setFormOpen(true)
          }}
          className="font-extrabold"
        >
          <Plus className="size-4" /> Upload Katalog Baru
        </Button>
      </div>

      {error && (
        <p role="alert" className="rounded-2xl bg-red-50 p-4 text-sm font-bold text-red-600">
          {error}
        </p>
      )}

      {loading ? (
        <div className="space-y-3">
          {Array.from({ length: 3 }).map((_, i) => (
            <div key={i} className="h-24 animate-pulse rounded-2xl bg-slate-200" />
          ))}
        </div>
      ) : catalogs.length === 0 ? (
        <div className="rounded-3xl border border-dashed border-slate-300 bg-white p-12 text-center">
          <FileText className="mx-auto size-12 text-slate-300" />
          <h3 className="mt-3 font-black text-slate-800 text-lg">Belum Ada Katalog PDF</h3>
          <p className="mt-1 text-sm text-slate-500 max-w-md mx-auto">
            Upload berkas PDF brosur, daftar harga, atau katalog spesifikasi produk agar pengunjung dapat mengunduhnya.
          </p>
          <Button
            variant="primary"
            className="mt-5 font-bold"
            onPress={() => {
              setEditing(null)
              setFormOpen(true)
            }}
          >
            <Plus className="size-4" /> Upload Katalog Pertama
          </Button>
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2">
          {catalogs.map((cat) => (
            <div
              key={cat.id}
              className={`flex flex-col justify-between rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition ${
                cat.isActive ? '' : 'opacity-60 bg-slate-50'
              }`}
            >
              <div>
                <div className="flex items-start justify-between gap-3">
                  <div className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-brand-soft text-brand shadow-inner">
                    <FileText className="size-6" />
                  </div>
                  <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-bold text-slate-600 border border-slate-200/60">
                    {cat.category || 'Umum'}
                  </span>
                </div>

                <h2 className="mt-4 text-lg font-black text-slate-900 leading-snug">{cat.title}</h2>
                {cat.description && (
                  <p className="mt-1 text-xs text-slate-500 leading-relaxed font-medium line-clamp-2">
                    {cat.description}
                  </p>
                )}

                <div className="mt-4 flex flex-wrap items-center gap-3 text-xs text-slate-400 font-bold">
                  {cat.fileSize && <span>Ukuran: {cat.fileSize}</span>}
                  {cat.fileName && <span className="truncate max-w-40">File: {cat.fileName}</span>}
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between">
                <label className="flex items-center gap-2 text-xs font-bold text-slate-600 cursor-pointer">
                  <Toggle
                    checked={cat.isActive}
                    onChange={(v) => toggleActive(cat, v)}
                    label={`Aktifkan ${cat.title}`}
                  />
                  {cat.isActive ? 'Aktif' : 'Draf'}
                </label>

                <div className="flex items-center gap-1">
                  <a
                    href={cat.fileUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    title="Buka / Download"
                    className="rounded-xl p-2 text-slate-600 hover:bg-slate-100 transition"
                  >
                    <ExternalLink className="size-4" />
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      setEditing(cat)
                      setFormOpen(true)
                    }}
                    title="Edit Catalog"
                    className="cursor-pointer rounded-xl p-2 text-slate-600 hover:bg-slate-100 transition"
                  >
                    <Pencil className="size-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setDeleting(cat)}
                    title="Hapus Catalog"
                    className="cursor-pointer rounded-xl p-2 text-red-500 hover:bg-red-50 transition"
                  >
                    <Trash2 className="size-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      <CatalogFormModal
        isOpen={formOpen}
        catalog={editing}
        onSave={handleSave}
        onClose={() => setFormOpen(false)}
      />

      <AppModal
        isOpen={!!deleting}
        onClose={() => setDeleting(null)}
        size="sm"
        title="Hapus Katalog PDF?"
        footer={
          <div className="flex w-full justify-end gap-3">
            <Button variant="secondary" onPress={() => setDeleting(null)}>
              Batal
            </Button>
            <Button variant="danger" onPress={confirmDelete} isDisabled={busy}>
              {busy ? 'Menghapus…' : 'Hapus Permanent'}
            </Button>
          </div>
        }
      >
        <p className="text-sm text-slate-600">
          Apakah Anda yakin ingin menghapus katalog <b>{deleting?.title}</b>? Berkas ini tidak akan dapat di-download lagi dari landing page.
        </p>
      </AppModal>
    </div>
  )
}
