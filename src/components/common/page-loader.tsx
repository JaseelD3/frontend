import { cn } from "@/lib/utils"
import { HugeiconsIcon } from "@hugeicons/react"
import { Loading03Icon } from "@hugeicons/core-free-icons"

interface PageLoaderProps {
  text?: string
  className?: string
}

/**
 * ERP Page Loader
 * Used when table/page has no data yet.
 */
export function PageLoader({
  text = "Loading data...",
  className,
}: PageLoaderProps) {
  return (
    <div
      className={cn(
        "flex flex-col items-center justify-center h-full min-h-[300px] gap-3 text-muted-foreground",
        className
      )}
    >
      <HugeiconsIcon
        icon={Loading03Icon}
        className="w-10 h-10 animate-spin text-amber-500"
      />

      <p className="text-sm">{text}</p>
    </div>
  )
}