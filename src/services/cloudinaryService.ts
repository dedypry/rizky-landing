import { postUpload } from './uploadApi'

/** Upload gambar produk via API upload-navy.vercel.app (kompresi sharp ke WebP + Cloudinary) */
export async function uploadProductImage(file: File): Promise<string> {
  return postUpload('/upload/image', file, 'Upload gambar gagal')
}
