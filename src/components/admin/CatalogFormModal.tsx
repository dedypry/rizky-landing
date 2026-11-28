import { useState, type ChangeEvent, type FormEvent } from 'react'
import { Button } from '@heroui/react'
import { FileUp, Link2, Loader2, FileText } from 'lucide-react'
import { AppModal } from '../ui/AppModal'
import { Toggle, inputCls, labelCls, AppSelect } from '../ui/form'
import { uploadCatalogFile } from '../../services/catalogService'
import type { CatalogInput, CatalogItem } from '../../types/catalog'

interface Props {
  isOpen: boolean
  catalog: CatalogItem | null
  onSave: (data: CatalogInput) => Promise<void>
  onClose: () => void
}

const empty: CatalogInput = {
  title: '',
  description: '',
  fileUrl: '',
  fileName: '',
  fileSize: '',
  category: 'Semua Produk',
  isActive: true,
}

function FormBody({
  catalog,
  onSave,
  onClose,
}: {
  catalog: CatalogItem | null
  onSave: (data: CatalogInput) => Promise<void>
  onClose: () => void
}) {
  const [form, setForm] = useState<CatalogInput>(
    catalog
      ? {
          title: catalog.title,
          description: catalog.description,
          fileUrl: catalog.fileUrl,
          fileName: catalog.fileName,
          fileSize: catalog.fileSize,
          category: catalog.category || 'Semua Produk',
          isActive: catalog.isActive ?? true,
        }
      : empty,
  )
  const [uploading, setUploading] = useState(false)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')

  const handleFileUpload = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    setUploading(true)
    setError('')
    try {
      const res = await uploadCatalogFile(file)
      setForm((prev) => ({
        ...prev,
        fileUrl: res.url,
        fileName: res.name,
        fileSize: res.size,
        title: prev.title || file.name.replace(/\.[^/.]+$/, ''),
      }))
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err)
      setError(msg)
    } finally {
      setUploading(false)
    }
  }

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    if (!form.title.trim()) {
      setError('Judul katalog wajib diisi.')
      return
    }
    if (!form.fileUrl.trim()) {
      setError('File katalog (PDF/URL) wajib diisi.')
      return
    }
    setSaving(true)
    setError('')
    try {
      await onSave(form)
      onClose()
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err)
      setError(`Gagal menyimpan: ${msg}`)
    } finally {
      setSaving(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {error && (
        <p role="alert" className="rounded-xl bg-red-50 p-3 text-xs font-bold text-red-600">
          {error}
        </p>
      )}

      <div>
        <label className={labelCls}>
          Judul Katalog / Brosur <span className="text-red-500">*</span>
        </label>
        <input
          type="text"
          required
          value={form.title}
          onChange={(e) => setForm((f) => ({ ...f, title: e.target.value }))}
          placeholder="Contoh: Katalog Dalton Tangga 2026"
          className={inputCls}
        />
      </div>

      <div>
        <label className={labelCls}>Kategori Produk</label>
        <AppSelect
          value={form.category}
          onChange={(e) => setForm((f) => ({ ...f, category: e.target.value }))}
          options={[
            { value: 'Semua Produk', label: 'Semua Produk' },
            { value: 'Tangga', label: 'Tangga (Aluminium & Fibreglass)' },
            { value: 'Tempat Sampah', label: 'Tempat Sampah (HDPE)' },
            { value: 'Pricelist', label: 'Pricelist / Daftar Harga Grosir' },
          ]}
        />
      </div>

      <div>
        <label className={labelCls}>Deskripsi Singkat</label>
        <textarea
          rows={2}
          value={form.description}
          onChange={(e) => setForm((f) => ({ ...f, description: e.target.value }))}
          placeholder="Ringkasan isi katalog PDF (spesifikasi, dimensi, tipe varian)..."
          className={inputCls}
        />
      </div>

      {/* File Upload / URL section */}
      <div className="rounded-2xl border border-dashed border-slate-300 bg-slate-50/80 p-4 space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-xs font-bold text-slate-700 flex items-center gap-1.5">
            <FileUp className="size-4 text-brand" /> Upload File PDF / Dokumen
          </span>
          {uploading && (
            <span className="text-xs font-bold text-brand flex items-center gap-1">
              <Loader2 className="size-3.5 animate-spin" /> Mengunggah...
            </span>
          )}
        </div>

        <label className="flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white p-3 text-xs font-bold text-slate-700 hover:bg-slate-100 transition">
          <FileText className="size-4 text-brand" />
          <span>{uploading ? 'Mengunggah file...' : 'Pilih File PDF dari Komputer'}</span>
          <input
            type="file"
            accept=".pdf,.doc,.docx,.zip,.rar"
            onChange={handleFileUpload}
            disabled={uploading}
            className="hidden"
          />
        </label>

        <div className="relative flex items-center gap-2 text-xs text-slate-400 font-bold justify-center">
          <span className="h-px bg-slate-200 flex-1" /> ATAU ISI LINK MANUAL <span className="h-px bg-slate-200 flex-1" />
        </div>

        <div className="relative">
          <Link2 className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-slate-400" />
          <input
            type="url"
            value={form.fileUrl}
            onChange={(e) => setForm((f) => ({ ...f, fileUrl: e.target.value }))}
            placeholder="https://... (URL PDF Cloudinary/Drive)"
            className={`${inputCls} pl-9 text-xs`}
          />
        </div>

        <div className="grid grid-cols-2 gap-2 text-xs">
          <div>
            <label className="text-[11px] font-bold text-slate-500">Nama File</label>
            <input
              type="text"
              value={form.fileName}
              onChange={(e) => setForm((f) => ({ ...f, fileName: e.target.value }))}
              placeholder="katalog-dalton.pdf"
              className={`${inputCls} py-1.5 text-xs`}
            />
          </div>
          <div>
            <label className="text-[11px] font-bold text-slate-500">Ukuran File</label>
            <input
              type="text"
              value={form.fileSize}
              onChange={(e) => setForm((f) => ({ ...f, fileSize: e.target.value }))}
              placeholder="4.5 MB"
              className={`${inputCls} py-1.5 text-xs`}
            />
          </div>
        </div>
      </div>

      <div>
        <label className={labelCls}>Status Publikasi</label>
        <label className="flex items-center gap-2 text-xs font-bold text-slate-700 cursor-pointer">
          <Toggle
            checked={form.isActive}
            onChange={(v) => setForm((f) => ({ ...f, isActive: v }))}
            label="Status Aktif Katalog"
          />
          {form.isActive ? 'Aktif (Dapat di-download pelanggan)' : 'Draf (Disembunyikan dari pengunjung)'}
        </label>
      </div>

      <div className="flex w-full justify-end gap-3 pt-4 border-t border-slate-100">
        <Button variant="secondary" onPress={onClose} isDisabled={saving || uploading}>
          Batal
        </Button>
        <Button variant="primary" type="submit" isDisabled={saving || uploading}>
          {saving ? 'Menyimpan…' : catalog ? 'Simpan Perubahan' : 'Upload Katalog'}
        </Button>
      </div>
    </form>
  )
}

export function CatalogFormModal({ isOpen, catalog, onSave, onClose }: Props) {
  return (
    <AppModal
      isOpen={isOpen}
      onClose={onClose}
      size="md"
      title={catalog ? 'Edit Katalog PDF' : 'Upload Katalog PDF Baru'}
    >
      {isOpen && <FormBody key={catalog?.id || 'new'} catalog={catalog} onSave={onSave} onClose={onClose} />}
    </AppModal>
  )
}
