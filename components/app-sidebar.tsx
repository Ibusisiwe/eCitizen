"use client"

import {
  BadgeQuestionMark,
  BellDot,
  Handshake,
  HatGlasses,
  House,
  LogOut,
  Timeline,
  User,
  UserRoundArrowLeft,
} from "lucide-react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import * as React from "react"
import { NavMain } from "@/components/nav-main"
import { NavSecondary } from "@/components/nav-secondary"
import { NavUser } from "@/components/nav-user"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
} from "@/components/ui/header/sidebar"
import EcitizenIcon from "@/components/ui/shared/icons/ecitizen-icon"
import { useIsMobile } from "@/hooks/use-mobile"
import { authClient } from "@/lib/auth/client"
import type { Session } from "@/lib/auth/types"

const data = {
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
      segment: "profile",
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
    // REMOVED: Logout from here - it will be rendered separately
  ],
}

export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  const router = useRouter()
  const [session, setSession] = React.useState<Session | null>(null)
  const [loading, setLoading] = React.useState(true)
  const [isLoggingOut, setIsLoggingOut] = React.useState(false)

  React.useEffect(() => {
    authClient
      .getSession()
      .then((result) => {
        if (result.data?.session && result.data?.user) {
          setSession(result.data)
        }
        setLoading(false)
      })
      .catch(() => {
        setLoading(false)
      })
  }, [])

  const userData = React.useMemo(() => {
    if (session?.user) {
      return {
        name: session.user.name || "User",
        email: session.user.email || "user@example.com",
        icon: User,
      }
    }
    return {
      name: "Loading...",
      email: "Loading...",
      icon: User,
    }
  }, [session])

  const isMobile = useIsMobile()
  const { setOpenMobile } = useSidebar()

  const handleLinkClick = () => {
    if (isMobile) {
      setOpenMobile(false)
    }
  }

  const handleLogout = async () => {
    setIsLoggingOut(true)
    try {
      // Use POST method
      await fetch('/api/logout', { method: 'POST' })
      router.push('/auth/login')
    } catch (error) {
      console.error('Logout failed:', error)
      setIsLoggingOut(false)
    }
  }

  return (
    <Sidebar className="top-(--header-height) h-[calc(100svh-var(--header-height))]!" {...props}>
      {isMobile && (
        <SidebarHeader>
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton size="lg" asChild>
                <Link href="/dashboard" onClick={handleLinkClick}>
                  <div className="bg-sidebar-primary-foreground text-sidebar-primary-foreground flex aspect-square size-8 items-center justify-center rounded-lg">
                    <EcitizenIcon />
                  </div>
                  <div className="grid flex-1 text-left text-sm leading-tight">
                    <span className="truncate font-medium">eCitizen</span>
                  </div>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarHeader>
      )}
      <SidebarContent>
        <NavMain items={data.navMain} />
        
        {/* Render secondary items */}
        <NavSecondary items={data.navSecondary} className="mt-auto" />
        
        {/* Render logout as a button */}
        <div className="">
          <button
            onClick={handleLogout}
            disabled={isLoggingOut}
            className="flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm text-primary transition-colors hover:bg-muted-foreground/50"
          >
            <LogOut className="size-4" />
            <span>{isLoggingOut ? "Logging out..." : "Log out"}</span>
          </button>
        </div>
      </SidebarContent>
      <SidebarFooter className="max-w-48">
        <NavUser user={userData} />
      </SidebarFooter>
    </Sidebar>
  )
}