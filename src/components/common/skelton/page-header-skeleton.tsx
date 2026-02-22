import { Skeleton } from "@/components/ui/skeleton"

/**
 * Page Header Skeleton
 * Used for PageTitle + CreateButton loading state
 */
export function PageHeaderSkeleton() {
  return (
    <div className="flex justify-between items-start w-full">
      {/* Title + description */}
      <div className="flex flex-col gap-2">
        <Skeleton className="h-5 w-40" />
        <Skeleton className="h-4 w-72" />
      </div>

      {/* Create button */}
      <Skeleton className="h-9 w-40 rounded-md" />
    </div>
  )
}