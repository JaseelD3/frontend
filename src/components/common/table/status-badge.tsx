import { cn } from "@/lib/utils"
import { Badge } from "../ui/badge"
import { StatusType } from "./data-table"

export function StatusBadge({ status }: { status: StatusType }) {
  const styles: Record<StatusType, string> = {
    Completed: "bg-emerald-100 text-emerald-700",
    "In Progress": "bg-violet-100 text-violet-700",
    Active: "bg-blue-100 text-blue-700",
  }

  return (
    <Badge
      variant="secondary"
      className={cn(
        "rounded-full px-3 py-1 text-xs font-medium",
        styles[status]
      )}
    >
      {status}
    </Badge>
  )
}
