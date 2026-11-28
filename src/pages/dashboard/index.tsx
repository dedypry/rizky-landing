import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { AlertTriangle, Boxes, EyeOff, Package, Trash2 } from 'lucide-react'
import { fetchProducts } from '../../services/productService'
import { useSettings } from '../../providers/settings'
import type { Product } from '../../types/product'

function Stat({ icon: Icon, label, value, tone }: { icon: typeof Boxes; label: string; value: number; tone: string }) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className={`flex size-11 items-center justify-center rounded-xl ${tone}`}>
        <Icon className="size-5" />
      </div>
      <p className="mt-4 text-3xl font-extrabold text-slate-900">{value}</p>
      <p className="text-sm text-slate-500">{label}</p>
    </div>
  )
}

function BarList({ title, data }: { title: string; data: [string, number][] }) {
  const max = Math.max(1, ...data.map(([, n]) => n))
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <h2 className="mb-4 font-bold text-slate-900">{title}</h2>
      {data.length === 0 ? (
        <p className="text-sm text-slate-500">Belum ada data.</p>
      ) : (
        <ul className="space-y-3">
          {data.map(([name, n]) => (
            <li key={name}>
              <div className="mb-1 flex justify-between text-sm">
                <span className="font-medium text-slate-700">{name}</span>
                <span className="font-bold text-slate-900">{n}</span>
              </div>
              <div className="h-2.5 overflow-hidden rounded-full bg-slate-100">
                <div className="h-full rounded-full bg-gradient-to-r from-brand to-gold" style={{ width: `${(n / max) * 100}%` }} />
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

const count = (items: string[]) =>
  Object.entries(items.reduce<Record<string, number>>((acc, k) => ({ ...acc, [k]: (acc[k] ?? 0) + 1 }), {})).sort((a, b) => b[1] - a[1])

export default function DashboardPage() {
  const { settings } = useSettings()
  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchProducts().then(setProducts).finally(() => setLoading(false))
  }, [])

  const stats = useMemo(() => {
    const active = products.filter((p) => p.isActive)
    return {
      total: active.length,
      tangga: active.filter((p) => p.category === 'tangga').length,
      sampah: active.filter((p) => p.category === 'tempat-sampah').length,
      hidden: products.length - active.length,
      noPrice: products.filter((p) => p.variants.every((v) => v.price <= 0)).length,
      bySub: count(products.map((p) => p.subCategory)),
      byBrand: count(products.map((p) => p.brand)),
    }
  }, [products])

  return (
    <div className="mx-auto max-w-6xl space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold text-slate-900">Dashboard</h1>
        <p className="text-slate-500">Ringkasan katalog toko Anda.</p>
      </div>

      {!settings.whatsappNumber && (
        <div className="flex items-start gap-3 rounded-2xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-800">
          <AlertTriangle className="mt-0.5 size-5 shrink-0" />
          <p>
            Nomor WhatsApp belum diatur — tombol pesan di landing page belum terhubung.{' '}
            <Link to="/admin/settings" className="font-bold underline">Atur sekarang</Link>
          </p>
        </div>
      )}

      {loading ? (
        <div className="h-40 animate-pulse rounded-2xl bg-slate-200" />
      ) : products.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center">
          <Package className="mx-auto size-12 text-slate-300" />
          <p className="mt-3 font-bold text-slate-800">Katalog masih kosong</p>
          <p className="text-sm text-slate-500">Tambah produk atau muat data contoh dari brosur.</p>
          <Link to="/admin/products" className="mt-4 inline-block rounded-xl bg-brand px-5 py-2.5 text-sm font-bold text-white">
            Kelola Katalog
          </Link>
        </div>
      ) : (
        <>
          <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
            <Stat icon={Boxes} label="Produk aktif" value={stats.total} tone="bg-brand-soft text-brand" />
            <Stat icon={Package} label="Tangga" value={stats.tangga} tone="bg-amber-100 text-amber-600" />
            <Stat icon={Trash2} label="Tempat sampah" value={stats.sampah} tone="bg-emerald-100 text-emerald-600" />
            <Stat icon={EyeOff} label="Disembunyikan" value={stats.hidden} tone="bg-slate-100 text-slate-600" />
          </div>
          {stats.noPrice > 0 && (
            <p className="rounded-xl bg-brand-soft px-4 py-3 text-sm text-slate-700">
              <b>{stats.noPrice}</b> produk belum memiliki harga — pelanggan akan melihat “Hubungi kami untuk harga”.
            </p>
          )}
          <div className="grid gap-4 lg:grid-cols-2">
            <BarList title="Produk per sub-kategori" data={stats.bySub} />
            <BarList title="Produk per merek" data={stats.byBrand} />
          </div>
        </>
      )}
    </div>
  )
}
