import type { Category } from '../types/product'

import binCompact from '../assets/products/bin-compact.webp'
import binMedical from '../assets/products/bin-medical.webp'
import binPedal from '../assets/products/bin-pedal.webp'
import binPole from '../assets/products/bin-pole.webp'
import binUSeries from '../assets/products/bin-u-series.webp'
import binWheeled from '../assets/products/bin-wheeled.webp'
import ladderExtension from '../assets/products/ladder-extension.webp'
import ladderFibreglass from '../assets/products/ladder-fibreglass.webp'
import ladderHousehold from '../assets/products/ladder-household.webp'
import ladderMultifunction from '../assets/products/ladder-multifunction.webp'
import ladderMultipurpose from '../assets/products/ladder-multipurpose.webp'
import ladderMultipurposeDenko from '../assets/products/ladder-multipurpose-denko.webp'
import ladderMultipurposeTelescopic from '../assets/products/ladder-multipurpose-telescopic.webp'
import ladderSingleTelescopic from '../assets/products/ladder-single-telescopic.webp'
import ladderSteelHousehold from '../assets/products/ladder-steel-household.webp'
import ladderStep from '../assets/products/ladder-step.webp'

/**
 * Foto produk per jenis barang, dipotong dari brosur Dalton Dustbin, Dalton Ladder & Denko Ladder 2021.
 * Dipakai sebagai gambar bawaan ketika produk belum punya imageUrl (foto unggahan admin tetap diutamakan).
 */

interface ImageTarget {
  category: Category
  brand: string
  subCategory: string
  name: string
}

interface Rule {
  category: Category
  /** Dicocokkan (case-insensitive) terhadap "subCategory + name" produk */
  test: RegExp
  image: string
  /** Opsional: hanya berlaku untuk brand ini */
  brand?: string
}

// Urutan penting: aturan yang lebih spesifik harus berada di atas.
const RULES: Rule[] = [
  // ----- Tempat sampah -----
  { category: 'tempat-sampah', test: /medical/, image: binMedical },
  { category: 'tempat-sampah', test: /pole|tiang/, image: binPole },
  { category: 'tempat-sampah', test: /pedal/, image: binPedal },
  { category: 'tempat-sampah', test: /wheeled|roda/, image: binWheeled },
  { category: 'tempat-sampah', test: /compact|indoor/, image: binCompact },
  { category: 'tempat-sampah', test: /u-series/, image: binUSeries },

  // ----- Tangga -----
  { category: 'tangga', test: /fibre|fiber/, image: ladderFibreglass },
  { category: 'tangga', test: /multifunction/, image: ladderMultifunction },
  { category: 'tangga', test: /step ladder/, image: ladderStep },
  { category: 'tangga', test: /steel/, image: ladderSteelHousehold },
  { category: 'tangga', test: /household/, image: ladderHousehold },
  { category: 'tangga', test: /extension/, image: ladderExtension },
  { category: 'tangga', test: /triple s/, image: ladderSingleTelescopic },
  { category: 'tangga', test: /multipurpose telescopic/, image: ladderMultipurposeTelescopic },
  { category: 'tangga', test: /telescopic/, image: ladderSingleTelescopic },
  { category: 'tangga', test: /multipurpose/, brand: 'denko', image: ladderMultipurposeDenko },
  { category: 'tangga', test: /multipurpose/, image: ladderMultipurpose },
]

/** Cari foto brosur yang cocok dengan jenis produk. Mengembalikan undefined bila tidak ada yang cocok. */
export function catalogImageFor(p: ImageTarget): string | undefined {
  const text = `${p.subCategory} ${p.name}`.toLowerCase()
  const brand = p.brand.trim().toLowerCase()
  return RULES.find(
    (r) => r.category === p.category && (!r.brand || r.brand === brand) && r.test.test(text),
  )?.image
}