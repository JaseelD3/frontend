'use client'

import * as React from 'react'

import { NavMain } from '@/components/common/sidebar/nav-main'
import { NavManagement } from '@/components/common/sidebar/nav-management'
import { NavProjects } from '@/components/common/sidebar/nav-projects'
import { NavUser } from '@/components/common/sidebar/nav-user'
import { NavHeader } from '@/components/common/sidebar/nav-header'
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarRail,
} from '@/components/ui/sidebar'
import { HugeiconsIcon } from '@hugeicons/react'
import {
  LayoutBottomIcon,
  AudioWave01Icon,
  CommandIcon,
  ComputerTerminalIcon,
  RoboticIcon,
  BookOpen02Icon,
  Settings05Icon,
  CropIcon,
  PieChartIcon,
  MapsIcon,
  User02Icon,
  Menu01Icon,
  KeyIcon,
  FolderIcon,
  DashboardCircleIcon,
  ApartmentIcon,
  MicrosoftAdminIcon,
} from '@hugeicons/core-free-icons'
// import { useUserProfile } from "@/hooks/api/auth/user"

// This is sample data.
const data = {
  user: {
    name: 'shadcn',
    email: 'm@example.com',
    avatar: '/avatars/shadcn.jpg',
  },
  teams: [
    {
      name: 'Acme Inc',
      logo: <HugeiconsIcon icon={LayoutBottomIcon} strokeWidth={2} />,
      plan: 'Enterprise',
    },
    {
      name: 'Acme Corp.',
      logo: <HugeiconsIcon icon={AudioWave01Icon} strokeWidth={2} />,
      plan: 'Startup',
    },
    {
      name: 'Evil Corp.',
      logo: <HugeiconsIcon icon={CommandIcon} strokeWidth={2} />,
      plan: 'Free',
    },
  ],
  navMain: [

    {
      title: "Dashboard",
      url: "/app",   // put your real route
      icon: <HugeiconsIcon icon={DashboardCircleIcon} strokeWidth={2} />,
      isActive: true,
    },
    // {
    //   title: 'Models',
    //   url: '#',
    //   icon: <HugeiconsIcon icon={RoboticIcon} strokeWidth={2} />,
    //   items: [
    //     {
    //       title: 'Genesis',
    //       url: '#',
    //     },
    //     {
    //       title: 'Explorer',
    //       url: '#',
    //     },
    //     {
    //       title: 'Quantum',
    //       url: '#',
    //     },
    //   ],
    // },
    // {
    //   title: 'Documentation',
    //   url: '#',
    //   icon: <HugeiconsIcon icon={BookOpen02Icon} strokeWidth={2} />,
    //   items: [
    //     {
    //       title: 'Introduction',
    //       url: '#',
    //     },
    //     {
    //       title: 'Get Started',
    //       url: '#',
    //     },
    //     {
    //       title: 'Tutorials',
    //       url: '#',
    //     },
    //     {
    //       title: 'Changelog',
    //       url: '#',
    //     },
    //   ],
    // },
    // {
    //   title: 'Settings',
    //   url: '#',
    //   icon: <HugeiconsIcon icon={Settings05Icon} strokeWidth={2} />,
    //   items: [
    //     {
    //       title: 'General',
    //       url: '#',
    //     },
    //     {
    //       title: 'Team',
    //       url: '#',
    //     },
    //     {
    //       title: 'Billing',
    //       url: '#',
    //     },
    //     {
    //       title: 'Limits',
    //       url: '#',
    //     },
    //   ],
    // },
  ],
  // projects: [
  //   {
  //     name: 'Design Engineering',
  //     url: '#',
  //     icon: <HugeiconsIcon icon={CropIcon} strokeWidth={2} />,
  //   },
  //   {
  //     name: 'Sales & Marketing',
  //     url: '#',
  //     icon: <HugeiconsIcon icon={PieChartIcon} strokeWidth={2} />,
  //   },
  //   {
  //     name: 'Travel',
  //     url: '#',
  //     icon: <HugeiconsIcon icon={MapsIcon} strokeWidth={2} />,
  //   },
  // ],
}

// Super admin only: Management section — flat list like Projects (add items one by one).
const managementItems = [
  {
    name: 'Admin',
    url: '/app/admins',
    icon: <HugeiconsIcon icon={MicrosoftAdminIcon} strokeWidth={2} />,
  },
  {
    name: 'Users',
    url: '/app/users',
    icon: <HugeiconsIcon icon={User02Icon} strokeWidth={2} />,
  },

  {
    name: 'Organizations',
    url: '/app/organizations',
    icon: <HugeiconsIcon icon={ApartmentIcon} strokeWidth={2} />,
  },

]

export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  // const { me } = useUserProfile()
  // const isSuperAdmin = me?.is_superadmin ?? false

  return (
    <Sidebar collapsible="icon" {...props}>
      <SidebarHeader>
        <NavHeader />
      </SidebarHeader>
      <SidebarContent>
        <NavMain items={data.navMain} />
        {/* {isSuperAdmin && ( */}
        <NavManagement items={managementItems} />
        {/* )} */}
        {/* <NavProjects projects={data.projects} /> */}
      </SidebarContent>
      <SidebarFooter>
        <NavUser />
      </SidebarFooter>
      <SidebarRail />
    </Sidebar>
  )
}
