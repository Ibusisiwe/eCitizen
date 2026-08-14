import type { Metadata } from "next"
import { AppSidebar } from "@/components/app-sidebar"
import { ScrollToTop } from "@/components/scroll-to-top"
import { SiteFooter } from "@/components/site-footer"
import { SiteHeader } from "@/components/site-header"
import { SidebarInset, SidebarProvider } from "@/components/ui/header/sidebar"

export const iframeHeight = "800px"

export const description = "A sidebar with a header, and a footer."

export const metadata: Metadata = {
  title: "Dashboard | eCitizen",
  description: "Government of Kenya services simplified",
}

export default function DashboardLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <div className="[--header-height:calc(--spacing(14))]">
      <SidebarProvider className="flex flex-col">
        <SiteHeader />
        <div className="flex flex-1">
          <AppSidebar />
          <SidebarInset>
            <ScrollToTop />
            {children}
          </SidebarInset>
        </div>
      </SidebarProvider>
      <SiteFooter></SiteFooter>
    </div>
  )
}
