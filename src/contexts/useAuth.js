import { useContext } from 'react'
import { AuthContext } from './auth-context.js'

export function useAuth() {
  const { token, setToken } = useContext(AuthContext)
  return { token, setToken }
}
