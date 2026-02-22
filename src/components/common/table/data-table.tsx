// data-table.tsx
import { useRef, useEffect, useState } from "react"
import {
    Table,
    TableBody,
    TableHead,
    TableHeader,
    TableRow,
    TableCell,
} from "@/components/ui/table"
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area"
import { Checkbox } from "@/components/ui/checkbox"
import { Skeleton } from "@/components/ui/skeleton"
import { cn } from "@/lib/utils"
import { TableBodySection } from "./table-body-setion"
import { Loading03Icon } from "@hugeicons/core-free-icons"
import { HugeiconsIcon } from "@hugeicons/react"
import { SkeletonRow } from "./skelton-row"

export type CellType = "text" | "select" | "date"

export interface SelectOption {
    label: string
    value: string
}

export interface DataColumn<T> {
    key: keyof T
    header: string
    type?: CellType
    editable?: boolean
    selectOptions?: SelectOption[]
    className?: string
    render?: (value: any, row: T) => React.ReactNode
}

interface DataTableProps<T extends { id: string }> {
    data: T[]
    columns: DataColumn<T>[]
    onUpdateCell?: (rowId: string, columnKey: keyof T, newValue: any) => void
    className?: string
    allowEdit?: boolean
    allowRowSelection?: boolean
    onSelectionChange?: (selectedIds: Set<string>) => void
    isLoading?: boolean
    skeletonRows?: number
    onLoadMore?: () => void
    hasMore?: boolean
    isFetchingMore?: boolean,
onRowClick?: (row: T) => void,
    total?: number
    visibleRows?: number
}

const ROW_HEIGHT = 34
const HEADER_HEIGHT = 36
const DEFAULT_VISIBLE = 10

const SKELETON_WIDTH_POOLS = [
    ["55%", "70%", "60%", "45%", "65%", "50%", "40%", "75%"],
    ["72%", "50%", "80%", "60%", "45%", "68%", "55%", "62%"],
    ["48%", "65%", "55%", "75%", "58%", "42%", "70%", "50%"],
    ["80%", "45%", "68%", "52%", "72%", "60%", "48%", "65%"],
    ["60%", "75%", "42%", "65%", "50%", "78%", "55%", "45%"],
    ["65%", "52%", "72%", "48%", "62%", "55%", "70%", "58%"],
    ["42%", "68%", "58%", "70%", "45%", "65%", "52%", "72%"],
    ["70%", "58%", "48%", "62%", "75%", "52%", "65%", "45%"],
]


export function DataTable<T extends { id: string }>({
    data,
    columns,
    onUpdateCell,
    className,
    allowEdit = false,
    allowRowSelection = false,
    onSelectionChange,
    isLoading = false,
    skeletonRows = DEFAULT_VISIBLE,
    onLoadMore,
    hasMore = false,
    isFetchingMore = false,
    onRowClick,
    total,
    visibleRows = DEFAULT_VISIBLE,
}: DataTableProps<T>) {
    const containerHeight = HEADER_HEIGHT + ROW_HEIGHT * visibleRows + 5

    // Scrolling is only needed when there are more rows than the visible window,
    // or while loading (skeleton rows fill the full visibleRows height).
    const shouldScroll = isLoading || data.length > visibleRows

    // ── Sentinel ──────────────────────────────────────────────────────────────
    const sentinelRef = useRef<HTMLTableRowElement>(null)

    useEffect(() => {
        const sentinel = sentinelRef.current
        if (!sentinel || !onLoadMore) return
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting && hasMore && !isFetchingMore) {
                    onLoadMore()
                }
            },
            { threshold: 0.1 }
        )
        observer.observe(sentinel)
        return () => observer.disconnect()
    }, [hasMore, isFetchingMore, onLoadMore])

    // ── Edit state ────────────────────────────────────────────────────────────
    const [editingCell, setEditingCell] = useState<{ rowId: string; columnKey: keyof T } | null>(null)
    const [editValue, setEditValue] = useState<any>(null)

    // ── Selection state ───────────────────────────────────────────────────────
    const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set())
    const allSelected = data.length > 0 && data.every((r) => selectedIds.has(r.id))
    const someSelected = data.some((r) => selectedIds.has(r.id)) && !allSelected

    const handleSelectAll = (checked: boolean) => {
        const next = checked ? new Set(data.map((r) => r.id)) : new Set<string>()
        setSelectedIds(next)
        onSelectionChange?.(next)
    }

    const handleSelectRow = (rowId: string, checked: boolean) => {
        setSelectedIds((prev) => {
            const next = new Set(prev)
            checked ? next.add(rowId) : next.delete(rowId)
            onSelectionChange?.(next)
            return next
        })
    }

    // ── Edit handlers ─────────────────────────────────────────────────────────
    const handleCellClick = (rowId: string, columnKey: keyof T, currentValue: any, editable: boolean) => {
        if (!allowEdit || !editable) return
        setEditingCell({ rowId, columnKey })
        setEditValue(currentValue)
    }

    const handleSave = () => {
        if (editingCell && onUpdateCell) {
            onUpdateCell(editingCell.rowId, editingCell.columnKey, editValue)
        }
        setEditingCell(null)
        setEditValue(null)
    }

    const handleCancel = () => {
        setEditingCell(null)
        setEditValue(null)
    }

    const handleKeyDown = (e: React.KeyboardEvent) => {
        if (e.key === "Enter") { e.preventDefault(); handleSave() }
        else if (e.key === "Escape") { e.preventDefault(); handleCancel() }
    }

    const colSpan =
        columns.length + (allowRowSelection ? 1 : 0) + (allowEdit ? 1 : 0)

    const normalizedColumns = columns.map((col) => ({
        ...col,
        render: (value: any, row: T) => {
            const isEmpty = value === null || value === undefined || value === ""
            if (isEmpty) return <span className="text-muted-foreground">—</span>
            return col.render ? col.render(value, row) : value
        },
    }))

    const showFiller = !isLoading && data.length < visibleRows && !hasMore
    const fillerHeight = showFiller ? ROW_HEIGHT * (visibleRows - data.length) : 0
