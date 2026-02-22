import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { PlusSignIcon } from "@hugeicons/core-free-icons"
import { HugeiconsIcon } from "@hugeicons/react"
import { useNavigate } from "@tanstack/react-router"

interface CreateButtonProps {
  label?: string
  icon?: React.ReactNode
  to?: string
  onClick?: () => void
  openSheet?: () => void        // ⭐ new prop
  variant?: "default" | "secondary" | "outline" | "ghost" | "destructive"
  size?: "sm" | "lg" | "default" | "icon"
  className?: string
  disabled?: boolean
  permission?: boolean
}

export function CreateButton({
  label = "Create",
  icon,
  to,
  onClick,
  openSheet,
  variant = "default",
  size = "default",
  className,
  disabled,
  permission = true,
}: CreateButtonProps) {
  const navigate = useNavigate()

  const handleClick = () => {
    if (!permission) return

    if (openSheet) openSheet()       // ⭐ open sheet first
    else if (onClick) onClick()
    else if (to) navigate({ to })
  }

  if (!permission) return null

  return (
    <Button
      variant={variant}
      size={size}
      onClick={handleClick}
      disabled={disabled}
      className={cn("gap-2", className)}
    >
      {icon ?? <HugeiconsIcon icon={PlusSignIcon} />}
      {label}
    </Button>
  )
}