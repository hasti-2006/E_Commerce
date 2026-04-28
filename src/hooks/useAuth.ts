import { useUIStore } from '@/store/uiStore'
import { authStore } from '@/lib/authStore'

// When your backend is ready, swap authStore.login / authStore.register with:
//   api.post<User>('/api/auth/login', payload)
//   api.post<User>('/api/auth/register', payload)

export const useAuth = () => {
  const { user, setUser, logout } = useUIStore()

  /**
   * Attempts login. Returns null on success.
   * Returns an error message string if credentials are wrong.
   */
  const login = (email: string, password: string): string | null => {
    try {
      const userData = authStore.login(email, password)
      setUser(userData)
      localStorage.setItem('fashion_token', userData.token)
      return null
    } catch (err) {
      return err instanceof Error ? err.message : 'Login failed.'
    }
  }

  /**
   * Attempts registration. Returns null on success.
   * Returns an error message string if registration fails.
   */
  const register = (name: string, email: string, password: string): string | null => {
    try {
      const userData = authStore.register(name, email, password)
      setUser(userData)
      localStorage.setItem('fashion_token', userData.token)
      return null
    } catch (err) {
      return err instanceof Error ? err.message : 'Registration failed.'
    }
  }

  const signOut = () => {
    logout()
    localStorage.removeItem('fashion_token')
  }

  return { user, login, register, logout: signOut }
}