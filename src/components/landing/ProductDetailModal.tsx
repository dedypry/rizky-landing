import { useState } from 'react'
import { Button } from '@heroui/react'
import { Minus, Plus, MessageCircle, ShieldCheck } from 'lucide-react'
import { AppModal } from '../ui/AppModal'
import { ProductImage } from './ProductCard'
import { CATEGORY_LABEL, type Product } from '../../types/product'
import { buildOrderMessage, buildWhatsappUrl, rupiah, unitPriceFor } from '../../utils/format'
import { useSettings } from '../../providers/settings'

function Content({ product, onClose }: { product: Product; onClose: () => void }) {
  const { settings } = useSettings()
  const [variantId, setVariantId] = useState(product.variants[0]?.id)
  const [qty, setQty] = useState(1)

  const variant = product.variants.find((v) => v.id === variantId) ?? product.variants[0]
  if (!variant) return <p className="p-4 text-slate-500">Produk ini belum memiliki varian.</p>

  const unit = unitPriceFor(variant, qty)
  const tiers = [...variant.priceTiers].sort((a, b) => a.minQty - b.minQty)
  const activeTierMin = [...tiers].reverse().find((t) => qty >= t.minQty)?.minQty ?? 1

  const order = () => {
    const url = buildWhatsappUrl(settings.whatsappNumber, buildOrderMessage(product, variant, qty))
    window.open(url, '_blank', 'noopener,noreferrer')
    onClose()
  }

  return (
    <div className="grid gap-6 md:grid-cols-2">
      <div>
        <div className="aspect-[4/3] overflow-hidden rounded-2xl">
          <ProductImage product={product} />
        </div>
        <div className="mt-4 flex items-start gap-3 rounded-xl bg-brand-soft p-4 text-sm text-slate-700">
          <ShieldCheck className="mt-0.5 size-5 shrink-0 text-brand" />
          <span>{product.certification}</span>
        </div>
      </div>

      <div className="min-w-0">
        <p className="text-xs font-bold tracking-wider text-brand uppercase">
          {product.brand} • {CATEGORY_LABEL[product.category]} • {product.subCategory}
        </p>
        <h2 className="mt-1 text-2xl font-extrabold text-slate-900">{product.name}</h2>
        <p className="mt-2 text-sm leading-relaxed text-slate-600">{product.description}</p>

        <h3 className="mt-5 mb-2 text-sm font-bold text-slate-800">Pilih varian</h3>
        <div className="flex flex-wrap gap-2">
          {product.variants.map((v) => (
            <button
              key={v.id}
              type="button"
              onClick={() => setVariantId(v.id)}
              className={`cursor-pointer rounded-xl border px-3 py-2 text-left text-sm transition ${
                v.id === variant.id
                  ? 'border-brand bg-brand text-white shadow-md'
                  : 'border-slate-300 bg-white text-slate-700 hover:border-brand'
              }`}
            >
              <span className="block font-bold">{v.sku}</span>
              <span className="block text-xs opacity-80">{v.label}</span>
            </button>
          ))}
        </div>

        <dl className="mt-4 grid grid-cols-2 gap-3 rounded-xl border border-slate-200 p-4 text-sm">
          <div>
            <dt className="text-slate-500">Dimensi</dt>
            <dd className="font-semibold text-slate-800">{variant.dimensions || '-'}</dd>
          </div>
          <div>
            <dt className="text-slate-500">Berat</dt>
            <dd className="font-semibold text-slate-800">{variant.weight || '-'}</dd>
          </div>
          <div>
            <dt className="text-slate-500">Material</dt>
            <dd className="font-semibold text-slate-800">{product.material}</dd>
          </div>
          <div>
            <dt className="text-slate-500">Stok</dt>
            <dd className={`font-semibold ${variant.stock > 0 ? 'text-emerald-600' : 'text-slate-500'}`}>
              {variant.stock > 0 ? `${variant.stock} tersedia` : 'Tanya ketersediaan'}
            </dd>
          </div>
        </dl>

        {tiers.length > 0 && (
          <div className="mt-4">
            <h3 className="mb-2 text-sm font-bold text-slate-800">Harga grosir</h3>
            <div className="overflow-hidden rounded-xl border border-slate-200 text-sm">
              <div
                className={`flex justify-between px-4 py-2 ${
                  activeTierMin === 1 ? 'bg-brand-soft font-bold text-brand-fg' : ''
                }`}
              >
                <span>1 – {tiers[0].minQty - 1} pcs</span>
                <span>{variant.price > 0 ? rupiah(variant.price) : '-'}</span>
              </div>
              {tiers.map((t, i) => (
                <div
                  key={t.minQty}
                  className={`flex justify-between border-t border-slate-200 px-4 py-2 ${
                    activeTierMin === t.minQty ? 'bg-brand-soft font-bold text-brand-fg' : ''
                  }`}
                >
                  <span>{tiers[i + 1] ? `${t.minQty} – ${tiers[i + 1].minQty - 1} pcs` : `≥ ${t.minQty} pcs`}</span>
                  <span>{rupiah(t.price)}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="mt-5 flex items-center justify-between gap-4">
          <div>
            <p className="text-sm font-bold text-slate-800">Jumlah</p>
            <div className="mt-1.5 inline-flex items-center rounded-xl border border-slate-300">
              <button
                type="button"
                aria-label="Kurangi jumlah"
                onClick={() => setQty((q) => Math.max(1, q - 1))}
                className="cursor-pointer p-2.5 text-slate-600 hover:text-brand"
              >
                <Minus className="size-4" />
              </button>
              <input
                type="number"
                min={1}
                value={qty}
                aria-label="Jumlah"
                onChange={(e) => setQty(Math.max(1, Math.floor(Number(e.target.value)) || 1))}
                className="w-16 [appearance:textfield] bg-transparent text-center font-bold outline-none [&::-webkit-inner-spin-button]:appearance-none"
              />
              <button
                type="button"
                aria-label="Tambah jumlah"
                onClick={() => setQty((q) => q + 1)}
                className="cursor-pointer p-2.5 text-slate-600 hover:text-brand"
              >
                <Plus className="size-4" />
              </button>
            </div>
          </div>
          <div className="text-right">
            {unit > 0 ? (
              <>
                <p className="text-xs text-slate-500">{rupiah(unit)} / pcs</p>
                <p className="text-2xl font-extrabold text-slate-900">{rupiah(unit * qty)}</p>
              </>
            ) : (
              <p className="text-sm font-semibold text-slate-500">Harga: hubungi kami</p>
            )}
          </div>
        </div>

        <Button onPress={order} size="lg" className="mt-5 w-full bg-wa font-bold text-white hover:bg-wa-hover">
          <MessageCircle className="size-5" /> Beli via WhatsApp
        </Button>
      </div>
    </div>
  )
}

export function ProductDetailModal({ product, onClose }: { product: Product | null; onClose: () => void }) {
  return (
    <AppModal isOpen={!!product} onClose={onClose} size="lg" wide>
      {product && <Content key={product.id} product={product} onClose={onClose} />}
    </AppModal>
  )
}
