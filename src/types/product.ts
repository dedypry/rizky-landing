import type { Timestamp } from 'firebase/firestore'

export type Category = 'tangga' | 'tempat-sampah'

export interface PriceTier {
  /** Minimal jumlah pengambilan agar harga ini berlaku */
  minQty: number
  /** Harga satuan pada tier ini */
  price: number
}

export interface ProductVariant {
  id: string
  sku: string
  label: string
  dimensions: string
  weight: string
  stock: number
  /** Harga satuan normal (pengambilan 1 unit). 0 = hubungi untuk harga */
  price: number
  priceTiers: PriceTier[]
}

export interface ProductInput {
  name: string
  brand: string
  category: Category
  subCategory: string
  material: string
  certification: string
  description: string
  imageUrl: string
  variants: ProductVariant[]
  isFeatured: boolean
  isActive: boolean
}

export interface Product extends ProductInput {
  id: string
  deletedAt: Timestamp | null
  createdAt: Timestamp | null
  updatedAt: Timestamp | null
}

export const CATEGORY_LABEL: Record<Category, string> = {
  tangga: 'Tangga',
  'tempat-sampah': 'Tempat Sampah',
}
