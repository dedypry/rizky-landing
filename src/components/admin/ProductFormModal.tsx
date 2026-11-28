import { useRef, useState, type FormEvent } from 'react'
import { Button } from '@heroui/react'
import { ImagePlus, Plus, Trash2 } from 'lucide-react'
import { AppModal } from '../ui/AppModal'
import { Toggle, inputCls, labelCls, AppSelect } from '../ui/form'
import { uploadProductImage } from '../../services/cloudinaryService'
import { SUB_CATEGORIES, type Category, type Product, type ProductInput, type ProductVariant } from '../../types/product'

const newVariant = (): ProductVariant => ({
  id: crypto.randomUUID(),
  sku: '',
  label: '',
  dimensions: '',
  weight: '',
  stock: 0,
  price: 0,
  priceTiers: [],
})

const emptyForm = (): ProductInput => ({
  name: '',
  brand: 'Dalton',
  category: 'tangga',
  subCategory: '',
  material: '',
  certification: '',
  description: '',
  imageUrl: '',
  variants: [newVariant()],
  isFeatured: false,
  isActive: true,
})

function toInput(p: Product): ProductInput {
  return {
    name: p.name,
    brand: p.brand,
    category: p.category,
    subCategory: p.subCategory,
    material: p.material,
    certification: p.certification,
    description: p.description,
    imageUrl: p.imageUrl,
    variants: p.variants.map((v) => ({ ...v, priceTiers: v.priceTiers.map((t) => ({ ...t })) })),
    isFeatured: p.isFeatured,
    isActive: p.isActive,
  }
}

const num = (v: string) => Math.max(0, Number(v) || 0)

