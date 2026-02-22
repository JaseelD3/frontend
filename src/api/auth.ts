import apiClient from './client'
import { API_ENDPOINTS } from './endpoints'
import type { LoginRequest, AuthResponse, LogoutResponse } from '@/types/auth'
import type { UserProfileResponse } from '@/types/user'

// LOGIN
export const login = async (
  loginRequest: LoginRequest
): Promise<AuthResponse> => {
  const response = await apiClient.post<AuthResponse>(
    API_ENDPOINTS.AUTH.LOGIN,
    loginRequest
  )

  console.log("login response:", response.data)
  return response.data
}

// GET CURRENT USER
export const getCurrentUser = async (): Promise<UserProfileResponse> => {
  try {
    const response = await apiClient.get<UserProfileResponse>(
      API_ENDPOINTS.USER.ME
    )

    console.log("me response:", response.data)
    return response.data
  } catch (error) {
    console.error("getCurrentUser error:", error)
    throw error   // important for React Query retry & error handling
  }
}


export const logout = async (): Promise<LogoutResponse> => {
  try {
    const response = await apiClient.post<LogoutResponse>(
      API_ENDPOINTS.AUTH.LOGOUT
    )

    console.log('logout response:', response.data)

    return response.data
  } catch (error) {
    console.error('logout error:', error)
    throw error
  }
}