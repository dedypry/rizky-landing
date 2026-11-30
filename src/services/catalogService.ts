import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDocs,
  serverTimestamp,
  updateDoc,
} from 'firebase/firestore'
import { db } from '../configs/firebase'
import { postUpload } from './uploadApi'
import type { CatalogInput, CatalogItem } from '../types/catalog'

export async function fetchCatalogs(): Promise<CatalogItem[]> {
  if (!db) return []
  try {
    const snap = await getDocs(collection(db, 'catalogs'))
    const list = snap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<CatalogItem, 'id'>) }))
    return list.sort((a, b) => (b.createdAt?.toMillis() ?? 0) - (a.createdAt?.toMillis() ?? 0))
  } catch (err) {
    console.error('Fetch catalogs error:', err)
    return []
  }
}

export async function createCatalog(input: CatalogInput) {
  if (!db) throw new Error('Firebase belum dikonfigurasi')
  await addDoc(collection(db, 'catalogs'), {
    ...input,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  })
}

export async function updateCatalog(id: string, input: CatalogInput) {
  if (!db) throw new Error('Firebase belum dikonfigurasi')
  await updateDoc(doc(db, 'catalogs', id), {
    ...input,
    updatedAt: serverTimestamp(),
  })
}

export async function deleteCatalog(id: string) {
  if (!db) throw new Error('Firebase belum dikonfigurasi')
  await deleteDoc(doc(db, 'catalogs', id))
}

/** Upload file PDF / Dokumen via API upload-navy.vercel.app (Cloudinary) */
export async function uploadCatalogFile(file: File): Promise<{ url: string; size: string; name: string }> {
  const sizeMb = (file.size / (1024 * 1024)).toFixed(1)
  const sizeStr = file.size > 1024 * 1024 ? `${sizeMb} MB` : `${Math.round(file.size / 1024)} KB`
  const url = await postUpload('/upload/file', file, 'Upload file katalog gagal')

  return {
    url,
    size: sizeStr,
    name: file.name,
  }
}
