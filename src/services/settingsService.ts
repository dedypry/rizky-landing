import { doc, getDoc, serverTimestamp, setDoc } from 'firebase/firestore'
import { db } from '../configs/firebase'
import { normalizeHeroBanners } from '../types/banner'
import { DEFAULT_SETTINGS, type StoreSettings } from '../types/settings'

const ref = doc(db, 'settings', 'store')

export async function getSettings(): Promise<StoreSettings> {
  try {
    const snap = await getDoc(ref)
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
  await setDoc(ref, { ...settings, updatedAt: serverTimestamp() }, { merge: true })
}
