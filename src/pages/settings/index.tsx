import { useState, type FormEvent } from 'react'
import { Button } from '@heroui/react'
import { Check, MessageCircle } from 'lucide-react'
import { inputCls, labelCls } from '../../components/ui/form'
import { useSettings } from '../../providers/settings'
import { saveSettings } from '../../services/settingsService'
import { THEME_PRESETS, type StoreSettings } from '../../types/settings'
import { buildWhatsappUrl, normalizeWhatsapp } from '../../utils/format'

export default function SettingsPage() {
  const { settings, apply } = useSettings()
  const [form, setForm] = useState<StoreSettings>(settings)
  const [saving, setSaving] = useState(false)
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null)

  // Pratinjau warna langsung saat memilih
  const setColor = (hex: string) => {
    setForm((f) => ({ ...f, themeColor: hex }))
    apply({ ...form, themeColor: hex })
  }

  const submit = async (e: FormEvent) => {
    e.preventDefault()
    setSaving(true)
    setMsg(null)
    try {
      const clean = {
        ...form,
        whatsappNumber: normalizeWhatsapp(form.whatsappNumber),
        heroBanners: settings.heroBanners ?? [],
      }
      await saveSettings(clean)
      apply(clean)
      setForm(clean)
      setMsg({ ok: true, text: 'Pengaturan tersimpan.' })
    } catch {
      setMsg({ ok: false, text: 'Gagal menyimpan. Periksa aturan Firestore & login Anda.' })
    } finally {
      setSaving(false)
    }
  }

  return (
    <form onSubmit={submit} className="mx-auto max-w-3xl space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold text-slate-900">Pengaturan Toko</h1>
        <p className="text-slate-500">Nomor WhatsApp pemesanan dan warna tema landing page.</p>
      </div>

      <section className="space-y-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <h2 className="font-bold text-slate-900">Informasi toko</h2>
        <div>
          <label htmlFor="storeName" className={labelCls}>Nama toko</label>
          <input id="storeName" required value={form.storeName} onChange={(e) => setForm({ ...form, storeName: e.target.value })} className={inputCls} />
        </div>
        <div>
          <label htmlFor="wa" className={labelCls}>Nomor WhatsApp pemesanan</label>
          <input id="wa" inputMode="tel" value={form.whatsappNumber} onChange={(e) => setForm({ ...form, whatsappNumber: e.target.value })} className={inputCls} placeholder="08123456789 atau 628123456789" />
          <p className="mt-1.5 text-xs text-slate-500">Otomatis diubah ke format 62… saat disimpan.</p>
          <a href={buildWhatsappUrl(form.whatsappNumber, 'Tes pesan dari admin')} target="_blank" rel="noopener noreferrer" className="mt-2 inline-flex items-center gap-1.5 text-sm font-bold text-wa-hover hover:underline">
            <MessageCircle className="size-4" /> Tes nomor
          </a>
        </div>
      </section>

      <section className="space-y-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <h2 className="font-bold text-slate-900">Warna tema</h2>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
          {THEME_PRESETS.map((t) => {
            const active = form.themeColor.toLowerCase() === t.color.toLowerCase()
            return (
              <button
                key={t.color}
                type="button"
                onClick={() => setColor(t.color)}
                aria-pressed={active}
                className={`flex cursor-pointer items-center gap-3 rounded-xl border p-3 text-left transition ${active ? 'border-brand ring-4 ring-brand-soft' : 'border-slate-200 hover:border-slate-300'}`}
              >
                <span className="flex size-9 shrink-0 items-center justify-center rounded-lg text-white" style={{ background: t.color }}>
                  {active && <Check className="size-5" />}
                </span>
                <span className="text-sm font-semibold text-slate-700">{t.name}</span>
              </button>
            )
          })}
        </div>
        <div className="flex items-center gap-3">
          <label htmlFor="custom" className="text-sm font-semibold text-slate-700">Warna kustom</label>
          <input id="custom" type="color" value={form.themeColor} onChange={(e) => setColor(e.target.value)} className="h-10 w-14 cursor-pointer rounded-lg border border-slate-300 bg-white p-1" />
          <code className="text-sm text-slate-500">{form.themeColor}</code>
        </div>
        <div className="flex flex-wrap items-center gap-3 rounded-xl bg-slate-50 p-4">
          <span className="text-sm text-slate-500">Pratinjau:</span>
          <Button variant="primary" size="sm" type="button">Tombol utama</Button>
          <span className="rounded-full bg-brand-soft px-3 py-1 text-xs font-bold text-brand-fg">Label</span>
          <span className="text-sm font-bold text-brand">Teks aksen</span>
        </div>
      </section>

      {msg && (
        <p role="status" className={`rounded-xl px-4 py-3 text-sm ${msg.ok ? 'bg-emerald-50 text-emerald-700' : 'bg-red-50 text-red-700'}`}>{msg.text}</p>
      )}
      <Button type="submit" variant="primary" size="lg" isDisabled={saving}>{saving ? 'Menyimpan…' : 'Simpan pengaturan'}</Button>
    </form>
  )
}
