import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { SelectOption } from "./data-table"
import { useEffect, useState } from "react"
import { ArrowDown01Icon, ArrowUp01Icon } from "@hugeicons/core-free-icons"
import { HugeiconsIcon } from "@hugeicons/react"

interface SelectEditableCellProps {
  value: string
  onChange: (value: string) => void
  options: SelectOption[]
  onKeyDown: (e: React.KeyboardEvent) => void
}

export function SelectEditableCell({
  value,
  onChange,
  options,
  onKeyDown,
}: SelectEditableCellProps) {
  const [isOpen, setIsOpen] = useState(false)

  useEffect(() => {
    // Auto open when cell enters edit mode
    setIsOpen(true)
  }, [])

  return (
    <Select
      value={value || ""}
      onValueChange={(val) => {
        onChange(val)
        setIsOpen(false)
      }}
      open={isOpen}
      onOpenChange={setIsOpen}
    >
   <SelectTrigger
  onKeyDown={onKeyDown}
  className="
    h-full w-full
    border-0
    text-xs
    px-2 py-1
    focus:ring-0
    focus:ring-offset-0
    rounded-none
    bg-transparent
    data-[state=open]:bg-muted
    [&_svg]:hidden
    flex items-center justify-between
  "
>
  <SelectValue placeholder="Select..." />

  <HugeiconsIcon
    icon={isOpen ? ArrowUp01Icon : ArrowDown01Icon}
    size={12}
    className="opacity-50 ml-2 flex-shrink-0"
  />
</SelectTrigger>

      <SelectContent
        position="popper"
        align="start"
        sideOffset={6}
        collisionPadding={8}
        className="w-40 z-50"
      >
        {options.map((option) => (
          <SelectItem
            key={option.value}
            value={option.value}
            className="text-xs"
          >
            {option.label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  )
}