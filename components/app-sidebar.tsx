"use client"

import { authClient } from '@/lib/auth/client'
import type { Session } from '@/lib/auth/types'
import * as React from "react"
import Link from "next/link"
import {
  House,
  UserRoundArrowLeft,
  BellDot,
  Timeline,
  BadgeQuestionMark,
  HatGlasses,
  Handshake,
  LogOut,
  User,
} from "lucide-react"
import EcitizenIcon from "@/components/ui/shared/icons/ecitizen-icon"
import { NavMain } from '@/components/nav-main'
import { NavSecondary } from '@/components/nav-secondary'
import { NavUser } from '@/components/nav-user'
import { useIsMobile } from '@/hooks/use-mobile'
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
} from '@/components/ui/header/sidebar'

const data = {
  // user: {
  //   name: "shadcn",
  //   email: "m@example.com",
  //   icon: User,
  // },
  navMain: [
    {
      title: "Home",
      url: "/dashboard",
      icon: House,
      segment: null,
    },
    {
      title: "My Profile",
      url: "/dashboard/profile",
      icon: UserRoundArrowLeft,
      segment: "profile"
    },
    {
      title: "Notifications",
      url: "/dashboard/notifications",
      icon: BellDot,
      segment: "notifications",
    },
    {
      title: "Recent Applications",
      url: "/dashboard/recent-applications",
      icon: Timeline,
      segment: "recent-applications",
    },
  ],
  navSecondary: [
    {
      title: "Help & Support",
      url: "/dashboard/policies/help-and-support",
      icon: BadgeQuestionMark,
    },
    {
      title: "Terms & Conditions",
      url: "/dashboard/policies/terms-and-conditions",
      icon: Handshake,
    },
    {
      title: "Privacy Policy",
      url: "/dashboard/policies/privacy-policy",
      icon: HatGlasses,
    },
    {
      title: "Log out",
      url: "/api/logout",
      icon: LogOut,
    },
  ],
}

export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  // const { data: session } = await authClient.getSession();
  const [session, setSession] = React.useState<Session | null>(null)
  const [loading, setLoading] = React.useState(true)

  React.useEffect(() => {
    authClient.getSession().then((result) => {
      if (result.data?.session && result.data?.user) {
        setSession(result.data);
      }
      setLoading(false);
    }).catch(() => {
      setLoading(false)
    })
  }, []);

  const userData = React.useMemo(() => {
    // If session exists, use real user data
    if (session?.user) {
      return {
        name: session.user.name || 'User',
        email: session.user.email || 'user@example.com',
        icon: User,
      }
    }
    // Fallback/loading state
    return {
      name: "Loading...",
      email: "Loading...",
      icon: User,
    }
  }, [session])

  const isMobile = useIsMobile()
  const { setOpenMobile } = useSidebar()

  const handleLinkClick = () => {
    // Close mobile sidebar when a link is clicked
    if (isMobile) {
      setOpenMobile(false)
    }
  }

  return (
    <Sidebar
      className="top-(--header-height) h-[calc(100svh-var(--header-height))]!"
      {...props}
    >
      {isMobile && (<SidebarHeader>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton size="lg" asChild>
              <Link href="/dashboard" onClick={handleLinkClick}>
                <div className="flex aspect-square size-8 items-center justify-center rounded-lg bg-sidebar-primary-foreground text-sidebar-primary-foreground">
                  <EcitizenIcon />
                </div>
                <div className="grid flex-1 text-left text-sm leading-tight">
                  <span className="truncate font-medium">eCitizen</span>
                </div>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>)}
      <SidebarContent>
        <NavMain items={data.navMain}/>
        <NavSecondary items={data.navSecondary} className="mt-auto" />
      </SidebarContent>
      <SidebarFooter className="max-w-48">
        <NavUser user={userData} />
      </SidebarFooter>
    </Sidebar>
  )
}
