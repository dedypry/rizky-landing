import { MessageCircle, Star } from 'lucide-react'
import categoryLadder from '../../assets/category-ladder.jpg'
import categoryDustbin from '../../assets/category-dustbin.jpg'
import { type Product } from '../../types/product'
import { catalogImageFor } from '../../data/productImages'
import { buildWhatsappUrl, priceRange, rupiah } from '../../utils/format'
import { useSettings } from '../../providers/settings'

export function ProductImage({ product, className = '' }: { product: Product; className?: string }) {
  const fallback = product.category === 'tempat-sampah' ? categoryDustbin : categoryLadder
  // Prioritas: foto unggahan admin → foto brosur sesuai jenis produk → gambar kategori
  const imgSrc = product.imageUrl || catalogImageFor(product) || fallback
  return (
    <img
      src={imgSrc}
      alt={product.name}
      loading="lazy"
      onError={(e) => {
        if (e.currentTarget.src !== fallback) e.currentTarget.src = fallback
      }}
      className={`max-h-[280px] w-full object-contain p-2 transition-transform duration-300 group-hover:scale-[1.02] ${className}`}
    />
  )
}

function StarRow() {
  return (
    <div className="flex justify-center gap-0.5 text-amber-400" aria-hidden>
      {Array.from({ length: 5 }).map((_, i) => (
        <Star key={i} className="size-4 fill-current" />
      ))}
    </div>
  )
}

export function ProductCard({ product, onOpen }: { product: Product; onOpen: () => void }) {
  const { settings } = useSettings()
  const range = priceRange(product)
  const wa = buildWhatsappUrl(
    settings.whatsappNumber,
    `Halo, saya ingin memesan ${product.name}. Mohon info harga & stok.`,
  )

  return (
    <article className="group flex flex-col items-center gap-3 p-4 text-center">
      <button
        type="button"
        onClick={onOpen}
        className="cursor-pointer w-full bg-white/50 transition hover:bg-white"
      >
        <ProductImage product={product} />
      </button>

      <StarRow />

      <h3 className="min-h-[2.5rem] text-base font-medium text-ink leading-snug line-clamp-2">{product.name}</h3>

      {range && (
        <p className="text-sm font-semibold text-ink-body">
          Mulai {rupiah(range.min)}
        </p>
      )}

      <div className="flex w-full flex-col gap-2 sm:flex-row sm:justify-center">
        <a
          href={wa}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-pill inline-flex items-center justify-center gap-2 bg-cta-btn px-5 py-2.5 text-xs font-semibold uppercase tracking-wide text-[#333] transition hover:bg-cta-btn-hover"
        >
          <MessageCircle className="size-4 text-wa" />
          Beli Sekarang
        </a>
        <button
          type="button"
          onClick={onOpen}
          className="btn-pill cursor-pointer border border-slate-300 bg-white px-4 py-2.5 text-xs font-semibold text-ink-body transition hover:border-plj hover:text-plj"
        >
          Detail
        </button>
      </div>
    </article>
  )
}