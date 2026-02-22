import { useState, useEffect } from "react"
import { Calendar } from "@/components/ui/calendar"
import {
    Popover,
    PopoverContent,
    PopoverTrigger,
} from "@/components/ui/popover"
import { Button } from "@/components/ui/button"
import { format } from "date-fns"
import { HugeiconsIcon } from "@hugeicons/react"
import { Calendar02Icon } from "@hugeicons/core-free-icons"

interface DateEditableCellProps {
    value: string | Date
    onChange: (value: string) => void
}

export function DateEditableCell({ value, onChange }: DateEditableCellProps) {
    const [isOpen, setIsOpen] = useState(false)
    const [date, setDate] = useState<Date | undefined>(
        value ? new Date(value) : undefined
    )

    useEffect(() => {
        // Auto-open the popover when editing starts
        setIsOpen(true)
    }, [])

    const handleDateSelect = (selectedDate: Date | undefined) => {
        if (selectedDate) {
            setDate(selectedDate)
            onChange(format(selectedDate, "yyyy-MM-dd"))
            setIsOpen(false)
        }
    }

    return (
        <Popover open={isOpen} onOpenChange={setIsOpen}>
            <PopoverTrigger asChild>
                <Button
                    variant="ghost"
                    className="h-full w-full justify-start text-left font-normal border-0 text-xs px-2 py-1 hover:bg-transparent rounded-none"
                >
                    <HugeiconsIcon icon={Calendar02Icon} className="mr-2 h-3 w-3" />
                    {date ? format(date, "MMM dd, yyyy") : "Pick a date"}
                </Button>
            </PopoverTrigger>
            <PopoverContent className="w-auto p-0" side="bottom" align="end">
                <Calendar
                    mode="single"
                    selected={date}
                    onSelect={handleDateSelect}
                    initialFocus
                />
            </PopoverContent>
        </Popover>
    )
}