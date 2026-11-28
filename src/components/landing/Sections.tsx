import { Boxes, Layers, MessageCircle, MousePointerClick, Send, ShoppingCart, Star } from 'lucide-react'
import { buildWhatsappUrl } from '../../utils/format'
import { useSettings } from '../../providers/settings'

const valueProps = [
  {
    icon: Boxes,
    title: 'Berkualitas',
    desc: 'Produk dengan kontrol kualitas ketat dan sertifikasi internasional.',
  },
  {
    icon: Star,
    title: 'Terpercaya',
    desc: 'Distributor tangga & tempat sampah dengan stok lengkap.',
  },
  {
    icon: Layers,
    title: 'Harga Terjangkau',
    desc: 'Skema grosir bertingkat untuk pengambilan jumlah besar.',
  },
  {
    icon: MousePointerClick,
    title: 'Banyak Varian',
    desc: 'Berbagai ukuran tangga teleskopik, multipurpose, dan dustbin HDPE.',
  },
]

export function Features() {
  return (
    <section
      id="keunggulan"
      className="bg-gradient-to-r from-[#dbdbdb] to-[#e8e8e8] px-4 py-14 sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-content">
        <h2 className="font-display text-center text-3xl font-semibold text-black sm:text-4xl">
          Mengapa Memilih Kami?
        </h2>
        <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {valueProps.map(({ icon: Icon, title, desc }) => (
            <SchemaValueCard key={title} icon={Icon} title={title} desc={desc} />
          ))}
        </div>
      </div>
    </section>
  )
}

function SchemaValueCard({
  icon: Icon,
  title,
  desc,
}: {
  icon: typeof Boxes
  title: string
  desc: string
}) {
  return (
    <div className="text-center">
      <span className="mx-auto flex size-14 items-center justify-center rounded-xl bg-[#fafafa] p-2 text-3xl text-plj shadow-sm">
        <Icon className="size-8" />
      </span>
      <h3 className="mt-4 font-hero text-base font-medium text-ink">{title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-ink-body">{desc}</p>
    </div>
  )
}

const steps = [
  {
    icon: MousePointerClick,
    title: 'Pilih Produk & Varian',
    desc: 'Buka katalog, pilih tangga atau tempat sampah, lalu varian yang dibutuhkan.',
  },
  {
    icon: ShoppingCart,
    title: 'Tentukan Kuantitas',
    desc: 'Masukkan jumlah unit — harga otomatis menyesuaikan tier grosir.',
  },
  {
    icon: Send,
    title: 'Pesan via WhatsApp',
    desc: 'Klik Beli Sekarang atau detail — draf pesan siap dikirim ke admin.',
  },
]

export function HowToOrder() {
  const { settings } = useSettings()
  const wa = buildWhatsappUrl(settings.whatsappNumber, 'Halo, saya ingin berkonsultasi pemesanan produk.')

  return (
    <section id="cara-pesan" className="mx-auto max-w-content px-4 py-16 sm:px-6 lg:px-8">
      <h2 className="font-display text-center text-3xl font-semibold text-black sm:text-4xl">
        Cara Pemesanan
      </h2>
      <p className="mx-auto mt-3 max-w-xl text-center text-sm text-ink-body">
        Tanpa registrasi — cukup pilih produk dan hubungi kami via WhatsApp.
      </p>
      <OrderSteps />
      <a
        href={wa}
        target="_blank"
        rel="noopener noreferrer"
        className="mx-auto mt-12 flex w-fit items-center gap-2 rounded-full bg-wa px-8 py-3.5 text-sm font-bold text-white transition hover:bg-wa-hover"
      >
        <MessageCircle className="size-5" />
        Hubungi Tim Sales
      </a>
    </section>
  )
}

function OrderSteps() {
  return (
    <div className="mt-12 grid gap-6 md:grid-cols-3">
      {steps.map((s) => {
        const Icon = s.icon
        return (
          <article key={s.title} className="rounded-xl border border-slate-200 bg-white p-6 text-center shadow-sm">
            <div className="mx-auto flex size-12 items-center justify-center rounded-full bg-plj/10 text-plj">
              <Icon className="size-6" />
            </div>
            <h3 className="mt-4 font-semibold text-ink">{s.title}</h3>
            <p className="mt-2 text-sm text-ink-body">{s.desc}</p>
          </article>
        )
      })}
    </div>
  )
}