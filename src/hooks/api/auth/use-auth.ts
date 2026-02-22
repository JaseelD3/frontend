import { useQuery, useMutation } from '@tanstack/react-query'
import type {
  UserProfileResponse,
  LoginRequest,
  AuthResponse,
} from '@/types/user'
import { getCurrentUser, login } from '@/api/auth'
import { useEffect } from 'react'
import { queryKeys } from '@/api/queryKeys'



const ME_QUERY_KEY = queryKeys.auth.users.me
const ME_RETRY_COUNT = 3
const ME_RETRY_DELAY_MS = 1000

export function useUserProfileQuery(enabled: boolean = true) {
  const query = useQuery<UserProfileResponse, Error>({
    queryKey: ME_QUERY_KEY,
    queryFn: getCurrentUser,
    enabled,
    retry: ME_RETRY_COUNT,
    retryDelay: ME_RETRY_DELAY_MS,
    staleTime: 5 * 60 * 1000,
    gcTime: 10 * 60 * 1000,
    refetchOnWindowFocus: true,
  })

  // auto logout function
  // After all retries exhausted, logout so the user can sign in again or see login page.
  useEffect(() => {
    if (query.isError && !query.isFetching && enabled) {
      window.dispatchEvent(new CustomEvent('auth:logout'))
    }
  }, [query.isError, query.isFetching, enabled])

  return {
    me: query.data?.data ?? null,
    isLoading: query.isLoading,
    isError: query.isError,
    error: query.error,
    refetch: query.refetch,
    isSuccess: query.isSuccess,
  }
}

export { ME_QUERY_KEY }


export function useCurrentUser(enabled: boolean = false) {
  const query = useQuery<UserProfileResponse>({
    queryKey: ['currentUser'],
    queryFn: () => getCurrentUser(),
    enabled, // Only run when explicitly enabled
    staleTime: 5 * 60 * 1000, // 5 minutes
    retry: (failureCount, error: any) => {
      if (
        error.response?.status === 401 &&
        error.response?.data?.message === 'Invalid token'
      )
        return false
      return failureCount < 3
    },
    retryDelay: (attemptIndex) => Math.min(1000 * 2 ** attemptIndex, 30000),
    refetchOnWindowFocus: false,
    gcTime: 10 * 60 * 1000, // 10 minutes
  })

  return {
    user: query.data?.data || null,
    isLoading: query.isLoading,
    isError: query.isError,
    error: query.error,
    refetch: query.refetch,
    isSuccess: query.isSuccess,
  }
}

export function useLogin() {
  return useMutation<AuthResponse, Error, LoginRequest>({
    mutationFn: (data: LoginRequest) => login(data),
  })
}
