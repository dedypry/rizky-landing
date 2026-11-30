import { useMemo, useState, type FormEvent } from 'react'
import { Button } from '@heroui/react'
import { ArrowDown, ArrowUp, ImagePlus, Loader2, Plus, Save, Trash2, Upload } from 'lucide-react'
import { inputCls, labelCls, Toggle } from '../../../components/ui/form'
import { AppModal } from '../../../components/ui/AppModal'
import { useSettings } from '../../../providers/settings'
import { saveSettings } from '../../../services/settingsService'
import { uploadProductImage } from '../../../services/cloudinaryService'
import { compressToWebp } from '../../../utils/imageCompression'
import {
  bannersSignature,
  newBannerId,
  normalizeHeroBanners,
  type HeroBanner,
} from '../../../types/banner'
import type { StoreSettings } from '../../../types/settings'

const POSITION_OPTS = [
  { value: 'center', label: 'Tengah' },
  { value: 'center top', label: 'Atas' },
  { value: 'center bottom', label: 'Bawah' },
  { value: 'center 35%', label: 'Sedikit atas' },
  { value: 'left center', label: 'Kiri' },
  { value: 'right center', label: 'Kanan' },
]

const MAX_BANNERS = 10

function sortBanners(list: HeroBanner[]) {
  return normalizeHeroBanners(list)
}

