import type { Timestamp } from 'firebase/firestore'

export interface CatalogItem {
  id: string
  title: string
  description: string
  fileUrl: string
  fileName: string
  fileSize: string
  category: string
  isActive: boolean
  createdAt: Timestamp | null
  updatedAt: Timestamp | null
}

export type CatalogInput = Omit<CatalogItem, 'id' | 'createdAt' | 'updatedAt'>
