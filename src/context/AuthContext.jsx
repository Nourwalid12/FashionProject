import { createContext, useContext, useEffect, useState } from 'react'
import { loginUser, registerUser } from '../api/auth.js'

const AuthContext = createContext()
const STORAGE_KEY = 'myn_user'
const TOKEN_KEY = 'myn_token'

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY)
      return stored ? JSON.parse(stored) : null
    } catch {
      return null
    }
  })

  useEffect(() => {
    if (user) localStorage.setItem(STORAGE_KEY, JSON.stringify(user))
    else localStorage.removeItem(STORAGE_KEY)
  }, [user])

  const login = async (email, password) => {
    if (!email || !password) throw new Error('Email and password required')
    const data = await loginUser({ email, password })
    localStorage.setItem(TOKEN_KEY, data.token)
    setUser(data.user)
    return data.user
  }

  const signup = async (name, email, password) => {
    if (!name || !email || !password) throw new Error('All fields required')
    const data = await registerUser({ name, email, password })
    localStorage.setItem(TOKEN_KEY, data.token)
    setUser(data.user)
    return data.user
  }

  const logout = () => {
    localStorage.removeItem(TOKEN_KEY)
    setUser(null)
  }

  return (
    <AuthContext.Provider value={{ user, login, signup, logout, isAuthed: !!user }}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => useContext(AuthContext)
