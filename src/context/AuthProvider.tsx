import { useQueryClient } from '@tanstack/react-query'
import { useCallback, useEffect, useMemo, useState, type ReactNode } from 'react'
import { authApi } from '../api/auth'
import type { User } from '../types'
import { authStorage } from '../utils/storage'
import { AuthContext, type AuthContextValue } from './authContext'

export function AuthProvider({ children }: { children: ReactNode }) {
  const queryClient = useQueryClient()
  const [token, setToken] = useState<string | null>(() => authStorage.getToken())
  const [user, setUser] = useState<User | null>(() => authStorage.getUser())

  // Refresh the cached profile on start-up (role/name could have changed).
  useEffect(() => {
    if (!token) return
    let cancelled = false
    authApi
      .me()
      .then((fresh) => {
        if (cancelled) return
        setUser(fresh)
        authStorage.saveUser(fresh)
      })
      .catch(() => {
        /* 401 is handled globally by the axios interceptor */
      })
    return () => {
      cancelled = true
    }
  }, [token])

  const login = useCallback(async (username: string, password: string) => {
    const response = await authApi.login({ username, password })
    authStorage.save(response.access_token, response.user)
    setToken(response.access_token)
    setUser(response.user)
    return response.user
  }, [])

  const logout = useCallback(() => {
    authStorage.clear()
    setToken(null)
    setUser(null)
    queryClient.clear()
  }, [queryClient])

  const value = useMemo<AuthContextValue>(
    () => ({
      user,
      token,
      isAuthenticated: Boolean(token && user),
      isAdmin: user?.role === 'admin',
      login,
      logout,
    }),
    [user, token, login, logout],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
