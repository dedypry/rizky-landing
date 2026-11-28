import type { ProductInput, ProductVariant } from '../types/product'

/**
 * Data produk hasil migrasi dari Brosur Dalton/Denko & Stock Gudang Dalton (21 Agustus 2024).
 * Stok diisi sesuai data gudang; harga (price & priceTiers) diisi admin di dashboard.
 */

let seq = 0
const v = (
  sku: string,
  label: string,
  dimensions: string,
  weight: string,
  stock = 0,
): ProductVariant => ({
  id: `seed-${++seq}`,
  sku,
  label,
  dimensions,
  weight,
  stock,
  price: 0,
  priceTiers: [],
})

const LADDER_CERT = 'EN 131 European Norm • TÜV Rheinland GS • Beban 150 kg'
const FIBRE_CERT = 'EN 131 European Norm • TÜV GS • Tahan Listrik 35KV • Beban 150 kg'
const BIN_CERT = 'CE • RoHS • TÜV Rheinland Certified Green Product'

const base = {
  imageUrl: '',
  isFeatured: false,
  isActive: true,
}

/** Tempat sampah HDPE — brosur Dalton Dustbin 2021 (U, roda, pedal, medis, tiang, indoor). */
export const DUSTBIN_BROCHURE_PRODUCTS: ProductInput[] = [
  // ===================== TEMPAT SAMPAH (DALTON DUSTBIN) =====================
  {
    ...base,
    name: 'Dustbin Dalton U-Series',
    brand: 'Dalton',
    category: 'tempat-sampah',
    subCategory: 'U-Series',
    material: 'HDPE 100% Virgin',
    certification: BIN_CERT,
    description:
      'Tempat sampah HDPE 100% Virgin kuat dan tahan cuaca dengan tutup pedal. Tersedia warna hijau, biru, kuning, merah, dan abu-abu.',
    isFeatured: true,
    variants: [
      v('LXD 50U', '50 Liter', '41 x 38 x 66 cm', '2,2 Kg', 734),
      v('LXD 80U', '80 Liter', '47 x 41 x 67,5 cm', '3,1 Kg', 919),
      v('LXD 100U', '100 Liter', '49,3 x 47,5 x 84 cm', '4,8 Kg', 750),
    ],
  },
  {
    ...base,
    name: 'Dustbin Dalton Wheeled Series (Roda)',
    brand: 'Dalton',
    category: 'tempat-sampah',
    subCategory: 'Wheeled Dustbin',
    material: 'HDPE',
    certification: BIN_CERT,
    description:
      'Tempat sampah beroda kapasitas besar untuk area komersial, perumahan, kawasan industri, dan dinas kebersihan.',
    isFeatured: true,
    variants: [
      v('LXD 100C', '100 Liter', '52 x 47 x 81 cm', '6,3 Kg', 326),
      v('LXD 120C', '120 Liter', '55 x 47 x 95 cm', '7,5 Kg', 660),
      v('LXD 240F', '240 Liter', '75 x 59 x 100 cm', '10,8 Kg', 162),
      v('LXD 660B', '660 Liter (4 Roda)', '122 x 78,5 x 123 cm', '42 Kg', 306),
      v('LXD 1100', '1100 Liter (4 Roda)', '136 x 106 x 137 cm', '51 Kg', 1),
    ],
  },
  {
    ...base,
    name: 'Dustbin Dalton Pedal Series',
    brand: 'Dalton',
    category: 'tempat-sampah',
    subCategory: 'Pedal Series',
    material: 'HDPE',
    certification: BIN_CERT,
    description:
      'Tempat sampah beroda dengan mekanisme pedal kaki higienis (tanpa menyentuh tutup). Cocok untuk dapur, restoran, dan fasilitas umum.',
    variants: [
      v('LXD 100K', '100 Liter (Pedal)', '52 x 47 x 81 cm', '7,3 Kg', 243),
      v('LXD 120K', '120 Liter (Front Iron Pedal)', '55 x 47 x 95 cm', '8,8 Kg', 107),
      v('LXD 240K', '240 Liter (Pedal)', '75 x 59 x 100 cm', '11,8 Kg', 409),
    ],
  },
  {
    ...base,
    name: 'Dustbin Dalton Medical Series',
    brand: 'Dalton',
    category: 'tempat-sampah',
    subCategory: 'Medical Series',
    material: 'HDPE 100% Virgin',
    certification: BIN_CERT,
    description:
      'Seri tempat sampah medis berwarna kuning/hijau dengan cetakan simbol biohazard, ideal untuk rumah sakit, klinik, dan laboratorium.',
    variants: [
      v('LXD 30D', '30 Liter (Medical)', '39 x 36 x 48 cm', '1,9 Kg', 532),
      v('LXD 50D', '50 Liter (Medical)', '39 x 36 x 66 cm', '2,3 Kg', 278),
      v('LXD 100B', '100 Liter (Medical)', '52 x 47 x 81 cm', '6,7 Kg', 293),
      v('LXD 120C MP', '120 Liter (Medical)', '55 x 47 x 95 cm', '7,5 Kg', 171),
    ],
  },
  {
    ...base,
    name: 'Dustbin Dalton Pole Series (Tiang Pemilah)',
    brand: 'Dalton',
    category: 'tempat-sampah',
    subCategory: 'Pole Series',
    material: 'HDPE 100% Virgin + Tiang Besi',
    certification: BIN_CERT,
    description:
      'Tempat sampah tiang pemilah 2 atau 3 bin (@50 Liter) untuk taman, trotoar, dan area publik. Tersedia tiang tanam cor & di atas cor.',
    isFeatured: true,
    variants: [
      v('LXD 50T', '2 Bin @50L (Tiang 90 cm)', '72 x 71 x 96 cm (set)', '9,93 Kg / set', 789),
      v('LXD 50T1', '2 Bin @50L (Tiang Cor 145 cm)', '91 x 36 x 108 cm (set)', '14,2 Kg / set', 0),
      v('LXD 50T2', '3 Bin @50L (Tiang 90 cm)', '146,5 x 36 x 111 cm (set)', '16,38 Kg / set', 0),
    ],
  },
  {
    ...base,
    name: 'Dustbin Dalton Compact & Indoor Series',
    brand: 'Dalton',
    category: 'tempat-sampah',
    subCategory: 'Indoor / Compact',
    material: 'HDPE',
    certification: BIN_CERT,
    description:
      'Tempat sampah ukuran ringkas 25L–75L untuk perkantoran, kamar hotel, sekolah, dan area indoor.',
    variants: [
      v('LXD 25A', '25 Liter', '37 x 31 x 46 cm', '1,4 Kg', 211),
      v('LXD 30E', '30 Liter', '38,5 x 32,5 x 51 cm', '1,4 Kg', 108),
      v('LXD 70A', '70 Liter', '55,5 x 51 x 75 cm', '4,5 Kg', 117),
      v('B1313', '75 Liter (Locked Lid)', 'Ø 42 x 83 cm', '3 Kg', 2),
    ],
  },
]

