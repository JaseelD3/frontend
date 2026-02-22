/**
 * SideSheet
 * Fixed header + scrollable body + fixed footer
 * Mobile responsive
 */

import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Button } from "@/components/ui/button"
import type { ReactNode } from "react"

interface SideSheetProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  title: ReactNode
  description?: ReactNode
  showFooterActions?: boolean
  onSubmit?: () => void
  submitting?: boolean
  children: ReactNode
  maxWidth?: string
}

export function SideSheet({
  open,
  onOpenChange,
  title,
  description,
  showFooterActions = true,
  onSubmit,
  submitting = false,
  children,
  maxWidth = "sm:max-w-md",
}: SideSheetProps) {
  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent
        side="right"
        className={`flex flex-col h-full p-0  ${maxWidth}`}
      >
        {/* HEADER (fixed height) */}
        <SheetHeader className="shrink-0 border-b px-6 pt-4 pb-3">
          <SheetTitle>{title}</SheetTitle>
          {description && (
            <SheetDescription>{description}</SheetDescription>
          )}
        </SheetHeader>

        {/* BODY (scrollable) */}
        <div className="flex-1 overflow-hidden">
          <ScrollArea className="h-full ">
            <div className="px-6 py-4 ">{children}</div>
          </ScrollArea>
        </div>

        {/* FOOTER (fixed height) */}
        {showFooterActions && (
          <div className="shrink-0 border-t px-4 sm:px-6 py-3 sm:py-4 bg-background">
            <div className="flex flex-col-reverse sm:flex-row sm:justify-end gap-2">
              <Button
                variant="outline"
                onClick={() => onOpenChange(false)}
                className="w-full sm:w-auto"
              >
                Cancel
              </Button>

              <Button
                onClick={onSubmit}
                disabled={submitting}
                className="w-full sm:w-auto"
              >
                {submitting ? "Saving..." : "Save"}
              </Button>
            </div>
          </div>
        )}
      </SheetContent>
    </Sheet>
  )
}