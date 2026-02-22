import { useQuery } from "@tanstack/react-query"
import { getTableViews } from "@/api/views"

export function useTableViews(tableName: string) {
  const query = useQuery({
    queryKey: ["tableViews", tableName],
    queryFn: () => getTableViews(tableName),
    staleTime: 5 * 60 * 1000,
  })

  return {
    columns: query.data ?? [],
    isLoading: query.isLoading,
    isError: query.isError,
  }
}