Array.from({ length: skeletonRows }).map((_, i) => (
  <SkeletonRow
    key={i}
    columns={columns}
    allowEdit={allowEdit}
    allowRowSelection={allowRowSelection}
  />
))
    // ── Shared table markup ───────────────────────────────────────────────────
    const tableContent = (
        <Table className="w-full table-auto [&>div[data-slot='table-container']]:overflow-x-visible m-0 p-0">
            <TableHeader className="sticky top-0 z-30">
                <TableRow className="bg-background border-b">
                    {allowRowSelection && (
                        <TableHead className="h-9 w-10 py-2 pl-3 pr-2 bg-muted/30">
                            {isLoading
                                ? <Skeleton className="h-4 w-4 rounded-sm" />
                                : (
                                    <Checkbox
                                        checked={allSelected}
                                        data-indeterminate={someSelected || undefined}
                                        onCheckedChange={(c) => handleSelectAll(c === true)}
                                        aria-label="Select all rows"
                                    />
                                )
                            }
                        </TableHead>
                    )}
                    {columns.map((col, index) => (
                        <TableHead
                            key={String(col.key)}
                            className={cn(
                                "h-9 py-2 text-xs font-semibold bg-muted/30 whitespace-nowrap",
                                index === 0 && !allowRowSelection ? "pl-3 pr-3" : "px-3",
                                (index !== 0 || allowRowSelection) && "border-l",
                                col.className
                            )}
                        >
                            {col.header}
                        </TableHead>
                    ))}
                    {allowEdit && (
                        <TableHead className="h-9 py-2 px-3 text-xs font-semibold bg-muted/30 border-l w-[100px] whitespace-nowrap">
                            Actions
                        </TableHead>
                    )}
                </TableRow>
            </TableHeader>

            <TableBody>
                {isLoading
                    ? Array.from({ length: skeletonRows }).map((_, i) => (
                        <SkeletonRow
                            key={i}
                            columns={columns}
                            allowEdit={allowEdit}
                            allowRowSelection={allowRowSelection}
                            widths={SKELETON_WIDTH_POOLS[i % SKELETON_WIDTH_POOLS.length]}
                        />
                    ))
                    : (
                        <TableBodySection
                            data={data}
                            columns={normalizedColumns}
                            editingCell={editingCell}
                            editValue={editValue}
                            allowEdit={allowEdit}
                            allowRowSelection={allowRowSelection}
                            selectedIds={selectedIds}
                            onCellClick={handleCellClick}
                            onEditValueChange={setEditValue}
                            onSave={handleSave}
                            onCancel={handleCancel}
                            onKeyDown={handleKeyDown}
                            onSelectRow={handleSelectRow}
                              onRowClick={onRowClick}   // ✅ NEW

                        />
                    )
                }

                {/* ── Filler row ────────────────────────────────── */}
                {showFiller && (
                    <TableRow className="border-0 hover:bg-transparent">
                        <TableCell
                            colSpan={colSpan}
                            style={{ height: fillerHeight }}
                            className="p-0"
                        >
                            <div className="flex items-center justify-center h-full text-xs text-muted-foreground">
                                All {total ?? data.length} records loaded
                            </div>
                        </TableCell>
                    </TableRow>
                )}

                {/* ── Sentinel row ──────────────────────────────── */}
                {!isLoading && onLoadMore && (
                    <TableRow ref={sentinelRef} className="border-0 hover:bg-transparent">
                        <TableCell colSpan={colSpan} className="py-3 text-center">
                            {isFetchingMore && (
                                <div className="flex items-center justify-center gap-2 text-xs text-muted-foreground">
                                    <HugeiconsIcon icon={Loading03Icon} className="animate-spin" />
                                    Loading more…
                                </div>
                            )}
                            {!hasMore && data.length > 0 && (
                                <span className="text-xs text-muted-foreground">
                                    All {total ?? data.length} records loaded
                                </span>
                            )}
                        </TableCell>
                    </TableRow>
                )}
            </TableBody>
        </Table>
    )

    return (
        <div
            className={cn("w-full border rounded-none overflow-hidden", className)}
            style={{ height: containerHeight }}
        >
            <div className="h-full w-full">
                {shouldScroll ? (
                    <ScrollArea
                        className="h-full w-full"
                        style={{ height: containerHeight }}
                    >
                        {tableContent}
                        <ScrollBar orientation="horizontal" />
                    </ScrollArea>
                ) : (
                    <div
                        className="h-full w-full overflow-hidden"
                        style={{ height: containerHeight }}
                    >
                        {tableContent}
                    </div>
                )}
            </div>
        </div>
    )
}