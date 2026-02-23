import { useInfiniteQuery, useMutation, useQuery, useQueryClient } from "@tanstack/react-query"
import { organizationService } from "@/api/organization"
import type {
  CreateOrganizationPayload,
  CreateOrganizationResponse,
  GetOrganizationDetailsResponse,
  GetOrganizationsResponse,
  OrganizationDetails,
  OrganizationList,
  OrganizationUser,
  OrganizationUsersResponse,
  UpdateOrganizationPayload,
  UpdateOrganizationResponse,
} from "@/types/organization"
import { queryKeys } from "@/api/queryKeys"

const PAGE_SIZE = 20

export function useGetOrganizationInfinite(enabled: boolean = true) {
  const query = useInfiniteQuery<GetOrganizationsResponse>({
    queryKey: queryKeys.organizations.infinite,  
    queryFn: ({ pageParam = 1 }) =>
      organizationService.getOrganization({
        page: pageParam as number,
        limit: PAGE_SIZE,
      }),
    initialPageParam: 1,
    getNextPageParam: (lastPage) =>
      lastPage?.hasMore ? lastPage.page + 1 : undefined,
    enabled,
  })

  /** ✅ SAFE DATA */
  const organizations =
    query.data?.pages
      ?.flatMap((p) => p?.organizations ?? [])
      ?.filter((o): o is OrganizationList => !!o && !!o.id) ?? []

  const total = query.data?.pages?.[0]?.total ?? 0

  return {
    organizations,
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

export function useCreateOrganization() {
  const queryClient = useQueryClient()

  const mutation = useMutation<
    CreateOrganizationResponse,
    Error,
    CreateOrganizationPayload
  >({
    mutationFn: organizationService.createOrganization,

    onSuccess: async () => {
      // Refresh organization table immediately
      await queryClient.invalidateQueries({
        queryKey: queryKeys.organizations.infinite,
      })

      await queryClient.refetchQueries({
        queryKey: queryKeys.organizations.infinite,
      })
    },
  })

  return {
    createOrganization: mutation.mutateAsync,
    isCreating: mutation.isPending,
    isError: mutation.isError,
    error: mutation.error,
    isSuccess: mutation.isSuccess,
  }
}

export function useGetOrganizationDetails(
  orgId: string,
  enabled: boolean = true
) {
  const query = useQuery<GetOrganizationDetailsResponse>({
    queryKey: queryKeys.organizations.byId(orgId),
    queryFn: () => organizationService.getOrganizationDetails(orgId),
    enabled: enabled && !!orgId,
    retry: 2,
    retryDelay: 1000,
  })

  const organization: OrganizationDetails | null =
    query.data?.data ?? null

  return {
    organization,
    isLoading: query.isLoading,
    isError: query.isError,
    error: query.error,
    refetch: query.refetch,
    isSuccess: query.isSuccess,
  }
}

export function useGetOrganizationUsersInfinite(
  orgId: string,
  enabled: boolean = true
) {
  const query = useInfiniteQuery<OrganizationUsersResponse>({
    queryKey: queryKeys.organizations.users(orgId),

    queryFn: ({ pageParam = 1 }) =>
      organizationService.getOrganizationUsers(orgId, {
        page: pageParam as number,
        limit: PAGE_SIZE,
      }),

    initialPageParam: 1,

    getNextPageParam: (lastPage) =>
      lastPage?.data?.hasMore
        ? lastPage.data.page + 1
        : undefined,

    enabled: enabled && !!orgId,
  })

  /** ✅ SAFE DATA (same pattern as organizations) */
  const users =
    query.data?.pages
      ?.flatMap((p) => p?.data?.users ?? [])
      ?.filter((u): u is OrganizationUser => !!u && !!u.id) ?? []

  const total = query.data?.pages?.[0]?.data?.total ?? 0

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
  }
}


export function useUpdateOrganization(orgId: string) {
  const queryClient = useQueryClient()

  const mutation = useMutation<
    UpdateOrganizationResponse,
    Error,
    UpdateOrganizationPayload
  >({
    mutationFn: (payload) =>
      organizationService.updateOrganization(orgId, payload),

    onSuccess: async () => {
      /**
       * Refresh org list + details
       * Same pattern as createOrganization
       */
      await queryClient.invalidateQueries({
        queryKey: queryKeys.organizations.infinite,
      })

      await queryClient.invalidateQueries({
        queryKey: queryKeys.organizations.byId(orgId),
      })
    },
  })

  return {
    updateOrganization: mutation.mutateAsync,
    isUpdating: mutation.isPending,
    isError: mutation.isError,
    error: mutation.error,
    isSuccess: mutation.isSuccess,
  }
}