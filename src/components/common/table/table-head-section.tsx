import { TableHead, TableRow } from "@/components/ui/table"
import { Checkbox } from "@/components/ui/checkbox"
import { Button } from "@/components/ui/button"
// import { Check, X } from "lucide-react"
import { cn } from "@/lib/utils"
import { DataColumn, RowAction } from "./data-table"

interface Props<T> {
  columns: DataColumn<T>[]
  selectable: boolean
  selectedRows: string[]
  data: T[]
  toggleAll: () => void
  actions?: RowAction<T>[]
  isEditing: boolean
  onSave: () => void
  onCancel: () => void
}

export function TableHeadSection<T extends { id: string }>({
  columns,
  selectable,
  selectedRows,
  data,
  toggleAll,
  actions,
  isEditing,
  onSave,
  onCancel,
}: Props<T>) {
  return (
    <TableRow className="bg-muted h-8 sticky top-0 z-10">
      {selectable && (
        <TableHead className="w-[40px] h-8 px-2 py-1">
          <Checkbox
            checked={
              selectedRows.length === data.length && data.length > 0
            }
            onCheckedChange={toggleAll}
          />
        </TableHead>
      )}

      {columns.map((col, index) => (
        <TableHead
          key={String(col.key)}
          className={cn(
            "h-8 px-3 py-1 text-xs font-medium text-foreground",
            index !== 0 && "border-l"
          )}
        >
          {col.header}
        </TableHead>
      ))}

      {(actions && actions.length > 0) || isEditing ? (
        <TableHead className="w-[100px] border-l">
          {isEditing && (
            <div className="flex items-center gap-1 justify-center">
              <Button
                size="sm"
                variant="ghost"
                onClick={onSave}
                className="h-6 w-6 p-0 hover:bg-green-100"
              >
                {/* <Check className="h-3 w-3 text-green-600" /> */}save
              </Button>
              <Button
                size="sm"
                variant="ghost"
                onClick={onCancel}
                className="h-6 w-6 p-0 hover:bg-red-100"
              >
                {/* <X className="h-3 w-3 text-red-600" /> */}cancel
              </Button>
            </div>
          )}
        </TableHead>
      ) : null}
    </TableRow>
  )
}