
import apiClient from '@/api/client'
import { API_ENDPOINTS } from '@/api/endpoints'
import type { AdminsResponse, CreateAdminRequest, CreateAdminResponse } from '@/types/admin'

interface GetAdminsParams {
  page?: number
  limit?: number
  search?: string
}

export async function getAllAdmins(params: GetAdminsParams = {}) {
  const { data } = await apiClient.get<AdminsResponse>(
    API_ENDPOINTS.ADMIN.LIST,
    { params }
  )

  return data
}

export async function createAdmin(
  payload: CreateAdminRequest
): Promise<CreateAdminResponse> {
  const { data } = await apiClient.post<CreateAdminResponse>(
    API_ENDPOINTS.ADMIN.CREATE,   
    payload
  )
  return data
}