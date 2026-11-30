import { signInWithEmailAndPassword, signOut } from 'firebase/auth'
import { auth } from '../configs/firebase'

export const login = (email: string, password: string) => {
  if (!auth) return Promise.reject(new Error('Firebase belum dikonfigurasi'))
  return signInWithEmailAndPassword(auth, email, password)
}

export const logout = () => {
  if (!auth) return Promise.resolve()
  return signOut(auth)
}
