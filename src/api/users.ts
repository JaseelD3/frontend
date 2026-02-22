// src/shared/api/user/user.service.ts
import { API_ENDPOINTS } from "@/api/endpoints"
import type { CreateUserRequest, CreateUserResponse, UpdateUserStatusRequest, UpdateUserStatusResponse, UsersResponse } from "@/types/user"
import apiClient from "./client"

interface GetUsersParams {
  page?: number
  limit?: number
  search?: string
}

export async function getAllUsers(params: GetUsersParams = {}) {
  const { data } = await apiClient.get<UsersResponse>(
    API_ENDPOINTS.USERS.LIST,
    { params }
  )

  return data
}

export async function createUser(payload: CreateUserRequest) {
  const { data } = await apiClient.post<CreateUserResponse>(
    API_ENDPOINTS.USERS.CREATE,   // POST /admin/users
    payload
  )

  return data
}

export async function updateUserStatus({
  user_id,
  status,
}: UpdateUserStatusRequest) {
  const { data } = await apiClient.put<UpdateUserStatusResponse>(
    API_ENDPOINTS.USERS.UPDATE(user_id),   // ✅ call function
    { status }
  )

  return data
}