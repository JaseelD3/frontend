import { Input } from "@/components/ui/input"
import { useEffect, useRef } from "react"

interface TextEditableCellProps {
    value: string
    onChange: (value: string) => void
    onKeyDown: (e: React.KeyboardEvent) => void
}

export function TextEditableCell({
    value,
    onChange,
    onKeyDown,
}: TextEditableCellProps) {
    const inputRef = useRef<HTMLInputElement>(null)

    useEffect(() => {
        if (inputRef.current) {
            inputRef.current.focus()
            inputRef.current.select()
        }
    }, [])

    return (
        <Input
            ref={inputRef}
            value={value || ""}
            onChange={(e) => onChange(e.target.value)}
            onKeyDown={onKeyDown}
            className="h-full w-full border-0 text-xs px-2 py-1 focus-visible:ring-0 focus-visible:ring-offset-0 rounded-none bg-transparent"
        />
    )
}