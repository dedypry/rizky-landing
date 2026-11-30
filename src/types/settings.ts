import type { HeroBanner } from './banner'

export interface StoreSettings {
  storeName: string
  whatsappNumber: string
  themeColor: string
  heroBanners: HeroBanner[]
}

export const DEFAULT_SETTINGS: StoreSettings = {
  storeName: 'GUDANG TANGGA',
  whatsappNumber: '',
  themeColor: '#1D4ED8',
  heroBanners: [],
}

export const THEME_PRESETS: { name: string; color: string }[] = [
  { name: 'Biru Profesional', color: '#1D4ED8' },
  { name: 'Teal Bersih', color: '#0F766E' },
  { name: 'Oranye Energik', color: '#EA580C' },
  { name: 'Merah Tegas', color: '#DC2626' },
  { name: 'Ungu Modern', color: '#7C3AED' },
  { name: 'Slate Elegan', color: '#334155' },
]
