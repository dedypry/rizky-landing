import { doc, getDoc, serverTimestamp, setDoc } from 'firebase/firestore'
import { db } from '../configs/firebase'
import { normalizeHeroBanners } from '../types/banner'
import { DEFAULT_SETTINGS, type StoreSettings } from '../types/settings'

export async function getSettings(): Promise<StoreSettings> {
  if (!db) return DEFAULT_SETTINGS
  try {
    const snap = await getDoc(doc(db, 'settings', 'store'))
    if (!snap.exists()) return DEFAULT_SETTINGS
    const raw = snap.data() as Partial<StoreSettings>
    return {
      ...DEFAULT_SETTINGS,
      ...raw,
      heroBanners: normalizeHeroBanners(raw.heroBanners),
    }
  } catch {
    return DEFAULT_SETTINGS
  }
}

export async function saveSettings(settings: StoreSettings) {
  if (!db) throw new Error('Firebase belum dikonfigurasi')
  await setDoc(doc(db, 'settings', 'store'), { ...settings, updatedAt: serverTimestamp() }, { merge: true })
}
