  /**
   * NavUser Component
   * Added Account + Sessions + Logout
   */

  import { useEffect, useState } from 'react'

  import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
  import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
  } from '@/components/ui/dropdown-menu'
  import {
    SidebarMenu,
    SidebarMenuButton,
    SidebarMenuItem,
    useSidebar,
  } from '@/components/ui/sidebar'

  import { HugeiconsIcon } from '@hugeicons/react'
  import {
    UnfoldMoreIcon,
    LogoutIcon,
    UserIcon,
    ComputerIcon,
  } from '@hugeicons/core-free-icons'

  import { useUserProfileQuery } from '@/hooks/api/user'
  import { logout } from '@/api/auth'
  import { toast } from 'sonner'
import { AdminAccountSheet } from './admin-accout-sheet'


  export function NavUser() {
    const { isMobile } = useSidebar()
    const { me, isLoading } = useUserProfileQuery(true)

    const [openAccount, setOpenAccount] = useState(false)




    const handleLogout = async () => {
      try {
        await logout()
        window.dispatchEvent(new CustomEvent('auth:logout'))
        toast.success('Logged out successfully')
      } catch (err: any) {
        toast.error(err?.message ?? 'Logout failed')
      }
    }

    if (isLoading || !me) {
      return (
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton size="lg">Loading...</SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      )
    }
    const displayName = me.full_name || 'Admin'
    const displayEmail = me.email || ''
    const avatarSrc = me.avatar || ''
    const initials = displayName
      .split(' ')
      .map((n) => n[0])
      .join('')
      .toUpperCase()
  console.log('NavUser (real):', { avatarSrc, me }) // add this
  console.log("nsdjkkjfhjsdhjksdf")

    return (
      <>
        <SidebarMenu>
          <SidebarMenuItem>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <SidebarMenuButton size="lg">
                  <Avatar className="h-8 w-8 rounded-lg shrink-0 overflow-hidden">
                    {avatarSrc ? (
                      <img
                        src={avatarSrc}
                        alt={displayName}
                        className="w-full h-full object-cover"
                        referrerPolicy="no-referrer"
                      />
                    ) : (
                      <AvatarFallback>{initials}</AvatarFallback>
                    )}
                  </Avatar>

                  <div className="grid flex-1 text-start text-sm leading-tight">
                    <span className="truncate font-medium">
                      {displayName}
                    </span>
                    <span className="truncate text-xs">
                      {displayEmail}
                    </span>
                  </div>

                  <HugeiconsIcon
                    icon={UnfoldMoreIcon}
                    strokeWidth={2}
                    className="ms-auto size-4"
                  />
                </SidebarMenuButton>
              </DropdownMenuTrigger>

              <DropdownMenuContent
                className="w-(--radix-dropdown-menu-trigger-width) min-w-56 rounded-lg"
                side={isMobile ? 'bottom' : 'right'}
                align="end"
                sideOffset={4}
              >
                <DropdownMenuLabel className="p-0 font-normal">
                  <div className="flex items-center gap-2 px-1 py-1.5 text-start text-sm">
                    <Avatar className="h-8 w-8 rounded-lg">
                      <AvatarImage
                        src={avatarSrc || undefined}
                        alt={displayName}
                        referrerPolicy="no-referrer"
                      />                    <AvatarFallback>{initials}</AvatarFallback>
                    </Avatar>
                    <div className="grid flex-1">
                      <span className="truncate font-medium">
                        {displayName}
                      </span>
                      <span className="truncate text-xs">
                        {displayEmail}
                      </span>
                    </div>
                  </div>
                </DropdownMenuLabel>

                <DropdownMenuSeparator />

                {/* ACCOUNT */}
                <DropdownMenuItem onClick={() => setOpenAccount(true)}>
                  <HugeiconsIcon icon={UserIcon} strokeWidth={2} />
                  Account
                </DropdownMenuItem>

                {/* SESSIONS PLACEHOLDER */}
                <DropdownMenuItem
                  onClick={() => toast.info('Sessions page coming soon')}
                >
                  <HugeiconsIcon icon={ComputerIcon} strokeWidth={2} />
                  Sessions
                </DropdownMenuItem>

                <DropdownMenuSeparator />

                {/* LOGOUT */}
                <DropdownMenuItem onClick={handleLogout}>
                  <HugeiconsIcon icon={LogoutIcon} strokeWidth={2} />
                  Log out
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </SidebarMenuItem>
        </SidebarMenu>

        {/* ACCOUNT SHEET */}
        <AdminAccountSheet
          open={openAccount}
          onOpenChange={setOpenAccount}
          user={me}
        />
      </>
    )
  }