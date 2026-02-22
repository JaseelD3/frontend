/**
 * User types matching backend auth.users and API SuccessResponse.data
 */

export interface UserResponse {
  id: string
  auth_uid: string
  name: string | null
  email: string | null
  profile_url: string | null
  preferences: Record<string, unknown> | null
  is_active: boolean
  is_superadmin: boolean
  created_at: string
  updated_at: string | null
}
export interface UserProfileResponse {
    success: boolean,
    message: string,
    data: User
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

export interface AuthState {
  user: User | null
  accessToken: string | null
  isAuthenticated: boolean
  isLoading: boolean
  setUser: (user: User | null) => void
  setAccessToken: (token: string | null) => void
  getAccessToken: () => string | null
  setLoading: (loading: boolean) => void
  reset: () => void
}

export interface SuccessResponse {
  success: boolean
  message?: string
}

// src/shared/types/user.ts
export interface User {
  id: string
  email: string
  full_name: string
  avatar: string
  phone: string
  language: string
  status: string
  created_at: string
  modified_at: string
}

export interface UsersResponse {
  success: boolean
  message: string
  data: {
    users: User[]
    total: number
    page: number
    limit: number
    hasMore: boolean
  }
}


export interface CreateUserRequest {
  email: string
  password: string
  full_name: string
  phone?: string
}

export interface CreateUserResponse {
  success: boolean
  message: string
}


/**
 * Update User Status
 */

export type UserStatus = "ACTIVE" | "INACTIVE"

export interface UpdateUserStatusRequest {
  user_id: string
  status: UserStatus
}

export interface UpdateUserStatusResponse {
  success: boolean
  message: string
}