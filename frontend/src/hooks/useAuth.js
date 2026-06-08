import { useAuthStore } from '../context/store'
import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'

export const useAuth = () => {
  const { user, accessToken } = useAuthStore()
  return { user, isAuthenticated: !!accessToken }
}

export const useProtectedRoute = () => {
  const navigate = useNavigate()
  const { user, accessToken } = useAuthStore()

  useEffect(() => {
    if (!accessToken) {
      navigate('/login')
    }
  }, [accessToken, navigate])

  return { user, isAuthenticated: !!accessToken }
}
