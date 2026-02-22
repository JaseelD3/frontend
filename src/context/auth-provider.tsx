import { useAuthStore } from '@/store/auth-store'
import { useNavigate } from '@tanstack/react-router'
import { useEffect, ReactNode } from 'react'
import { useCurrentUser } from '@/hooks/api/auth/use-auth'
import apiClient from '@/api/client'

interface AuthProviderProps {
  children: ReactNode
}

export function AuthProvider({ children }: AuthProviderProps) {
  const navigate = useNavigate()

  const { isLoading, user, setUser, setLoading, reset } = useAuthStore()
  const { refetch: fetchCurrentUser } = useCurrentUser(false)

  const fetchUser = async () => {
    try {
      const res = await fetchCurrentUser()

      if (res.isSuccess && res.data?.data) {
        setUser(res.data.data)
      } else {
        setLoading(false)
        navigate({ to: '/auth/login' })
      }
    } catch (error) {
      console.error('Error fetching user:', error)
      setLoading(false)
      navigate({ to: '/auth/login' })
    }
  }

  const handleLogout = async () => {
    try {
      await apiClient.post('/auth/logout')
    } catch {
      console.log('Backend logout failed or session already expired')
    }

    reset()
    setLoading(false)

    navigate({ to: '/auth/login' })
  }

  useEffect(() => {
    fetchUser()

    window.addEventListener('auth:logout', handleLogout)

    return () => {
      window.removeEventListener('auth:logout', handleLogout)
    }
  }, [])

  if (isLoading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen">
        <span className="ml-2 mt-2">Checking Credentials...</span>
      </div>
    )
  }

  // ✅ Show app only if user exists
  if (user) return <>{children}</>

  return null
}