function FormBody({
  product,
  onSave,
  onClose,
}: {
  product: Product | null
  onSave: (data: ProductInput) => Promise<void>
  onClose: () => void
}) {
  const [form, setForm] = useState<ProductInput>(() => (product ? toInput(product) : emptyForm()))
  const [saving, setSaving] = useState(false)
  const [uploading, setUploading] = useState(false)
  const [error, setError] = useState('')
  const fileRef = useRef<HTMLInputElement>(null)

  const set = <K extends keyof ProductInput>(k: K, v: ProductInput[K]) => setForm((f) => ({ ...f, [k]: v }))
  const setVariant = (id: string, patch: Partial<ProductVariant>) =>
    set('variants', form.variants.map((v) => (v.id === id ? { ...v, ...patch } : v)))

  const pickImage = async (file?: File) => {
    if (!file) return
    setError('')
    setUploading(true)
    try {
      set('imageUrl', await uploadProductImage(file))
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Upload gagal')
    } finally {
      setUploading(false)
      if (fileRef.current) fileRef.current.value = ''
    }
  }

  const submit = async (e: FormEvent) => {
    e.preventDefault()
    if (form.variants.length === 0) return setError('Minimal harus ada 1 varian.')
    setError('')
    setSaving(true)
    try {
      await onSave({
        ...form,
        variants: form.variants.map((v) => ({
          ...v,
          priceTiers: [...v.priceTiers].filter((t) => t.minQty > 1).sort((a, b) => a.minQty - b.minQty),
        })),
      })
      onClose()
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Gagal menyimpan')
    } finally {
      setSaving(false)
    }
  }

  return (
    <form onSubmit={submit} className="space-y-6 pb-2">
      <section className="grid gap-4 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <label className={labelCls}>Nama produk</label>
          <input required value={form.name} onChange={(e) => set('name', e.target.value)} className={inputCls} placeholder="mis. Dalton Step Ladder" />
        </div>
        <div>
          <label className={labelCls}>Merek</label>
          <input required list="brands" value={form.brand} onChange={(e) => set('brand', e.target.value)} className={inputCls} />
          <datalist id="brands"><option value="Dalton" /><option value="Denko" /></datalist>
        </div>
        <div>
          <label className={labelCls}>Kategori</label>
          <AppSelect
            value={form.category}
            onChange={(e) => set('category', e.target.value as Category)}
            options={[
              { value: 'tangga', label: 'Tangga' },
              { value: 'tempat-sampah', label: 'Tempat Sampah' },
            ]}
          />
        </div>
        <div>
          <label className={labelCls}>Tipe / sub-kategori</label>
          <input
            required
            list="sub-categories"
            value={form.subCategory}
            onChange={(e) => set('subCategory', e.target.value)}
            className={inputCls}
            placeholder={form.category === 'tangga' ? 'mis. Single Telescopic' : 'mis. Pedal Series'}
          />
          <datalist id="sub-categories">
            {SUB_CATEGORIES[form.category].map((s) => (
              <option key={s} value={s} />
            ))}
          </datalist>
        </div>
        <div>
          <label className={labelCls}>Material</label>
          <input required value={form.material} onChange={(e) => set('material', e.target.value)} className={inputCls} placeholder="mis. Aluminium, HDPE" />
        </div>
        <div className="sm:col-span-2">
          <label className={labelCls}>Sertifikasi</label>
          <input value={form.certification} onChange={(e) => set('certification', e.target.value)} className={inputCls} placeholder="mis. EN 131 • TÜV GS • 150 kg" />
        </div>
        <div className="sm:col-span-2">
          <label className={labelCls}>Deskripsi</label>
          <textarea rows={3} value={form.description} onChange={(e) => set('description', e.target.value)} className={inputCls} />
        </div>
      </section>

      <section>
        <label className={labelCls}>Gambar produk (otomatis dikompres ke WebP)</label>
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
          <div className="flex size-28 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-dashed border-slate-300 bg-slate-50">
            {form.imageUrl ? <img src={form.imageUrl} alt="Pratinjau" className="h-full w-full object-cover" /> : <ImagePlus className="size-8 text-slate-300" />}
          </div>
          <div className="flex-1 space-y-2">
            <input ref={fileRef} type="file" accept="image/*" hidden onChange={(e) => pickImage(e.target.files?.[0])} />
            <Button type="button" variant="secondary" onPress={() => fileRef.current?.click()} isDisabled={uploading}>
              <ImagePlus className="size-4" /> {uploading ? 'Mengunggah…' : 'Upload gambar'}
            </Button>
            <input value={form.imageUrl} onChange={(e) => set('imageUrl', e.target.value)} className={inputCls} placeholder="atau tempel URL gambar" />
          </div>
        </div>
      </section>

      <section>
        <div className="mb-3 flex items-center justify-between">
          <h3 className="text-base font-bold text-slate-900">Varian & harga</h3>
          <Button type="button" size="sm" variant="secondary" onPress={() => set('variants', [...form.variants, newVariant()])}>
            <Plus className="size-4" /> Tambah varian
          </Button>
        </div>
        <div className="space-y-4">
          {form.variants.map((v, idx) => (
            <div key={v.id} className="rounded-2xl border border-slate-200 bg-slate-50/60 p-4">
              <div className="mb-3 flex items-center justify-between">
                <span className="text-sm font-bold text-brand">Varian {idx + 1}</span>
                {form.variants.length > 1 && (
                  <button type="button" aria-label="Hapus varian" onClick={() => set('variants', form.variants.filter((x) => x.id !== v.id))} className="cursor-pointer rounded-lg p-1.5 text-red-500 hover:bg-red-50">
                    <Trash2 className="size-4" />
                  </button>
                )}
              </div>
              <div className="grid gap-3 sm:grid-cols-3">
                <input required value={v.sku} onChange={(e) => setVariant(v.id, { sku: e.target.value })} className={inputCls} placeholder="Kode model (SKU)" aria-label="SKU" />
                <input required value={v.label} onChange={(e) => setVariant(v.id, { label: e.target.value })} className={inputCls} placeholder="Label (mis. 50 Liter)" aria-label="Label" />
                <input value={v.dimensions} onChange={(e) => setVariant(v.id, { dimensions: e.target.value })} className={inputCls} placeholder="Dimensi" aria-label="Dimensi" />
                <input value={v.weight} onChange={(e) => setVariant(v.id, { weight: e.target.value })} className={inputCls} placeholder="Berat" aria-label="Berat" />
                <div>
                  <input type="number" min={0} value={v.stock} onChange={(e) => setVariant(v.id, { stock: num(e.target.value) })} className={inputCls} aria-label="Stok" />
                  <span className="text-xs text-slate-500">Stok</span>
                </div>
                <div>
                  <input type="number" min={0} value={v.price} onChange={(e) => setVariant(v.id, { price: num(e.target.value) })} className={inputCls} aria-label="Harga satuan" />
                  <span className="text-xs text-slate-500">Harga satuan (Rp) — 0 = hubungi</span>
                </div>
              </div>

              <div className="mt-4 rounded-xl bg-white p-3">
                <div className="mb-2 flex items-center justify-between">
                  <span className="text-sm font-semibold text-slate-700">Harga pengambilan (grosir)</span>
                  <button
                    type="button"
                    onClick={() => setVariant(v.id, { priceTiers: [...v.priceTiers, { minQty: 10, price: v.price }] })}
                    className="cursor-pointer text-sm font-bold text-brand hover:underline"
                  >
                    + Tambah tier
                  </button>
                </div>
                {v.priceTiers.length === 0 && <p className="text-xs text-slate-500">Belum ada. Contoh: ≥ 10 pcs harga X, ≥ 50 pcs harga Y.</p>}
                {v.priceTiers.map((t, ti) => (
                  <div key={ti} className="mb-2 flex items-center gap-2">
                    <span className="text-sm text-slate-500">≥</span>
                    <input type="number" min={2} value={t.minQty} aria-label="Minimal qty" onChange={(e) => setVariant(v.id, { priceTiers: v.priceTiers.map((x, i) => (i === ti ? { ...x, minQty: num(e.target.value) } : x)) })} className={`${inputCls} w-24`} />
                    <span className="text-sm text-slate-500">pcs →</span>
                    <input type="number" min={0} value={t.price} aria-label="Harga tier" onChange={(e) => setVariant(v.id, { priceTiers: v.priceTiers.map((x, i) => (i === ti ? { ...x, price: num(e.target.value) } : x)) })} className={`${inputCls} flex-1`} />
                    <button type="button" aria-label="Hapus tier" onClick={() => setVariant(v.id, { priceTiers: v.priceTiers.filter((_, i) => i !== ti) })} className="cursor-pointer rounded-lg p-1.5 text-red-500 hover:bg-red-50">
                      <Trash2 className="size-4" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="flex flex-wrap gap-6">
        <label className="flex items-center gap-3 text-sm font-semibold text-slate-700">
          <Toggle checked={form.isActive} onChange={(v) => set('isActive', v)} label="Aktif" /> Tampilkan di landing page
        </label>
        <label className="flex items-center gap-3 text-sm font-semibold text-slate-700">
          <Toggle checked={form.isFeatured} onChange={(v) => set('isFeatured', v)} label="Unggulan" /> Produk unggulan
        </label>
      </section>

      {error && <p role="alert" className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">{error}</p>}

      <div className="flex justify-end gap-3 border-t border-slate-200 pt-4">
        <Button type="button" variant="secondary" onPress={onClose}>Batal</Button>
        <Button type="submit" variant="primary" isDisabled={saving || uploading}>{saving ? 'Menyimpan…' : 'Simpan produk'}</Button>
      </div>
    </form>
  )
}

export function ProductFormModal({
  isOpen,
  product,
  onSave,
  onClose,
}: {
  isOpen: boolean
  product: Product | null
  onSave: (data: ProductInput) => Promise<void>
  onClose: () => void
}) {
  return (
    <AppModal isOpen={isOpen} onClose={onClose} size="lg" wide title={product ? 'Edit produk' : 'Tambah produk'}>
      {isOpen && <FormBody key={product?.id ?? 'new'} product={product} onSave={onSave} onClose={onClose} />}
    </AppModal>
  )
}