export default function BannersPage() {
  const { settings, loaded, apply } = useSettings()
  const [draftBanners, setDraftBanners] = useState<HeroBanner[] | null>(null)
  const [saving, setSaving] = useState(false)
  const [uploadingId, setUploadingId] = useState<string | null>(null)
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null)
  const [deleting, setDeleting] = useState<HeroBanner | null>(null)

  const banners = useMemo(
    () => draftBanners ?? sortBanners(settings.heroBanners),
    [draftBanners, settings.heroBanners],
  )

  const setBanners = (updater: HeroBanner[] | ((prev: HeroBanner[]) => HeroBanner[])) => {
    setDraftBanners((prev) => {
      const current = prev ?? sortBanners(settings.heroBanners)
      return typeof updater === 'function' ? updater(current) : updater
    })
  }

  const dirty = useMemo(() => {
    return bannersSignature(banners) !== bannersSignature(settings.heroBanners ?? [])
  }, [banners, settings.heroBanners])

  const updateBanner = (id: string, partial: Partial<HeroBanner>) => {
    setBanners((list) => list.map((b) => (b.id === id ? { ...b, ...partial } : b)))
  }

  const addBanner = () => {
    if (banners.length >= MAX_BANNERS) return
    const sortOrder = banners.length ? Math.max(...banners.map((b) => b.sortOrder)) + 1 : 0
    setBanners((list) =>
      sortBanners([
        ...list,
        {
          id: newBannerId(),
          imageUrl: '',
          alt: 'Banner promosi toko',
          caption: 'Tangga & Tempat Sampah Berkualitas',
          objectPosition: 'center',
          isActive: true,
          sortOrder,
        },
      ]),
    )
  }

  const move = (id: string, dir: -1 | 1) => {
    const ordered = sortBanners(banners)
    const idx = ordered.findIndex((b) => b.id === id)
    const swap = idx + dir
    if (idx < 0 || swap < 0 || swap >= ordered.length) return
    const next = [...ordered]
    const a = next[idx]
    const b = next[swap]
    next[idx] = { ...b, sortOrder: a.sortOrder }
    next[swap] = { ...a, sortOrder: b.sortOrder }
    setBanners(sortBanners(next))
  }

  const onUpload = async (id: string, file: File) => {
    setUploadingId(id)
    setMsg(null)
    try {
      const prepared = file.type.startsWith('image/') ? await compressToWebp(file, 1600, 0.85) : file
      const url = await uploadProductImage(prepared)
      updateBanner(id, { imageUrl: url })
    } catch {
      setMsg({ ok: false, text: 'Upload gambar gagal. Coba lagi atau periksa koneksi.' })
    } finally {
      setUploadingId(null)
    }
  }

  const remove = (id: string) => {
    setBanners((list) => {
      const filtered = list.filter((b) => b.id !== id)
      return sortBanners(filtered.map((b, i) => ({ ...b, sortOrder: i })))
    })
    setDeleting(null)
  }

  const submit = async (e: FormEvent) => {
    e.preventDefault()
    const invalid = banners.filter((b) => b.isActive && !b.imageUrl.trim())
    if (invalid.length > 0) {
      setMsg({ ok: false, text: 'Setiap banner aktif wajib punya gambar.' })
      return
    }
    setSaving(true)
    setMsg(null)
    try {
      const heroBanners = sortBanners(banners)
      const payload: StoreSettings = { ...settings, heroBanners }
      await saveSettings(payload)
      apply(payload)
      setMsg({ ok: true, text: 'Banner beranda tersimpan. Refresh landing untuk melihat hasil.' })
    } catch {
      setMsg({ ok: false, text: 'Gagal menyimpan. Periksa login admin & aturan Firestore (deploy rules terbaru).' })
    } finally {
      setSaving(false)
    }
  }

  if (!loaded) {
    return (
      <div className="flex min-h-[40vh] flex-col items-center justify-center gap-3 text-slate-500">
        <Loader2 className="size-8 animate-spin text-brand" />
        <p className="text-sm font-medium">Memuat pengaturan banner…</p>
      </div>
    )
  }

  const ordered = sortBanners(banners)

  return (
    <>
      <form onSubmit={submit} className="mx-auto max-w-5xl space-y-6">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <h1 className="text-2xl font-extrabold text-slate-900">Banner Beranda</h1>
            <p className="text-sm text-slate-500">
              Atur gambar slider di halaman utama (maks. {MAX_BANNERS} slide). Nonaktifkan slide tanpa menghapus.
            </p>
          </div>
          <Button type="button" variant="secondary" size="sm" isDisabled={banners.length >= MAX_BANNERS} onPress={addBanner}>
            <Plus className="size-4" /> Tambah slide
          </Button>
        </div>

        {ordered.length === 0 ? (
          <EmptyState onAdd={addBanner} />
        ) : (
          <ul className="space-y-4">
            {ordered.map((b, i) => (
              <li key={b.id} className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-6">
                <div className="flex flex-col gap-6 lg:flex-row">
                  <BannerPreview banner={b} />
                  <div className="min-w-0 flex-1 space-y-4">
                    <p className="text-xs font-bold uppercase tracking-wider text-slate-400">Slide {i + 1}</p>
                    <div>
                      <label className={labelCls} htmlFor={`cap-${b.id}`}>
                        Teks overlay (caption)
                      </label>
                      <input
                        id={`cap-${b.id}`}
                        value={b.caption}
                        onChange={(e) => updateBanner(b.id, { caption: e.target.value })}
                        className={inputCls}
                        placeholder="Judul singkat di atas gambar"
                      />
                    </div>
                    <div>
                      <label className={labelCls} htmlFor={`alt-${b.id}`}>
                        Teks alternatif (SEO)
                      </label>
                      <input
                        id={`alt-${b.id}`}
                        value={b.alt}
                        onChange={(e) => updateBanner(b.id, { alt: e.target.value })}
                        className={inputCls}
                      />
                    </div>
                    <div>
                      <label className={labelCls} htmlFor={`pos-${b.id}`}>
                        Posisi crop gambar
                      </label>
                      <select
                        id={`pos-${b.id}`}
                        value={b.objectPosition}
                        onChange={(e) => updateBanner(b.id, { objectPosition: e.target.value })}
                        className={inputCls}
                      >
                        {POSITION_OPTS.map((o) => (
                          <option key={o.value} value={o.value}>
                            {o.label}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div className="flex items-center gap-3">
                      <Toggle
                        label="Tampilkan di beranda"
                        checked={b.isActive}
                        onChange={(v) => updateBanner(b.id, { isActive: v })}
                      />
                      <span className="text-sm font-medium text-slate-700">Tampilkan di beranda</span>
                    </div>
                    <label className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-100">
                      <Upload className="size-4" />
                      {uploadingId === b.id ? 'Mengunggah…' : 'Ganti / upload gambar'}
                      <input
                        type="file"
                        accept="image/*"
                        className="sr-only"
                        disabled={uploadingId === b.id}
                        onChange={(e) => {
                          const f = e.target.files?.[0]
                          if (f) void onUpload(b.id, f)
                          e.target.value = ''
                        }}
                      />
                    </label>
                    <BannerToolbar
                      onUp={() => move(b.id, -1)}
                      onDown={() => move(b.id, 1)}
                      disableUp={i === 0}
                      disableDown={i === ordered.length - 1}
                      onDelete={() => setDeleting(b)}
                    />
                  </div>
                </div>
              </li>
            ))}
          </ul>
        )}

        {msg && (
          <p
            role="status"
            className={`rounded-xl px-4 py-3 text-sm ${msg.ok ? 'bg-emerald-50 text-emerald-700' : 'bg-red-50 text-red-700'}`}
          >
            {msg.text}
          </p>
        )}

        <div className="flex flex-wrap items-center gap-3">
          <Button type="submit" variant="primary" size="lg" isDisabled={saving || (!dirty && ordered.length > 0)}>
            <Save className="size-4" />
            {saving ? 'Menyimpan…' : 'Simpan banner'}
          </Button>
          {dirty && <span className="text-xs font-medium text-amber-600">Ada perubahan belum disimpan</span>}
        </div>
      </form>

      <AppModal
        isOpen={!!deleting}
        onClose={() => setDeleting(null)}
        title="Hapus slide?"
        size="sm"
        footer={
          <>
            <Button type="button" variant="secondary" onPress={() => setDeleting(null)}>
              Batal
            </Button>
            <Button type="button" variant="danger" onPress={() => deleting && remove(deleting.id)}>
              Hapus
            </Button>
          </>
        }
      >
        <p className="text-sm text-slate-600">
          Slide dihapus dari daftar. Jangan lupa klik <strong>Simpan banner</strong> agar perubahan tampil di beranda.
        </p>
      </AppModal>
    </>
  )
}

function BannerPreview({ banner }: { banner: HeroBanner }) {
  return (
    <div className="w-full shrink-0 overflow-hidden rounded-xl border border-slate-200 bg-slate-100 lg:w-72">
      {banner.imageUrl ? (
        <img
          src={banner.imageUrl}
          alt={banner.alt}
          className="aspect-[16/9] w-full object-cover"
          style={{ objectPosition: banner.objectPosition }}
        />
      ) : (
        <div className="flex aspect-[16/9] flex-col items-center justify-center gap-2 text-slate-400">
          <ImagePlus className="size-10 opacity-50" />
          <span className="text-xs font-medium">Belum ada gambar</span>
        </div>
      )}
      {banner.caption && (
        <p className="line-clamp-2 border-t border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-600">
          {banner.caption}
        </p>
      )}
    </div>
  )
}

function EmptyState({ onAdd }: { onAdd: () => void }) {
  return (
    <div className="rounded-2xl border border-dashed border-slate-300 bg-slate-50 px-6 py-14 text-center">
      <ImagePlus className="mx-auto size-12 text-slate-300" />
      <p className="mt-3 font-semibold text-slate-700">Belum ada banner kustom</p>
      <p className="mt-1 text-sm text-slate-500">Landing memakai gambar default sampai Anda menambah slide di sini.</p>
      <Button type="button" className="mt-4" variant="primary" size="sm" onPress={onAdd}>
        <Plus className="size-4" /> Tambah slide pertama
      </Button>
    </div>
  )
}

function BannerToolbar({
  onUp,
  onDown,
  disableUp,
  disableDown,
  onDelete,
}: {
  onUp: () => void
  onDown: () => void
  disableUp: boolean
  disableDown: boolean
  onDelete: () => void
}) {
  return (
    <div className="flex flex-wrap gap-2 border-t border-slate-100 pt-4">
      <Button type="button" variant="secondary" size="sm" isDisabled={disableUp} onPress={onUp}>
        <ArrowUp className="size-4" /> Naik
      </Button>
      <Button type="button" variant="secondary" size="sm" isDisabled={disableDown} onPress={onDown}>
        <ArrowDown className="size-4" /> Turun
      </Button>
      <Button type="button" variant="danger" size="sm" onPress={onDelete}>
        <Trash2 className="size-4" /> Hapus
      </Button>
    </div>
  )
}