import { useInfiniteQuery, useMutation, useQuery, useQueryClient } from "@tanstack/react-query"
import { organizationService } from "@/api/organization"
import type {
  CreateOrganizationPayload,
  CreateOrganizationResponse,
  GetOrganizationDetailsResponse,
  GetOrganizationsResponse,
  OrganizationDetails,
  OrganizationList,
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