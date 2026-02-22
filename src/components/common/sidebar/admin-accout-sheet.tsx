/**
 * Admin Account Details Sheet
 * Centered profile layout
 */

import { SideSheet } from '@/components/common/side-sheet'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import type { AuthUser } from '@/types/auth'

interface Props {
  open: boolean
  onOpenChange: (open: boolean) => void
  user: AuthUser | null
}

export function AdminAccountSheet({ open, onOpenChange, user }: Props) {
  if (!user) return null

  const displayName = user.full_name || 'Admin'
  const avatarSrc = user.avatar || ''

  const initials = displayName
    .split(' ')
    .map((n) => n[0])
    .join('')
    .toUpperCase()

  return (
    <SideSheet
      open={open}
      onOpenChange={onOpenChange}
      title="Account Details"
      description="Admin profile information"
      showFooterActions={false}
      maxWidth="sm:max-w-md"
    >
      <div className="flex flex-col items-center text-center gap-4">

        {/* Avatar */}
        <Avatar className="h-20 w-20 rounded-xl shrink-0">
          <AvatarImage
            src={avatarSrc || undefined}
            alt={displayName}
            className="object-cover"
            referrerPolicy="no-referrer"
          />
          <AvatarFallback className="text-lg">
            {initials}
          </AvatarFallback>
        </Avatar>

        {/* Name */}
        <div className="space-y-1">
          <p className="text-lg font-semibold">{displayName}</p>
          <p className="text-sm text-muted-foreground">
            {user.email}
          </p>
        </div>

        {/* Divider */}
        <div className="w-full border-t my-2" />

        {/* Details */}
        <div className="w-full space-y-3 text-sm text-left">

          <div className="flex justify-between">
            <span className="text-muted-foreground">Phone</span>
            <span>{user.phone ?? '—'}</span>
          </div>

          <div className="flex justify-between">
            <span className="text-muted-foreground">Language</span>
            <span>{user.language}</span>
          </div>

       

        </div>

      </div>
    </SideSheet>
  )
}