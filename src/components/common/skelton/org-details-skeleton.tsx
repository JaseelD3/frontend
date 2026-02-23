import { Skeleton } from "@/components/ui/skeleton";

// ─── Org Details Skeleton ─────────────────────────────────────────────────────

export function OrgDetailsSkeleton() {
  return (
    <div className="flex flex-col gap-3 animate-pulse">
      {/* Header skeleton */}
      <div className="border border-border bg-card p-6">
        <div className="flex items-center gap-4">
          <Skeleton className="h-14 w-14 rounded-none shrink-0" />
          <div className="space-y-2.5 flex-1">
            <Skeleton className="h-4 w-48 rounded-none" />
            <Skeleton className="h-3 w-32 rounded-none" />
            <Skeleton className="h-3 w-28 rounded-none" />
          </div>
        </div>
        <div className="flex gap-2 mt-5 pt-4 border-t border-border">
          {[72, 88, 80, 76].map((w, i) => (
            <Skeleton key={i} className="h-7 rounded-none" style={{ width: w }} />
          ))}
        </div>
      </div>

      {/* Tabs panel skeleton */}
      <div className="border border-border bg-card">
        {/* Tab bar */}
        <div className="flex border-b border-border bg-muted px-4 pt-0">
          {[72, 56, 72].map((w, i) => (
            <Skeleton key={i} className="h-9 mr-1 mt-0 rounded-none" style={{ width: w }} />
          ))}
        </div>
        {/* Rows */}
        <div className="p-5 space-y-0">
          {Array.from({ length: 5 }).map((_, i) => (
            <div
              key={i}
              className="flex items-center justify-between py-2.5 border-b border-border last:border-0"
            >
              <Skeleton className="h-3 w-28 rounded-none" />
              <Skeleton className="h-3 w-36 rounded-none" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
