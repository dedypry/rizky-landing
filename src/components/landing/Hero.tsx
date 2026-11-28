import { useEffect, useMemo, useState } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import heroShowcase from '../../assets/hero-showcase.jpg'
import categoryLadder from '../../assets/category-ladder.jpg'
import categoryDustbin from '../../assets/category-dustbin.jpg'
import { normalizeHeroBanners } from '../../types/banner'
import { useSettings } from '../../providers/settings'

type SlideView = {
  id: string
  src: string
  alt: string
  caption: string
  objectPosition: string
}

const FALLBACK_SLIDES: SlideView[] = [
  {
    id: 'fallback-1',
    src: heroShowcase,
    alt: 'Katalog tangga aluminium dan tempat sampah industri',
    caption: 'Tangga & Tempat Sampah Berkualitas Industri',
    objectPosition: 'center',
  },
  {
    id: 'fallback-2',
    src: categoryLadder,
    alt: 'Tangga teleskopik dan multipurpose bersertifikat',
    caption: 'Tangga Aluminium & Fibreglass Bersertifikat',
    objectPosition: 'center 35%',
  },
  {
    id: 'fallback-3',
    src: categoryDustbin,
    alt: 'Tempat sampah HDPE virgin beroda dan pedal',
    caption: 'Tempat Sampah HDPE Virgin Tahan Cuaca',
    objectPosition: 'center',
  },
]

export function Hero() {
  const { settings } = useSettings()
  const slides = useMemo(() => {
    const fromDb = normalizeHeroBanners(settings.heroBanners).filter(
      (b) => b.isActive && b.imageUrl.trim(),
    )
      .map((b) => ({
        id: b.id,
        src: b.imageUrl,
        alt: b.alt || 'Banner promosi',
        caption: b.caption || settings.storeName,
        objectPosition: b.objectPosition || 'center',
      }))
    return fromDb.length > 0 ? fromDb : FALLBACK_SLIDES
  }, [settings.heroBanners, settings.storeName])

  const [index, setIndex] = useState(0)

  useEffect(() => {
    setIndex(0)
  }, [slides.length, slides[0]?.id])

  useEffect(() => {
    if (slides.length < 2) return undefined
    const t = setInterval(() => setIndex((i) => (i + 1) % slides.length), 7000)
    return () => clearInterval(t)
  }, [slides.length])

  const prev = () => setIndex((i) => (i - 1 + slides.length) % slides.length)
  const next = () => setIndex((i) => (i + 1) % slides.length)
  const slide = slides[index]

  return (
    <section id="beranda" className="bg-white">
      <div className="relative overflow-hidden bg-slate-900">
        <div className="relative mx-auto aspect-[1366/520] max-h-[380px] w-full sm:max-h-[460px] lg:max-h-[520px]">
          {slides.map((s, i) => (
            <div
              key={s.id}
              className={`absolute inset-0 transition-opacity duration-700 ${
                i === index ? 'opacity-100' : 'pointer-events-none opacity-0'
              }`}
            >
              <img
                src={s.src}
                alt={s.alt}
                className="size-full object-cover"
                style={{ objectPosition: s.objectPosition }}
                fetchPriority={i === 0 ? 'high' : undefined}
                loading={i === 0 ? 'eager' : 'lazy'}
              />
              <div className="absolute inset-0 bg-gradient-to-r from-black/55 via-black/25 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/40 to-transparent" />
            </div>
          ))}

          {slide && <HeroCaption storeName={settings.storeName} caption={slide.caption} />}

          {slides.length > 1 && (
            <>
              <button
                type="button"
                aria-label="Slide sebelumnya"
                onClick={prev}
                className="absolute top-1/2 left-3 z-20 flex size-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-white/80 bg-black/40 text-white backdrop-blur-sm transition hover:bg-black/70"
              >
                <ChevronLeft className="size-5" />
              </button>
              <button
                type="button"
                aria-label="Slide berikutnya"
                onClick={next}
                className="absolute top-1/2 right-3 z-20 flex size-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-white/80 bg-black/40 text-white backdrop-blur-sm transition hover:bg-black/70"
              >
                <ChevronRight className="size-5" />
              </button>
              <SlideDots count={slides.length} index={index} onPick={setIndex} />
            </>
          )}
        </div>
      </div>

      <WelcomeBlock storeName={settings.storeName} />
    </section>
  )
}

function HeroCaption({ storeName, caption }: { storeName: string; caption: string }) {
  return (
    <div className="pointer-events-none absolute inset-0 z-10 flex items-center">
      <div className="mx-auto w-full max-w-content px-6 sm:px-10">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-white/80">{storeName}</p>
        <p className="mt-2 max-w-lg text-xl font-bold leading-snug text-white drop-shadow-md sm:text-2xl lg:text-3xl">
          {caption}
        </p>
      </div>
    </div>
  )
}

function SlideDots({
  count,
  index,
  onPick,
}: {
  count: number
  index: number
  onPick: (i: number) => void
}) {
  return (
    <div className="absolute bottom-4 left-1/2 z-20 flex -translate-x-1/2 gap-2">
      {Array.from({ length: count }).map((_, i) => (
        <button
          key={i}
          type="button"
          aria-label={`Ke slide ${i + 1}`}
          onClick={() => onPick(i)}
          className={`size-2.5 cursor-pointer rounded-full transition ${
            i === index ? 'scale-110 bg-white' : 'bg-white/45 hover:bg-white/70'
          }`}
        />
      ))}
    </div>
  )
}

function WelcomeBlock({ storeName }: { storeName: string }) {
  return (
    <div className="mx-auto grid max-w-content gap-4 px-4 py-8 sm:px-6 md:grid-cols-3 lg:px-8">
      <p className="font-hero text-base text-ink md:text-lg">Selamat Datang di</p>
      <div className="md:col-span-2">
        <h1 className="font-hero-title text-2xl font-semibold sm:text-3xl lg:text-4xl">
          <span className="text-[#a6a6a6]">Pusat </span>
          <span className="text-ink">{storeName}</span>
        </h1>
        <p className="mt-1 text-[13px] leading-5 text-ink-body">
          Distributor Tangga Aluminium &amp; Tempat Sampah HDPE — Dalton &amp; Denko
        </p>
      </div>
    </div>
  )
}