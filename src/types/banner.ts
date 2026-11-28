export interface HeroBanner {
  id: string
  imageUrl: string
  alt: string
  /** Teks overlay pada slider */
  caption: string
  /** Nilai CSS object-position, mis. "center" atau "center 35%" */
  objectPosition: string
  isActive: boolean
  sortOrder: number
}

export function newBannerId() {
  return `banner_${Date.now()}_${Math.random().toString(36).slice(2, 9)}`
}

export function normalizeHeroBanners(input: unknown): HeroBanner[] {
  if (!Array.isArray(input)) return []
  return input
    .map((item, index) => {
      if (!item || typeof item !== 'object') return null
      const raw = item as Record<string, unknown>
      const imageUrl = typeof raw.imageUrl === 'string' ? raw.imageUrl : ''
      const id = typeof raw.id === 'string' && raw.id.trim() ? raw.id : newBannerId()
      return {
        id,
        imageUrl,
        alt: typeof raw.alt === 'string' ? raw.alt : 'Banner promosi toko',
        caption: typeof raw.caption === 'string' ? raw.caption : 'Tangga & Tempat Sampah Berkualitas',
        objectPosition: typeof raw.objectPosition === 'string' ? raw.objectPosition : 'center',
        isActive: typeof raw.isActive === 'boolean' ? raw.isActive : true,
        sortOrder:
          typeof raw.sortOrder === 'number' && Number.isFinite(raw.sortOrder) ? raw.sortOrder : index,
      } satisfies HeroBanner
    })
    .filter((b): b is HeroBanner => b !== null)
    .sort((a, b) => a.sortOrder - b.sortOrder)
}

export function bannersSignature(list: HeroBanner[]) {
  return normalizeHeroBanners(list)
    .map(
      (b) =>
        `${b.id}\t${b.imageUrl}\t${b.caption}\t${b.alt}\t${b.objectPosition}\t${b.isActive}\t${b.sortOrder}`,
    )
    .join('\n')
}