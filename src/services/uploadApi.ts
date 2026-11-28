const UPLOAD_API_BASE =
  (import.meta.env.VITE_UPLOAD_API_URL as string | undefined)?.replace(/\/$/, '') ||
  'https://upload-navy.vercel.app'

export async function postUpload(endpoint: '/upload/image' | '/upload/file', file: File, fallbackError: string) {
  const body = new FormData()
  body.append('file', file)

  const res = await fetch(`${UPLOAD_API_BASE}${endpoint}`, {
    method: 'POST',
    body,
  })

  const data = (await res.json().catch(() => ({}))) as { url?: string; error?: string }

  if (!res.ok) {
    throw new Error(data.error || fallbackError)
  }
  if (!data.url) {
    throw new Error(`${fallbackError}: URL tidak ditemukan dalam respon`)
  }

  return data.url
}
