import {
  addDoc,
  collection,
  doc,
  getDocs,
  serverTimestamp,
  updateDoc,
  writeBatch,
} from 'firebase/firestore'
import { db } from '../configs/firebase'
import type { Product, ProductInput } from '../types/product'

const col = collection(db, 'products')

/** Ambil semua produk yang belum di-soft-delete (filter di client agar tanpa composite index). */
export async function fetchProducts(): Promise<Product[]> {
  const snap = await getDocs(col)
  const list = snap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<Product, 'id'>) }))
  return list
    .filter((p) => !p.deletedAt)
    .sort((a, b) => (b.createdAt?.toMillis() ?? 0) - (a.createdAt?.toMillis() ?? 0))
}

export async function createProduct(input: ProductInput) {
  await addDoc(col, {
    ...input,
    deletedAt: null,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  })
}

export async function updateProduct(id: string, input: ProductInput) {
  await updateDoc(doc(db, 'products', id), { ...input, updatedAt: serverTimestamp() })
}

export async function setProductActive(id: string, isActive: boolean) {
  await updateDoc(doc(db, 'products', id), { isActive, updatedAt: serverTimestamp() })
}

/** Soft delete: isi deletedAt, data tidak dihapus permanen. */
export async function softDeleteProduct(id: string) {
  await updateDoc(doc(db, 'products', id), {
    deletedAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  })
}

export async function seedProducts(items: ProductInput[]) {
  try {
    const batch = writeBatch(db)
    for (const item of items) {
      batch.set(doc(col), {
        ...item,
        deletedAt: null,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      })
    }
    await batch.commit()
  } catch (err) {
    console.warn('Batch seed failed, retrying with sequential addDoc...', err)
    for (const item of items) {
      await addDoc(col, {
        ...item,
        deletedAt: null,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      })
    }
  }
}
