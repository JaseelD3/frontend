/**
 * Auth Types
 * Matches backend /admin/me response exactly
 */

export interface AuthUser {
  email: string
  full_name: string
  avatar: string | null
  phone: string | null
  language: string
  is_2fa_enabled: boolean
  two_factor_method: string | null
  status: 'ACTIVE' | 'INACTIVE'
  user_metadata: Record<string, unknown>
  user_preferences: Record<string, unknown>
}

export interface UserProfileResponse {
  success: boolean
  message: string
  data: AuthUser
}

export interface LoginRequest {
  email: string
  password: string
}

export interface AuthResponse {
  success: boolean
  message: string
  data: string
}

export interface LogoutResponse {
  success: boolean
  message: string
  data: string
}

/**
 * Zustand Auth Store State
 */
export interface AuthState {
  user: AuthUser | null
  accessToken: string | null
  isAuthenticated: boolean
  isLoading: boolean
  setUser: (user: AuthUser | null) => void
  setAccessToken: (token: string | null) => void
  getAccessToken: () => string | null
  setLoading: (loading: boolean) => void
  reset: () => void
}

export interface SuccessResponse {
  success: boolean
  message?: string
}