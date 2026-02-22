// table-body-section.tsx
import { TableCell, TableRow } from "@/components/ui/table"
import { Checkbox } from "@/components/ui/checkbox"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { DataColumn } from "./data-table"

import { DateEditableCell } from "./date-editable-cell"
import { TextEditableCell } from "./text-editable-cell"
import { SelectEditableCell } from "./select-editable-cell"

import { HugeiconsIcon } from "@hugeicons/react"
import {
    Cancel01Icon,
    Tick02Icon,
    ArrowDown01Icon,
} from "@hugeicons/core-free-icons"
import { formatDate } from "@/lib/date-formatter"

interface Props<T> {
    data: T[]
    columns: DataColumn<T>[]
    editingCell: { rowId: string; columnKey: keyof T } | null
    editValue: any
    allowEdit: boolean
    allowRowSelection: boolean
    selectedIds: Set<string>
    onCellClick: (
        rowId: string,
        columnKey: keyof T,
        currentValue: any,
        editable: boolean
    ) => void
    onEditValueChange: (value: any) => void
    onSave: () => void
    onCancel: () => void
    onKeyDown: (e: React.KeyboardEvent) => void
    onSelectRow: (rowId: string, checked: boolean) => void
    onRowClick?: (row: T) => void
}

export function TableBodySection<T extends { id: string }>({
    data,
    columns,
    editingCell,
    editValue,
    allowEdit,
    allowRowSelection,
    selectedIds,
    onCellClick,
    onEditValueChange,
    onSave,
    onCancel,
    onKeyDown,
    onSelectRow,
    onRowClick
}: Props<T>) {
    const isEditing = (rowId: string, columnKey: keyof T): boolean =>
        allowEdit &&
        editingCell?.rowId === rowId &&
        editingCell?.columnKey === columnKey

    const renderCell = (
        row: T,
        col: DataColumn<T>,
        cellIsEditing: boolean
    ) => {
        // ── READ MODE ─────────────────────────────────────────────────────────
        if (!cellIsEditing) {
            if (allowEdit && col.editable !== false && col.type === "select") {
                return (
                    <div className="flex items-center justify-between w-full">
                        <span className="truncate">
                            {col.render
                                ? col.render(row[col.key], row)
                                : (row[col.key] as React.ReactNode)}
                        </span>
                        <HugeiconsIcon
                            icon={ArrowDown01Icon}
                            className="w-4 h-4 text-muted-foreground opacity-70"
                        />
                    </div>
                )
            }

            const value = row[col.key]

            if (col.render) return col.render(value, row)

            if (col.type === "date") {
                return formatDate(value as any, "datetime")
            }

            if (value === null || value === undefined || value === "") {
                return <span className="text-muted-foreground">—</span>
            }

            return value as React.ReactNode
        }

        // ── EDIT MODE ─────────────────────────────────────────────────────────
        switch (col.type ?? "text") {
            case "select":
                return (
                    <SelectEditableCell
                        value={editValue}
                        onChange={onEditValueChange}
                        options={col.selectOptions ?? []}
                        onKeyDown={onKeyDown}
                    />
                )
            case "date":
                return (
                    <DateEditableCell
                        value={editValue}
                        onChange={onEditValueChange}
                    />
                )
            case "text":
            default:
                return (
                    <TextEditableCell
                        value={editValue}
                        onChange={onEditValueChange}
                        onKeyDown={onKeyDown}
                    />
                )
        }
    }

    return (
        <>
            {data.map((row) => {
                const isRowEditing = allowEdit && editingCell?.rowId === row.id
                const isRowSelected = allowRowSelection && selectedIds.has(row.id)

                return (
                    <TableRow
                        key={row.id}
                        data-selected={isRowSelected || undefined}
                        onClick={() => onRowClick?.(row)}   

                        className={cn(
                            "transition-colors border-b hover:bg-transparent",
                            isRowSelected && "bg-muted/40"  // subtle selected tint
                        )}
                    >
                        {/* ── Checkbox cell ─────────────────────────────── */}
                        {allowRowSelection && (
                            <TableCell
                                className="w-10 py-1 pl-3 pr-2"
                                // Prevent checkbox clicks from bubbling to row edit handler
                                onClick={(e) => e.stopPropagation()}
                            >
                                <div className="flex items-center min-h-[30px]">
                                    <Checkbox
                                        checked={isRowSelected}
                                        onCheckedChange={(checked) =>
                                            onSelectRow(row.id, checked === true)
                                        }
                                        aria-label={`Select row ${row.id}`}
                                    />
                                </div>
                            </TableCell>
                        )}

                        {/* ── Data cells ────────────────────────────────── */}
                        {columns.map((col, index) => {
                            const cellIsEditing = isEditing(row.id, col.key)
                            const isColumnEditable =
                                allowEdit && col.editable !== false

                            return (
                                <TableCell
                                    key={String(col.key)}
                                    onClick={
                                        isColumnEditable && !cellIsEditing
                                            ? () =>
                                                onCellClick(
                                                    row.id,
                                                    col.key,
                                                    row[col.key],
                                                    true
                                                )
                                            : undefined
                                    }
                                    className={cn(
                                        "min-h-[32px] py-1 text-xs transition-all",
                                        // First data column: only add left border when
                                        // checkbox column is present
                                        index === 0
                                            ? allowRowSelection
                                                ? "px-3 border-l"
                                                : "pl-3 pr-3"
                                            : "px-3 border-l",
                                        cellIsEditing &&
                                        "border-2 border-primary p-0 z-10",
                                        cellIsEditing &&
                                        (index !== 0 || allowRowSelection) &&
                                        "-ml-[1px]",
                                        isColumnEditable &&
                                        !cellIsEditing &&
                                        "cursor-pointer hover:bg-muted/50",
                                        !isColumnEditable && "cursor-default",
                                        col.className
                                    )}
                                >
                                    <div
                                        className={cn(
                                            "flex items-center min-h-[30px]",
                                            cellIsEditing && "min-h-[28px]"
                                        )}
                                    >
                                        {renderCell(row, col, cellIsEditing)}
                                    </div>
                                </TableCell>
                            )
                        })}

                        {/* ── Actions cell ──────────────────────────────── */}
                        {allowEdit && (
                            <TableCell className="min-h-[32px] py-1 px-2 border-l">
                                {isRowEditing ? (
                                    <div className="flex items-center gap-1 justify-center min-h-[30px]">
                                        <Button
                                            size="sm"
                                            variant="ghost"
                                            onClick={onSave}
                                            className="h-7 w-7 p-0 bg-green-500 hover:bg-green-400 hover:text-white"
                                        >
                                            <HugeiconsIcon icon={Tick02Icon} />
                                        </Button>
                                        <Button
                                            size="sm"
                                            variant="ghost"
                                            onClick={onCancel}
                                            className="h-7 w-7 p-0 bg-red-500 hover:bg-red-400 hover:text-white"
                                        >
                                            <HugeiconsIcon icon={Cancel01Icon} />
                                        </Button>
                                    </div>
                                ) : (
                                    <div className="min-h-[30px]" />
                                )}
                            </TableCell>
                        )}
                    </TableRow>
                )
            })}
        </>
    )
}