/** Tangga — brosur Dalton & Denko 2021 + seri Triple S (teleskopik, multipurpose, fiberglass, dll.). */
export const LADDER_BROCHURE_PRODUCTS: ProductInput[] = [
  // ===================== TANGGA DALTON =====================
  {
    ...base,
    name: 'Dalton Single Telescopic Ladder',
    brand: 'Dalton',
    category: 'tangga',
    subCategory: 'Single Telescopic',
    material: 'Aluminium',
    certification: LADDER_CERT,
    description:
      'Tangga teleskopik lurus ringkas yang mudah disimpan di bagasi mobil. Dilengkapi anti-pinch pillars dan karet anti-selip. Tebal 1,3–1,5 mm.',
    isFeatured: true,
    variants: [
      v('ML 1003L', '11 Steps (3,2 M)', '86 x 48 x 8 cm (lipat)', '9,4 Kg', 6),
      v('ML 1004L', '13 Steps (3,8 M)', '93 x 49 x 9 cm (lipat)', '11,6 Kg', 112),
      v('ML 1006L', '15 Steps (4,4 M)', '101 x 49 x 9,5 cm (lipat)', '13,8 Kg', 61),
      v('ML 1007L', '15 Steps (5,0 M)', '105 x 49 x 9,5 cm (lipat)', '14,4 Kg', 421),
      v('ML 1008L', '16 Steps (5,6 M)', '114 x 49 x 10 cm (lipat)', '16,1 Kg', 118),
      v('ML 1009L', '16 Steps (6,2 M)', '114 x 50 x 10 cm (lipat)', '17 Kg', 33),
      v('ML 1010L', '17 Steps (7,0 M)', '118 x 50 x 10 cm (lipat)', '18 Kg', 29),
    ],
  },
  {
    ...base,
    name: 'Dalton Multipurpose Telescopic Ladder',
    brand: 'Dalton',
    category: 'tangga',
    subCategory: 'Multipurpose Telescopic',
    material: 'Aluminium',
    certification: LADDER_CERT,
    description:
      'Tangga teleskopik lipat A & lurus serbaguna dengan slide latch, stabilizer double bar anti-slip, dan engsel hitam baru.',
    variants: [
      v('ML 1001D', '2 x 6 Steps (3,8 M)', '92 x 49 x 17 cm', '14 Kg', 28),
      v('ML 1002DN', '2 x 7 Steps (4,4 M)', '96 x 49 x 18 cm', '16 Kg', 138),
      v('ML 1003D', '2 x 8 Steps (5,0 M)', '99 x 49 x 19 cm', '18,2 Kg', 148),
      v('ML 1004D', '2 x 9 Steps (5,6 M)', '103 x 49 x 19 cm', '20,5 Kg', 93),
      v('ML 1005D', '2 x 9 Steps (6,4 M)', '103 x 49 x 19 cm', '21,8 Kg', 311),
      v('ML 1006D', '2 x 10 Steps (8,2 M)', '112 x 49,5 x 19 cm', '25,5 Kg', 219),
      v('ML 1007D', '2 x 11 Steps (9,0 M)', '116 x 50 x 20 cm', '27,5 Kg', 206),
      v('ML 1008D', '2 x 12 Steps (10,0 M)', '120 x 50 x 20 cm', '30 Kg', 56),
    ],
  },
  {
    ...base,
    name: 'Dalton Multipurpose Ladder (Lipat 4 Bagian)',
    brand: 'Dalton',
    category: 'tangga',
    subCategory: 'Multipurpose',
    material: 'Aluminium',
    certification: LADDER_CERT,
    description:
      'Tangga lipat serbaguna 4 bagian (dapat dibentuk tangga A, lurus, atau scaffolding). Tebal 1,2–1,5 mm dengan engsel besar.',
    variants: [
      v('ML 103', '4 x 3 Steps (3,7 M)', '97 x 25 x 35 cm', '12,3 Kg', 148),
      v('ML 104', '4 x 4 Steps (4,8 M)', '126 x 25 x 35 cm', '13,2 Kg', 133),
      v('ML 105', '4 x 5 Steps (5,8 M)', '151 x 25 x 35 cm', '14,3 Kg', 131),
    ],
  },
  {
    ...base,
    name: 'Dalton Step Ladder (Tangga Lipat 2 Sisi)',
    brand: 'Dalton',
    category: 'tangga',
    subCategory: 'Step Ladder',
    material: 'Aluminium',
    certification: LADDER_CERT,
    description: 'Tangga lipat A dua sisi (2 x steps) yang ringan dan stabil untuk pekerjaan rumah maupun toko.',
    variants: [
      v('ML 405B', '2 x 5 Steps (1,2 M)', '106 x 17 x 47/36 cm', '3,7 Kg', 62),
      v('ML 406B', '2 x 6 Steps (1,5 M)', '127 x 17 x 49/36 cm', '4,4 Kg', 67),
      v('ML 407B', '2 x 7 Steps (1,65 M)', '148 x 17 x 52/36 cm', '5,1 Kg', 93),
      v('ML 410B', '2 x 10 Steps (2,15 M)', '211 x 17 x 59/36 cm', '8,0 Kg', 177),
    ],
  },
  {
    ...base,
    name: 'Dalton Household Ladder (Aluminium)',
    brand: 'Dalton',
    category: 'tangga',
    subCategory: 'Household',
    material: 'Aluminium',
    certification: LADDER_CERT,
    description:
      'Tangga rumah tangga aluminium ringan dengan pegangan atas yang nyaman. Jarak anak tangga 21 cm.',
    variants: [
      v('ML 404', '4 Steps (1,3 M)', '140 x 44 x 12 cm', '3,1 Kg', 11),
      v('ML 406', '6 Steps (1,7 M)', '179 x 48 x 12 cm', '3,9 Kg', 13),
      v('ML 408', '8 Steps (2,1 M)', '221 x 54 x 12 cm', '4,7 Kg', 3),
      v('ML 410', '10 Steps (2,5 M)', '263 x 60 x 12 cm', '6,3 Kg', 29),
    ],
  },
  {
    ...base,
    name: 'Dalton Steel Household Ladder',
    brand: 'Dalton',
    category: 'tangga',
    subCategory: 'Household',
    material: 'Steel',
    certification: LADDER_CERT,
    description:
      'Tangga rumah tangga rangka baja (steel) dengan pijakan lebar anti-selip. Tebal 1 mm, jarak anak tangga 25 cm.',
    variants: [
      v('ML 403E', '3 Steps (0,7 M)', '127 x 48 x 28 cm', '5,9 Kg', 190),
      v('ML 404E', '4 Steps (1,0 M)', '153 x 48 x 28 cm', '7,9 Kg', 178),
      v('ML 405E', '5 Steps (1,2 M)', '180 x 48 x 28 cm', '9,4 Kg', 218),
      v('ML 406E', '6 Steps (1,45 M)', '206 x 48 x 28 cm', '10,6 Kg', 215),
    ],
  },
  {
    ...base,
    name: 'Dalton Multifunction Ladder (Tangga + Gantungan)',
    brand: 'Dalton',
    category: 'tangga',
    subCategory: 'Multifunction',
    material: 'Aluminium',
    certification: LADDER_CERT,
    description:
      'Tangga dwi fungsi: dapat digunakan sebagai tangga rumah tangga sekaligus rak gantungan baju/jemuran. Tebal 1,2 mm.',
    variants: [v('ML 1304', '4 Steps (1,5 M)', '160 x 53,5 x 16,5 cm', '4,8 Kg', 14)],
  },
  {
    ...base,
    name: 'Dalton Extension Ladder',
    brand: 'Dalton',
    category: 'tangga',
    subCategory: 'Extension',
    material: 'Aluminium',
    certification: LADDER_CERT,
    description:
      'Tangga sambung 3 bagian untuk menjangkau ketinggian ekstra. Tebal 1,2 mm, jarak anak tangga 28 cm.',
    variants: [
      v('ML 610', '3 x 10 Steps (6,7 M)', '280 x 45 x 16 cm', '13,5 Kg', 163),
      v('ML 612', '3 x 12 Steps (8,1 M)', '336 x 45 x 16 cm', '15,4 Kg', 148),
    ],
  },
  {
    ...base,
    name: 'Dalton Fibreglass Extension Ladder',
    brand: 'Dalton',
    category: 'tangga',
    subCategory: 'Fibreglass 35KV',
    material: 'Fibreglass + Aluminium',
    certification: FIBRE_CERT,
    description:
      'Tangga sambung fiberglass isolator listrik untuk pekerjaan kelistrikan, telekomunikasi, dan proyek industri.',
    variants: [
      v('MFEL 2X15', '2 x 15 Steps', '450 x 45 x 15 cm', '24 Kg', 29),
      v('MFEL 2X19', '2 x 19 Steps', '570 x 45 x 15 cm', '28 Kg', 62),
    ],
  },

  // ===================== TANGGA DENKO & TRIPLE S =====================
  {
    ...base,
    name: 'Denko Single Telescopic Ladder',
    brand: 'Denko',
    category: 'tangga',
    subCategory: 'Single Telescopic',
    material: 'Aluminium',
    certification: LADDER_CERT,
    description:
      'Tangga teleskopik lurus Denko dengan tebal 1,3–1,5 mm dan jarak anak tangga 30 cm. Ringkas, kuat, dan mudah dibawa.',
    variants: [
      v('TLA9', '9 Steps (2,6 M)', '76 x 47 x 8 cm', '6,5 Kg', 96),
      v('TLA11', '11 Steps (3,2 M)', '81,5 x 48 x 9 cm', '8,6 Kg', 39),
      v('TLA13', '13 Steps (3,8 M)', '88 x 48 x 9 cm', '10,2 Kg', 168),
      v('TLA15', '15 Steps (4,4 M)', '94 x 49 x 9,5 cm', '11,8 Kg', 181),
      v('TLA16', '15 Steps (5,1 M)', '94 x 49 x 9,5 cm', '12,8 Kg', 37),
      v('TLA17', '16 Steps (5,6 M)', '106 x 49 x 10 cm', '14,5 Kg', 216),
      v('TLA18', '16 Steps (6,2 M)', '106 x 50 x 10 cm', '15,4 Kg', 114),
    ],
  },
  {
    ...base,
    name: 'Denko Multipurpose Telescopic Ladder',
    brand: 'Denko',
    category: 'tangga',
    subCategory: 'Multipurpose Telescopic',
    material: 'Aluminium',
    certification: LADDER_CERT,
    description:
      'Tangga teleskopik lipat serbaguna Denko dengan slide latch dan stabilizer bar anti-slip.',
    variants: [
      v('TLB6', '2 x 6 Steps (3,8 M)', '92 x 47 x 35 cm', '10,5 Kg', 165),
      v('TLB7', '2 x 7 Steps (4,4 M)', '120 x 47 x 35 cm', '12 Kg', 144),
      v('TLB8', '2 x 8 Steps (5,0 M)', '148 x 47 x 35 cm', '13,3 Kg', 102),
      v('TLB9', '2 x 9 Steps (5,6 M)', '179 x 26 x 35 cm', '16,4 Kg', 130),
      v('TLB10', '2 x 10 Steps (6,4 M)', '207 x 26 x 35 cm', '18,6 Kg', 89),
      v('TLB11', '2 x 10 Steps (8,2 M)', '235 x 26 x 35 cm', '20,8 Kg', 136),
      v('TLB12', '2 x 11 Steps (9,0 M)', '245 x 26 x 35 cm', '22,5 Kg', 131),
    ],
  },
  {
    ...base,
    name: 'Denko Multipurpose Ladder (Big Hinge)',
    brand: 'Denko',
    category: 'tangga',
    subCategory: 'Multipurpose',
    material: 'Aluminium',
    certification: LADDER_CERT,
    description:
      'Tangga lipat serbaguna 4 bagian yang dapat dibentuk tangga A, lurus, hingga platform kerja. Big hinge untuk seri MAL 4X6 ke atas.',
    isFeatured: true,
    variants: [
      v('MAL4X3', '4 x 3 Steps (3,5 M)', '92 x 47 x 35 cm', '10,5 Kg', 89),
      v('MAL4X4', '4 x 4 Steps (4,6 M)', '120 x 47 x 35 cm', '12 Kg', 86),
      v('MAL4X5', '4 x 5 Steps (5,75 M)', '148 x 47 x 35 cm', '13,3 Kg', 200),
      v('MAL4X6', '4 x 6 Steps (6,9 M)', '179 x 26 x 35 cm', '16,4 Kg', 109),
      v('MAL4X7', '4 x 7 Steps (8,0 M)', '207 x 26 x 35 cm', '18,6 Kg', 222),
      v('MAL4X8', '4 x 8 Steps (9,15 M)', '235 x 26 x 35 cm', '20,8 Kg', 210),
    ],
  },
  {
    ...base,
    name: 'Denko Fibreglass Ladder (Anti Listrik 35KV)',
    brand: 'Denko',
    category: 'tangga',
    subCategory: 'Fibreglass 35KV',
    material: 'Fibreglass + Aluminium',
    certification: FIBRE_CERT,
    description:
      'Tangga fiberglass Denko tahan arus listrik hingga 35KV dengan pengait (hook) & kaki pengaman anti-selip. Ideal untuk teknisi listrik & PLN.',
    isFeatured: true,
    variants: [
      v('FEL 108', 'Step 1 x 8 Steps (2,4 M)', '240 x 45 x 15 cm', '11 Kg', 50),
      v('FEL 110', 'Step 1 x 10 Steps (3,0 M)', '300 x 45 x 15 cm', '13,5 Kg', 47),
      v('FEL 2X12', 'Extension 2 x 12 Steps (6,8 M)', '415 x 45 x 15 cm', '20,56 Kg', 129),
      v('FEL 2X16', 'Extension 2 x 16 Steps (9,6 M)', '535 x 45 x 15 cm', '26,80 Kg', 94),
      v('FEL 2X20', 'Extension 2 x 20 Steps (12 M)', '650 x 45 x 15 cm', '29,50 Kg', 123),
    ],
  },
  {
    ...base,
    name: 'Triple S Telescopic Ladder',
    brand: 'Triple S',
    category: 'tangga',
    subCategory: 'Single & Multipurpose Telescopic',
    material: 'Aluminium',
    certification: LADDER_CERT,
    description:
      'Tangga teleskopik aluminium merek Triple S tersedia dalam tipe single lurus dan multipurpose lipat.',
    variants: [
      v('TS1038', 'Single 10 Steps (3,9 M)', '88 x 48 x 9 cm', '10,5 Kg', 107),
      v('TS1043', 'Single 11 Steps (4,3 M)', '93 x 48 x 9 cm', '11,8 Kg', 52),
      v('TS1051', 'Single 13 Steps (5,1 M)', '102 x 49 x 9,5 cm', '13,8 Kg', 149),
      v('TS1055', 'Single 14 Steps (5,5 M)', '106 x 49 x 10 cm', '15,1 Kg', 90),
      v('TS2050', 'Multipurpose 2 x 6 Steps (5,0 M)', '96 x 48 x 18 cm', '16 Kg', 40),
      v('TS2065', 'Multipurpose 2 x 8 Steps (6,4 M)', '105 x 49 x 19 cm', '21 Kg', 95),
      v('TS2081', 'Multipurpose 2 x 10 Steps (8,1 M)', '114 x 50 x 20 cm', '25,5 Kg', 146),
    ],
  },
]

export const BROCHURE_PRODUCTS: ProductInput[] = [
  ...DUSTBIN_BROCHURE_PRODUCTS,
  ...LADDER_BROCHURE_PRODUCTS,
]
