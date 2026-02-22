import {
  useInfiniteQuery,
  useMutation,
  useQueryClient,
} from '@tanstack/react-query'
import { queryKeys } from '@/api/queryKeys'
import { createAdmin, getAllAdmins } from '@/api/admins'
import type {
  AdminsResponse,
  CreateAdminRequest,
  CreateAdminResponse,
} from '@/types/admin'
import { otherConfig } from '@/config/others'

const ADMINS_RETRY_COUNT = 2
const ADMINS_RETRY_DELAY_MS = 1000

export function useGetAllAdminsInfinite(enabled: boolean = true) {
  const query = useInfiniteQuery<AdminsResponse, Error>({
    queryKey: [...queryKeys.auth.admins.list, 'infinite'],
    queryFn: ({ pageParam = 1 }) =>
      getAllAdmins({
        page: pageParam as number,
        limit: otherConfig.LIMIT,
      }),
    initialPageParam: 1,
    getNextPageParam: (lastPage) => {
      const { page, hasMore } = lastPage.data
      return hasMore ? page + 1 : undefined
    },
    enabled,
    retry: ADMINS_RETRY_COUNT,
    retryDelay: ADMINS_RETRY_DELAY_MS,
    staleTime: 2 * 60 * 1000,
    gcTime: 5 * 60 * 1000,
    refetchOnWindowFocus: false,
  })

  const admins = query.data?.pages.flatMap((page) => page.data.admins) ?? []

  const total = query.data?.pages[0]?.data.total ?? 0

  return {
    admins,
    total,
    isLoading: query.isLoading,
    isFetchingNextPage: query.isFetchingNextPage,
    isError: query.isError,
    error: query.error,
    hasNextPage: query.hasNextPage,
    fetchNextPage: query.fetchNextPage,
    isSuccess: query.isSuccess,
  }
}

export function useCreateAdmin() {
  const queryClient = useQueryClient()

  const mutation = useMutation<CreateAdminResponse, Error, CreateAdminRequest>({
    mutationFn: createAdmin,

    onSuccess: () => {
      // Refresh admins list
      queryClient.invalidateQueries({
        queryKey: queryKeys.auth.admins.list,
      })
    },
  })

  return {
    createAdmin: mutation.mutateAsync,
    isCreating: mutation.isPending,
    isError: mutation.isError,
    error: mutation.error,
    isSuccess: mutation.isSuccess,
    reset: mutation.reset,
  }
}
