import { TableCell, TableRow } from "@/components/ui/table"
import { Skeleton } from "@/components/ui/skeleton"
import { DataColumn } from "./data-table"

interface SkeletonRowProps<T> {
  columns: DataColumn<T>[]
  allowEdit?: boolean
  allowRowSelection?: boolean
}

/**
 * Reusable Table Skeleton Row
 * Used in DataTable loading state.
 */
export function SkeletonRow<T>({
  columns,
  allowEdit = false,
  allowRowSelection = false,
}: SkeletonRowProps<T>) {
  return (
    <TableRow className="border-b hover:bg-transparent">
      {/* Checkbox column */}
      {allowRowSelection && (
        <TableCell className="w-10 py-2 pl-3 pr-2">
          <Skeleton className="h-4 w-4 rounded-sm" />
        </TableCell>
      )}

      {/* Data columns */}
      {columns.map((col) => (
        <TableCell
          key={String(col.key)}
          className="py-2 px-3 border-l"
        >
          <Skeleton className="h-4 w-full rounded" />
        </TableCell>
      ))}

      {/* Action column */}
      {allowEdit && (
        <TableCell className="py-2 px-3 border-l">
          <Skeleton className="h-4 w-16 rounded" />
        </TableCell>
      )}
    </TableRow>
  )
}