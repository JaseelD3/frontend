import { useQuery } from "@tanstack/react-query";
import type { MetadataOrgCreateResponse } from "@/types/public";
import { publicService } from "@/api/public";

export function useMetadataOrgCreate(enabled: boolean = true) {
  const query = useQuery<MetadataOrgCreateResponse>({
    queryKey: ['metadataOrgCreate'],
    queryFn: () => publicService.getMetadataOrgCreate(),
    enabled, // Can be disabled when not needed
    staleTime: 10 * 60 * 1000, // 10 minutes - this data doesn't change often
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    retry: (failureCount, error: any) => {
      // Retry on network errors but not on client errors
      if (error.response?.status >= 400 && error.response?.status < 500) return false;
      return failureCount < 3;
    },
    retryDelay: (attemptIndex) => Math.min(1000 * 2 ** attemptIndex, 30000),
    refetchOnWindowFocus: false,
    gcTime: 15 * 60 * 1000, // 15 minutes - keep in cache longer since it's static data
  });

  return {
    data: query.data?.data || null,
    industries: query.data?.data?.industries || [],
    countries: query.data?.data?.countries || [],
    isLoading: query.isLoading,
    isError: query.isError,
    error: query.error,
    refetch: query.refetch,
    isSuccess: query.isSuccess,
  };
}
