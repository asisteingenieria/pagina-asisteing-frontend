import { createContext, useContext, useState } from 'react'

const AuthContext = createContext(null)

export function AdminAuthProvider({ children }) {
  const [token, setToken] = useState(() => localStorage.getItem('admin_token'))
  const [usuario, setUsuario] = useState(() => localStorage.getItem('admin_user'))

  const login = (tkn, usr) => {
    localStorage.setItem('admin_token', tkn)
    localStorage.setItem('admin_user', usr)
    setToken(tkn)
    setUsuario(usr)
  }

  const logout = () => {
    localStorage.removeItem('admin_token')
    localStorage.removeItem('admin_user')
    setToken(null)
    setUsuario(null)
  }

  return (
    <AuthContext.Provider value={{ token, usuario, login, logout, isAuth: !!token }}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAdminAuth = () => useContext(AuthContext)
