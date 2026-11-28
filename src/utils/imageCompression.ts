/**
 * Resize (sisi terpanjang <= maxSize) lalu kompres ke format WebP di browser
 * sebelum diunggah ke Cloudinary.
 */
export async function compressToWebp(
  file: File,
  maxSize = 1200,
  quality = 0.8,
): Promise<File> {
  const bitmap = await createImageBitmap(file)
  const scale = Math.min(1, maxSize / Math.max(bitmap.width, bitmap.height))
  const width = Math.round(bitmap.width * scale)
  const height = Math.round(bitmap.height * scale)

  const canvas = document.createElement('canvas')
  canvas.width = width
  canvas.height = height
  const ctx = canvas.getContext('2d')
  if (!ctx) throw new Error('Canvas tidak didukung browser ini')
  ctx.drawImage(bitmap, 0, 0, width, height)
  bitmap.close()

  const blob = await new Promise<Blob | null>((resolve) =>
    canvas.toBlob(resolve, 'image/webp', quality),
  )
  if (!blob) throw new Error('Gagal mengompres gambar ke WebP')

  const baseName = file.name.replace(/\.[^.]+$/, '') || 'gambar'
  return new File([blob], `${baseName}.webp`, { type: 'image/webp' })
}
