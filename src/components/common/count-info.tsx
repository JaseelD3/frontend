import { Skeleton } from "@/components/ui/skeleton"

interface CountInfoProps {
  isLoading?: boolean
  current?: number
  total?: number
  className?: string
}

export function CountInfo({
  isLoading = false,
  current = 0,
  total = 0,
  className = "m-0 p-0",
}: CountInfoProps) {
  if (isLoading) {
    return (
      <div className={`flex justify-end ${className}`}>
        <Skeleton className="h-3 w-20" />
      </div>
    )
  }

  if (!total || total <= 0) return null

  return (
    <div className={`flex justify-end ${className}`}>
      <p className="text-xs text-muted-foreground">
        {current} of {total}
      </p>
    </div>
  )
}