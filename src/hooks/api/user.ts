/**
 * Hook to fetch current user profile from backend (GET /api/v1/auth/users/me).
 * Uses React Query with 3 retries; on final failure dispatches auth:logout so the user is signed out.
 * See architecture.md: API Integration Patterns, React Query Hook Pattern.
 */

import { useEffect } from 'react'
import { keepPreviousData, useInfiniteQuery, useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { queryKeys } from '@/api/queryKeys'
import { getCurrentUser } from '@/api/auth'
import type { CreateUserRequest, UpdateUserStatusRequest, UserProfileResponse, UsersResponse } from '@/types/user'
import { createUser, getAllUsers, updateUserStatus } from '@/api/users'
import { otherConfig } from '@/config/others'


const ME_QUERY_KEY = queryKeys.auth.users.me
const ME_RETRY_COUNT = 3
const ME_RETRY_DELAY_MS = 1000


export function useCreateUser() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (payload: CreateUserRequest) =>
      createUser(payload),

    onSuccess: () => {
      // refresh users list
      queryClient.invalidateQueries({
        queryKey: queryKeys.auth.users.list,
      })
    },
  })
}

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


const USERS_RETRY_COUNT = 2
const USERS_RETRY_DELAY_MS = 1000

interface UseGetAllUsersProps {
  page?: number
  limit?: number
  search?: string
  enabled?: boolean
}
export function useGetAllUsersInfinite(enabled: boolean = true) {
  const query = useInfiniteQuery<UsersResponse, Error>({
    queryKey: [...queryKeys.auth.users.list, 'infinite'],
    queryFn: ({ pageParam = 1 }) =>
      getAllUsers({ page: pageParam as number, limit: otherConfig.LIMIT }),
    initialPageParam: 1,
    getNextPageParam: (lastPage) => {
      const { page, hasMore } = lastPage.data;
      return hasMore ? page + 1 : undefined;
    },
    enabled,
    retry: USERS_RETRY_COUNT,
    retryDelay: USERS_RETRY_DELAY_MS,
    staleTime: 2 * 60 * 1000,
    gcTime: 5 * 60 * 1000,
    refetchOnWindowFocus: false,
  });

  const users = query.data?.pages.flatMap((page) => page.data.users) ?? [];
  const total = query.data?.pages[0]?.data.total ?? 0;

  return {
    users,
    total,
    isLoading: query.isLoading,
    isFetchingNextPage: query.isFetchingNextPage,
    isError: query.isError,
    error: query.error,
    hasNextPage: query.hasNextPage,
    fetchNextPage: query.fetchNextPage,
    isSuccess: query.isSuccess,
  };
}
export { ME_QUERY_KEY }

export function useUpdateUserStatus() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: updateUserStatus,

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: queryKeys.auth.users.list,
      })
    },
  })
}

