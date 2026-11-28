import type { Product, ProductVariant } from '../types/product'

const idr = new Intl.NumberFormat('id-ID', {
  style: 'currency',
  currency: 'IDR',
  maximumFractionDigits: 0,
})

export const rupiah = (n: number) => idr.format(n)

/** Harga satuan varian berdasarkan jumlah pengambilan (tier tertinggi yang terpenuhi). */
export function unitPriceFor(variant: ProductVariant, qty: number): number {
  let price = variant.price
  const tiers = [...variant.priceTiers].sort((a, b) => a.minQty - b.minQty)
  for (const t of tiers) {
    if (qty >= t.minQty) price = t.price
  }
  return price
}

/** Rentang harga seluruh varian (termasuk harga grosir). null jika belum ada harga. */
export function priceRange(product: Product): { min: number; max: number } | null {
  const prices: number[] = []
  for (const v of product.variants) {
    if (v.price > 0) prices.push(v.price)
    for (const t of v.priceTiers) if (t.price > 0) prices.push(t.price)
  }
  if (prices.length === 0) return null
  return { min: Math.min(...prices), max: Math.max(...prices) }
}

export function normalizeWhatsapp(input: string): string {
  const digits = input.replace(/\D/g, '')
  if (digits.startsWith('0')) return '62' + digits.slice(1)
  if (digits.startsWith('8')) return '62' + digits
  return digits
}

export function buildWhatsappUrl(number: string, text: string): string {
  const n = normalizeWhatsapp(number)
  const base = n ? `https://wa.me/${n}` : 'https://wa.me/'
  return `${base}?text=${encodeURIComponent(text)}`
}

export function buildOrderMessage(
  product: Product,
  variant: ProductVariant,
  qty: number,
): string {
  const unit = unitPriceFor(variant, qty)
  const lines = [
    'Halo, saya ingin memesan produk berikut:',
    '',
    `*Produk:* ${product.name}`,
    `*Varian:* ${variant.label} (${variant.sku})`,
    `*Jumlah:* ${qty} pcs`,
  ]
  if (unit > 0) {
    lines.push(`*Harga satuan:* ${rupiah(unit)}`, `*Total:* ${rupiah(unit * qty)}`)
  } else {
    lines.push('*Harga:* mohon info harga')
  }
  lines.push('', 'Mohon info ketersediaan stok & pengiriman. Terima kasih.')
  return lines.join('\n')
}
