// src/shared/api/queryClient.ts
import { QueryClient } from "@tanstack/react-query"
import type { AxiosError } from "axios"

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: (count, error) => {
        const status = (error as AxiosError).response?.status
        if (status === 401 || status === 403) return false
        return count < 3
      },
    },
  },
})
