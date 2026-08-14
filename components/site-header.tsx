"use client"

import { SidebarIcon } from "lucide-react"
import EcitizenIcon from "@/components/ui/shared/icons/ecitizen-icon"
import Link from "next/link"
import { usePathname } from 'next/navigation'
import { useIsMobile } from '@/hooks/use-mobile'
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
} from '@/components/ui/header/breadcrumb'
import { Button } from '@/components/ui/header/button'
import { Separator } from '@/components/ui/header/separator'
import { 
  useSidebar,
  SidebarMenuButton,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem
} from '@/components/ui/header/sidebar'

// Static routes
const staticRoutes: Record<string, string> = {
  "/": "Home",
  "/dashboard": "Home",
  "/dashboard/profile": "My Profile",
  "/dashboard/recent-applications": "Recent Applications",
  "/dashboard/notifications": "Notifications",
}

// Dynamic routes
const dynamicRoutes: Record<string, string> = {
  "/dashboard/policies/help-and-support": "Help & Support",
  "/dashboard/policies/terms-and-conditions": "Terms & Conditions",
  "/dashboard/policies/privacy-policy": "Privacy Policy",
}

// Pattern routes (starts with)
const patternRoutes: Record<string, string> = {
  "/dashboard/applications/passport/": "Passport Application",
  "/dashboard/applications/birth-certificate/": "Birth Certificate Application",
  "/dashboard/applications/police-clearance/": "Police Clearance Certificate Application",
  "/dashboard/applications/theatre/": "Hire of Theatre Equipment",
  "/dashboard/applications/toxicology/": "Toxicology Test Application",
  "/dashboard/recent-applications/": "Recent Applications",
}


export function SiteHeader() {
  const { toggleSidebar } = useSidebar()
  const pathName = usePathname()
  const isMobile = useIsMobile()

   // Get the page name from the route, or fallback to a formatted version
  const getPageName = (): string => {
    // 1. Check static routes first (exact match)
    if (staticRoutes[pathName]) {
      return staticRoutes[pathName]
    }

    // 2. Check dynamic routes
    for (const [route, name] of Object.entries(dynamicRoutes)) {
      if (pathName === route) {
        return name
      }
    }

    // 3. Check pattern routes (starts with)
    for (const [route, name] of Object.entries(patternRoutes)) {
      if (pathName.startsWith(route)) {
        return name
      }
    }

    // 3. Fallback: format the pathname
    const segments = pathName.split("/").filter(Boolean)
    if (segments.length === 0) return "Home"
    
    const lastSegment = segments.at(-1)
    if (!lastSegment) return "Home"
    
    return lastSegment.charAt(0).toUpperCase() + lastSegment.slice(1).replace(/-/g, " ")
  }

  const currentPage = getPageName()

  return (
    <header className="sticky top-0 z-50 flex w-full items-center border-b bg-background">
      <div className="flex h-(--header-height) w-full items-center gap-2 px-4">
        <Button
          className="h-8 w-8"
          variant="ghost"
          size="icon"
          onClick={toggleSidebar}
        >
          <SidebarIcon />
        </Button>
        <Separator orientation="vertical" className="h-4" />
        <SidebarHeader className={`pl-0 ${isMobile ? '' : 'mr-6' }`}>
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton size="lg" asChild>
                <Link href="/dashboard">
                  <div className="flex aspect-square size-8 items-center justify-center rounded-lg bg-sidebar-primary-foreground text-sidebar-primary-foreground">
                    <EcitizenIcon />
                  </div>
                  <div className="grid flex-1 text-left text-sm leading-tight">
                    <span className="font-medium">eCitizen</span>
                  </div>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarHeader>
        <Separator orientation="vertical" className={`h-4 ${isMobile ? '' : 'mr-2' }`} />
        <Breadcrumb className="sm:block">
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbLink href="#">{currentPage}</BreadcrumbLink>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>
      </div>
    </header>
  )
}
