import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from 'react'
import { getSettings } from '../services/settingsService'
import { DEFAULT_SETTINGS, type StoreSettings } from '../types/settings'

interface SettingsState {
  settings: StoreSettings
  loaded: boolean
  /** Terapkan settings baru ke UI (mis. setelah disimpan di admin) */
  apply: (s: StoreSettings) => void
}

const SettingsContext = createContext<SettingsState>({
  settings: DEFAULT_SETTINGS,
  loaded: false,
  apply: () => {},
})

const THEME_CACHE_KEY = 'theme-color'
const STORE_NAME_CACHE_KEY = 'store-name'

function getCachedStoreName(): string {
  try {
    return localStorage.getItem(STORE_NAME_CACHE_KEY) || DEFAULT_SETTINGS.storeName
  } catch {
    return DEFAULT_SETTINGS.storeName
  }
}

function applyThemeColor(hex: string) {
  const s = document.documentElement.style
  s.setProperty('--accent', hex)
  s.setProperty('--accent-hover', `color-mix(in oklab, ${hex} 85%, black)`)
  s.setProperty('--accent-foreground', '#ffffff')
  s.setProperty('--accent-soft', `color-mix(in oklab, ${hex} 12%, transparent)`)
  s.setProperty('--accent-soft-hover', `color-mix(in oklab, ${hex} 20%, transparent)`)
  s.setProperty('--accent-soft-foreground', hex)
  try {
    localStorage.setItem(THEME_CACHE_KEY, hex)
  } catch {
    /* abaikan */
  }
}

// Terapkan warna terakhir dari cache agar tidak berkedip saat load
try {
  const cached = localStorage.getItem(THEME_CACHE_KEY)
  if (cached) applyThemeColor(cached)
} catch {
  /* abaikan */
}

export function SettingsProvider({ children }: { children: ReactNode }) {
  const [settings, setSettings] = useState<StoreSettings>(() => ({
    ...DEFAULT_SETTINGS,
    storeName: getCachedStoreName(),
  }))
  const [loaded, setLoaded] = useState(false)

  const apply = useCallback((s: StoreSettings) => {
    setSettings(s)
    applyThemeColor(s.themeColor)
    try {
      localStorage.setItem(STORE_NAME_CACHE_KEY, s.storeName)
    } catch {
      /* abaikan */
    }
  }, [])

  useEffect(() => {
    getSettings().then((s) => {
      apply(s)
      setLoaded(true)
    })
  }, [apply])

  return <SettingsContext value={{ settings, loaded, apply }}>{children}</SettingsContext>
}

// eslint-disable-next-line react-refresh/only-export-components
export const useSettings = () => useContext(SettingsContext)
