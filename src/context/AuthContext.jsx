import { createContext, useContext, useState, useEffect } from "react"

const AuthContext = createContext()

export function AuthProvider({ children }) {
  const [showLoginPrompt, setShowLoginPrompt] = useState(false)

  const openLoginPrompt = () => setShowLoginPrompt(true)
  const closeLoginPrompt = () => setShowLoginPrompt(false)
  const [token, setToken] = useState(localStorage.getItem("token"))

  const login = (newToken) => {
    localStorage.setItem("token", newToken)
    setToken(newToken)
  }

  const logout = () => {
    localStorage.removeItem("token")
    setToken(null)
  }

  const isLoggedIn = !!token

  return (
    <AuthContext.Provider value={{ token, login, logout, isLoggedIn, showLoginPrompt, openLoginPrompt, closeLoginPrompt}}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  return useContext(AuthContext)
}
