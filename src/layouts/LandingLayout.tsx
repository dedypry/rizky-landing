import { useEffect, useState } from 'react'
import { Link, Outlet } from 'react-router-dom'
import {
  MessageCircle,
  Menu,
  X,
  Phone,
  ShieldCheck,
  ArrowUp,
  MapPin,
  Clock,
  FileText,
  ChevronRight,
  Bell,
} from 'lucide-react'
import { useSettings } from '../providers/settings'
import { buildWhatsappUrl } from '../utils/format'
import { DownloadCatalogModal } from '../components/landing/DownloadCatalogModal'

const nav = [
  { href: '/#beranda', label: 'Beranda' },
  { href: '/#katalog', label: 'Produk' },
  { href: '/#keunggulan', label: 'Keunggulan' },
  { href: '/#cara-pesan', label: 'Cara Pesan' },
  { href: '/#kontak', label: 'Kontak' },
]

export default function LandingLayout() {
  const { settings } = useSettings()
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [showScrollTop, setShowScrollTop] = useState(false)
  const [downloadOpen, setDownloadOpen] = useState(false)

  const wa = buildWhatsappUrl(
    settings.whatsappNumber,
    'Halo, saya ingin bertanya tentang produk tangga & tempat sampah.',
  )
  const phoneLabel = settings.whatsappNumber || 'Hubungi Kami'

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 8)
      setShowScrollTop(window.scrollY > 500)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <div className="min-h-svh flex flex-col bg-white">
      {/* Mobile announcement */}
      <div className="bg-gradient-to-r from-ink to-[#475057] px-4 py-2 text-center text-[13px] font-medium text-white md:hidden">
        {settings.storeName} — Tangga &amp; Tempat Sampah Berkualitas
      </div>

      {/* Desktop utility bar */}
      <div className="hidden bg-plj-deep text-white md:block">
        <div className="mx-auto flex max-w-content items-center justify-between gap-4 px-4 py-2.5 text-xs font-medium sm:px-6 lg:px-8">
          <span className="flex items-center gap-2">
            <Bell className="size-3.5 text-plj-tagline" />
            Distributor Tangga Aluminium &amp; Tempat Sampah HDPE
          </span>
          <a
            href={wa}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 transition hover:bg-white/20"
          >
            Hubungi Kami
            <span className="font-semibold text-plj-tagline">{phoneLabel}</span>
            <ChevronRight className="size-3.5" />
          </a>
        </div>
      </div>

      <header
        className={`sticky top-0 z-40 border-b bg-white transition-shadow ${
          scrolled ? 'border-slate-200 shadow-md' : 'border-slate-100'
        }`}
      >
        <div className="mx-auto flex h-[72px] max-w-content items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <a href="/#beranda" className="flex items-center gap-3">
            <span className="flex size-11 items-center justify-center rounded-xl bg-plj text-white shadow-md">
              <ShieldCheck className="size-6" />
            </span>
            <div className="leading-tight">
              <span className="block text-lg font-bold tracking-tight text-ink">{settings.storeName}</span>
              <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-plj-tagline">
                Dalton &amp; Denko
              </span>
            </div>
          </a>

          <nav className="hidden items-center gap-5 lg:flex" aria-label="Navigasi utama">
            {nav.map((n) => (
              <a
                key={n.href}
                href={n.href}
                className="text-sm font-semibold text-ink-body transition hover:text-plj"
              >
                {n.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setDownloadOpen(true)}
              className="hidden cursor-pointer items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-ink-body transition hover:border-plj hover:text-plj lg:inline-flex"
            >
              <FileText className="size-3.5" /> PDF
            </button>
            <a
              href={wa}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden items-center gap-2 rounded-full bg-wa px-4 py-2 text-xs font-bold text-white transition hover:bg-wa-hover sm:inline-flex"
            >
              <MessageCircle className="size-4" />
              WhatsApp
            </a>
            <button
              type="button"
              aria-label={open ? 'Tutup menu' : 'Buka menu'}
              aria-expanded={open}
              onClick={() => setOpen((o) => !o)}
              className="cursor-pointer rounded-lg p-2 text-ink hover:bg-slate-100 lg:hidden"
            >
              {open ? <X className="size-6" /> : <Menu className="size-6" />}
            </button>
          </div>
        </div>

        {open && (
          <nav className="border-t border-slate-200 bg-white px-4 py-4 lg:hidden" aria-label="Navigasi seluler">
            <MobileNavLinks nav={nav} onClose={() => setOpen(false)} />
            <div className="mt-3 grid gap-2">
              <button
                type="button"
                onClick={() => {
                  setOpen(false)
                  setDownloadOpen(true)
                }}
                className="flex items-center justify-center gap-2 rounded-full bg-cta-btn py-3 text-xs font-bold uppercase"
              >
                <FileText className="size-4" /> Download Katalog
              </button>
              <a
                href={wa}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 rounded-full bg-wa py-3 text-sm font-bold text-white"
              >
                <MessageCircle className="size-4" /> Chat WhatsApp
              </a>
            </div>
          </nav>
        )}
      </header>

      <main className="flex-1">
        <Outlet />
      </main>

      <FloatingContacts showScrollTop={showScrollTop} wa={wa} />

      <DownloadCatalogModal isOpen={downloadOpen} onClose={() => setDownloadOpen(false)} />

      <footer id="kontak" className="mt-12 bg-surface-footer px-4 py-14 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-content gap-10 md:grid-cols-3">
          <div>
            <h2 className="text-xs font-bold uppercase tracking-[0.15em] text-ink">Sekilas Kami</h2>
            <p className="mt-4 text-sm leading-relaxed text-ink-body">
              Distributor tangga aluminium/fibreglass &amp; tempat sampah HDPE merek Dalton &amp; Denko. Sertifikasi EN
              131, TÜV, CE &amp; RoHS.
            </p>
          </div>
          <div>
            <h2 className="text-xs font-bold uppercase tracking-[0.15em] text-ink">Hubungi Kami</h2>
            <ul className="mt-4 space-y-3 text-sm text-ink-body">
              <li className="flex items-start gap-2">
                <Phone className="mt-0.5 size-4 shrink-0 text-plj" />
                <a href={wa} target="_blank" rel="noopener noreferrer" className="hover:text-plj">
                  {phoneLabel}
                </a>
              </li>
              <li className="flex items-start gap-2">
                <Clock className="mt-0.5 size-4 shrink-0 text-plj" />
                <span>Senin – Sabtu, 08.00–17.00 WIB</span>
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="mt-0.5 size-4 shrink-0 text-plj" />
                <span>Pengiriman gudang ke seluruh Indonesia</span>
              </li>
            </ul>
          </div>
          <div>
            <h2 className="text-xs font-bold uppercase tracking-[0.15em] text-ink">Menu</h2>
            <ul className="mt-4 space-y-2 text-sm">
              {nav.map((n) => (
                <li key={n.href}>
                  <a href={n.href} className="text-ink-body transition hover:text-plj">
                    {n.label}
                  </a>
                </li>
              ))}
              <li>
                <Link to="/return-policy" className="text-ink-body transition hover:text-plj">
                  Kebijakan Pengembalian
                </Link>
              </li>
            </ul>
          </div>
        </div>
        <p className="mx-auto mt-10 max-w-content border-t border-slate-200 pt-6 text-center text-xs text-slate-500">
          © {new Date().getFullYear()} {settings.storeName}. Distributor resmi Dalton &amp; Denko.
        </p>
      </footer>
    </div>
  )
}

function MobileNavLinks({
  nav: items,
  onClose,
}: {
  nav: { href: string; label: string }[]
  onClose: () => void
}) {
  return (
    <div className="space-y-1">
      {items.map((n) => (
        <a
          key={n.href}
          href={n.href}
          onClick={onClose}
          className="block rounded-lg px-3 py-2.5 text-sm font-semibold text-ink hover:bg-slate-50"
        >
          {n.label}
        </a>
      ))}
    </div>
  )
}

function FloatingContacts({ showScrollTop, wa }: { showScrollTop: boolean; wa: string }) {
  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end gap-2">
      {showScrollTop && (
        <button
          type="button"
          aria-label="Kembali ke atas"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="flex size-10 cursor-pointer items-center justify-center rounded-full border border-slate-200 bg-white text-ink shadow-lg hover:bg-slate-50"
        >
          <ArrowUp className="size-4" />
        </button>
      )}
      <a
        href={wa}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="WhatsApp"
        className="flex size-12 items-center justify-center rounded-full bg-wa text-white shadow-lg transition hover:bg-wa-hover"
      >
        <MessageCircle className="size-6" />
      </a>
    </div>
  )
}