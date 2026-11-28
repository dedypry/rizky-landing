import { useState, type FormEvent } from 'react'
import { Navigate } from 'react-router-dom'
import { Button } from '@heroui/react'
import { Lock, ShieldCheck } from 'lucide-react'
import { useAuth } from '../../providers/auth'
import { login } from '../../services/authService'
import { inputCls, labelCls } from '../../components/ui/form'

export default function LoginPage() {
  const { user, loading } = useAuth()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [submitting, setSubmitting] = useState(false)

  if (!loading && user) return <Navigate to="/admin" replace />

  const submit = async (e: FormEvent) => {
    e.preventDefault()
    setError('')
    setSubmitting(true)
    try {
      await login(email, password)
    } catch {
      setError('Email atau password salah.')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="relative isolate flex min-h-svh items-center justify-center overflow-hidden bg-navy-950 p-4">
      <div className="bg-grid absolute inset-0 -z-10" />
      <div className="absolute top-0 left-1/4 -z-10 size-96 rounded-full bg-brand/40 blur-3xl" />
      <form onSubmit={submit} className="w-full max-w-md rounded-3xl bg-white p-8 shadow-2xl">
        <div className="mb-6 flex flex-col items-center text-center">
          <span className="flex size-14 items-center justify-center rounded-2xl bg-brand text-white shadow-lg shadow-brand/30">
            <ShieldCheck className="size-7" />
          </span>
          <h1 className="mt-4 text-2xl font-extrabold text-slate-900">Masuk Admin</h1>
          <p className="text-sm text-slate-500">Kelola katalog & pengaturan toko</p>
        </div>

        <div className="space-y-4">
          <div>
            <label htmlFor="email" className={labelCls}>Email</label>
            <input id="email" type="email" required autoComplete="username" value={email} onChange={(e) => setEmail(e.target.value)} className={inputCls} />
          </div>
          <div>
            <label htmlFor="password" className={labelCls}>Password</label>
            <input id="password" type="password" required autoComplete="current-password" value={password} onChange={(e) => setPassword(e.target.value)} className={inputCls} />
          </div>
          {error && <p role="alert" className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">{error}</p>}
          <Button type="submit" variant="primary" size="lg" className="w-full" isDisabled={submitting}>
            <Lock className="size-4" /> {submitting ? 'Memproses…' : 'Masuk'}
          </Button>
        </div>
      </form>
    </div>
  )
}
