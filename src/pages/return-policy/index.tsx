import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { ArrowLeft, PackageX, CheckCircle2, AlertTriangle, MessageCircle } from 'lucide-react'
import { useSettings } from '../../providers/settings'
import { buildWhatsappUrl } from '../../utils/format'

const sections: { icon: typeof PackageX; title: string; body: ReactNode }[] = [
  {
    icon: PackageX,
    title: 'Kapan pengembalian berlaku?',
    body: (
      <>
        <p>
          Kebijakan pengembalian berlaku apabila barang <strong>terbukti cacat atau rusak</strong> pada
          saat barang sampai di alamat Anda, dan kerusakan tersebut bukan akibat kesalahan penggunaan,
          pemasangan, atau penyimpanan setelah diterima.
        </p>
        <ul className="mt-4 list-disc space-y-2 pl-5 marker:text-brand">
          <li>Cacat pabrik atau kerusakan fisik yang terlihat saat unboxing / penerimaan.</li>
          <li>Ketidaksesuaian yang dapat dibuktikan dengan foto atau video saat barang tiba.</li>
          <li>Laporan wajib disampaikan dalam waktu yang disepakati bersama tim kami setelah barang diterima.</li>
        </ul>
      </>
    ),
  },
  {
    icon: CheckCircle2,
    title: 'Konfirmasi barang dalam kondisi baik',
    body: (
      <>
        <p>
          Jika Anda telah <strong>mengonfirmasi bahwa barang tidak ada cacat</strong>—misalnya dengan
          menyatakan barang sudah sesuai, lengkap, dan dalam kondisi baik saat penerimaan—maka{' '}
          <strong>pengembalian tidak berlaku</strong> untuk keluhan di kemudian hari yang berkaitan dengan
          kondisi pada saat kedatangan barang.
        </p>
        <p className="mt-4">
          Mohon periksa barang dengan teliti sebelum konfirmasi. Konfirmasi dapat dilakukan melalui WhatsApp
          atau komunikasi resmi lain yang kami gunakan untuk pemesanan.
        </p>
      </>
    ),
  },
  {
    icon: AlertTriangle,
    title: 'Yang tidak termasuk pengembalian',
    body: (
      <ul className="list-disc space-y-2 pl-5 marker:text-amber-500">
        <li>Kerusakan akibat pemakaian normal, modifikasi, atau perbaikan tanpa persetujuan kami.</li>
        <li>Kesalahan pemilihan varian, ukuran, atau spesifikasi yang sudah disepakati saat pemesanan.</li>
        <li>Kerusakan saat pengiriman yang tidak dilaporkan pada saat penerimaan dan tidak ada bukti awal.</li>
        <li>Permintaan pengembalian setelah Anda mengonfirmasi barang dalam kondisi baik.</li>
      </ul>
    ),
  },
  {
    icon: MessageCircle,
    title: 'Cara mengajukan klaim',
    body: (
      <ol className="list-decimal space-y-2 pl-5 marker:font-bold marker:text-brand">
        <li>Hubungi kami via WhatsApp dengan nomor pesanan / detail produk.</li>
        <li>Sertakan foto atau video kondisi barang saat diterima (unboxing bila memungkinkan).</li>
        <li>
          Tim kami akan meninjau klaim dan menginformasikan langkah berikut (penggantian, perbaikan, atau
          solusi lain sesuai kebijakan).
        </li>
      </ol>
    ),
  },
]

export default function ReturnPolicyPage() {
  const { settings } = useSettings()
  const wa = buildWhatsappUrl(
    settings.whatsappNumber,
    'Halo, saya ingin mengajukan klaim pengembalian / barang rusak saat diterima.',
  )

  return (
    <div className="relative isolate">
      <div className="relative bg-plj-deep px-4 py-12 text-center sm:px-6">
        <p className="text-sm font-medium text-slate-300">Kebijakan toko</p>
      </div>

      <div className="relative mx-auto max-w-3xl px-4 pb-20 -mt-6 sm:px-6 lg:px-8">
        <Link
          to="/"
          className="mb-6 inline-flex items-center gap-2 text-sm font-bold text-slate-600 transition-colors hover:text-plj"
        >
          <ArrowLeft className="size-4" />
          Kembali ke beranda
        </Link>

        <article className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-xl shadow-slate-200/50 sm:p-10">
          <p className="text-xs font-bold uppercase tracking-widest text-plj-tagline">Kebijakan</p>
          <h1 className="font-display mt-2 text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl">
            Kebijakan Pengembalian
          </h1>
          <p className="mt-4 text-sm leading-relaxed text-slate-600">
            Kebijakan ini menjelaskan kapan Anda dapat mengajukan pengembalian atau klaim atas produk{' '}
            {settings.storeName}. Intinya: pengembalian hanya untuk barang yang terbukti cacat atau rusak saat
            sampai, dan tidak berlaku jika Anda sudah mengonfirmasi barang dalam kondisi baik.
          </p>

          <div className="mt-10 space-y-10">
            {sections.map(({ icon: Icon, title, body }) => (
              <section key={title}>
                <div className="flex items-start gap-3">
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-2xl bg-brand/10 text-brand">
                    <Icon className="size-5" />
                  </span>
                  <h2 className="pt-2 text-lg font-extrabold text-slate-900">{title}</h2>
                </div>
                <div className="mt-4 text-sm leading-relaxed text-slate-600">{body}</div>
              </section>
            ))}
          </div>

          <div className="mt-10 rounded-2xl border border-emerald-200 bg-emerald-50/80 p-5 text-sm text-slate-700">
            <p className="font-extrabold text-slate-900">Butuh bantuan klaim?</p>
            <p className="mt-2 leading-relaxed">
              Sampaikan keluhan Anda secepat mungkin setelah barang diterima agar kami dapat membantu dengan
              tepat.
            </p>
            <a
              href={wa}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-600 px-4 py-2.5 text-xs font-black text-white shadow-md transition-transform hover:scale-[1.02] active:scale-95"
            >
              <MessageCircle className="size-4" />
              Hubungi WhatsApp
            </a>
          </div>
        </article>
      </div>
    </div>
  )
}