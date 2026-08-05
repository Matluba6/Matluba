import { createContext, useContext, useState } from 'react'

const AuthContext = createContext(null)

const DEFAULT_USER = {
  name: 'Madina Yusupova',
  email: 'login@nova.uz',
  role: 'student',
  avatarSeed: 'Madina',
  level: 'Intermediate',
  streak: 12,
}

const ADMIN_USER = {
  name: 'Matluba Abduhamidova',
  email: 'matluba@nova.uz',
  role: 'admin',
  avatarSeed: 'Matluba',
  level: 'Administrator',
  streak: 0,
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('nova-user-role')
    return saved === 'admin' ? ADMIN_USER : DEFAULT_USER
  })

  const login = (role = 'student', overrides = null) => {
    const base = role === 'admin' ? ADMIN_USER : DEFAULT_USER
    const u = overrides ? { ...base, ...overrides, role } : base
    localStorage.setItem('nova-user-role', role)
    setUser(u)
    return u
  }

  const logout = () => {
    localStorage.removeItem('nova-user-role')
  }

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => useContext(AuthContext)
