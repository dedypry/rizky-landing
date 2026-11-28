import { ArrowRight, Share2 } from 'lucide-react'
import categoryLadder from '../../assets/category-ladder.jpg'
import type { Category } from '../../types/product'

const quickLinks: { label: string; pick: Category }[] = [
  { label: 'Tangga Teleskopik', pick: 'tangga' },
  { label: 'Tangga Multipurpose', pick: 'tangga' },
  { label: 'Tangga Lipat & Step Ladder', pick: 'tangga' },
  { label: 'Tangga Fiberglass 35KV', pick: 'tangga' },
  { label: 'Extension Ladder', pick: 'tangga' },
  { label: 'Tempat Sampah HDPE', pick: 'tempat-sampah' },
]

export function CategorySection({ onPick }: { onPick: (c: Category) => void }) {
  return (
    <section className="mx-auto max-w-content px-4 py-12 sm:px-6 lg:px-8">
      <div className="grid gap-8 md:grid-cols-12 md:items-start">
        <nav className="md:col-span-3" aria-label="Kategori produk">
          <p className="mb-4 text-[15px] font-medium uppercase tracking-[0.06em] text-ink">Kategori</p>
          <ul className="space-y-2.5">
            {quickLinks.map((link) => (
              <li key={link.label}>
                <a
                  href="#katalog"
                  onClick={() => onPick(link.pick)}
                  className="group flex items-center gap-2 text-sm font-medium text-ink-body transition hover:text-plj"
                >
                  <Share2 className="size-3.5 shrink-0 text-plj/70" />
                  <span className="group-hover:underline">{link.label}</span>
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="md:col-span-6">
          <img
            src={categoryLadder}
            alt="Gudang tangga dan perlengkapan industri"
            className="w-full max-h-[400px] rounded-xl border border-slate-200 object-cover shadow-sm"
          />
        </div>

        <div className="md:col-span-3">
          <h2 className="font-display text-2xl font-semibold text-black">Tentang Kami</h2>
          <p className="mt-3 text-sm leading-relaxed text-ink-body">
            Kami menyediakan tangga aluminium, fibreglass, dan tempat sampah HDPE virgin dengan sertifikasi internasional.
            Stok gudang siap kirim ke seluruh Indonesia dengan harga grosir bertingkat.
          </p>
          <a
            href="#keunggulan"
            className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-plj transition hover:text-plj-deep"
          >
            Selengkapnya <ArrowRight className="size-4" />
          </a>
        </div>
      </div>
    </section>
  )
}