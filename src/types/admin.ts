/**
 * Admin related types
 * Matches backend response structure
 */

export interface Admin {
  id: string
  full_name: string
  email: string
  role_id: string
  role: string
  status: 'ACTIVE' | 'INACTIVE'
  created_at: string
  modified_at: string
}

export interface AdminsResponse {
  data: {
    admins: Admin[]
    total: number
    page: number
    limit: number
    hasMore: boolean
  }
}

export interface CreateAdminRequest {
  email: string
  full_name: string
  password: string
}

/**
 * Create Admin Response
 */
export interface CreateAdminResponse {
  success: boolean
  message: string
  data: string   // created admin id
}