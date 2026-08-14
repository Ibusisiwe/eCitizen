import * as React from "react"
import { type LucideIcon } from "lucide-react"
import Link from "next/link"
import {
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
} from '@/components/ui/header/sidebar'
import { useIsMobile } from '@/hooks/use-mobile'
import { usePathname } from 'next/navigation'

export function NavSecondary({
  items,
  ...props
}: {
  items: {
    title: string
    url: string
    icon: LucideIcon
  }[]
} & React.ComponentPropsWithoutRef<typeof SidebarMenu>) {
  const { setOpenMobile } = useSidebar()
  const isMobile = useIsMobile()
  const pathname = usePathname()

  const handleLinkClick = () => {
    // Close mobile sidebar when a link is clicked
    if (isMobile) {
      setOpenMobile(false)
    }
  }

  // Check if the current path matches the item's URL
  const isActive = (url: string) => {
    if (url === "#") return false
    // Exact match
    if (pathname === url) return true
    // Check if pathname starts with url (for nested routes)
    if (url !== "/" && pathname.startsWith(url)) return true
    return false
  }

  return (
        <SidebarMenu {...props}>
          {items.map((item) => {
          const active = isActive(item.url)
            return (
            <SidebarMenuItem key={item.title}>
              <SidebarMenuButton asChild isActive={active} size="sm">
                <Link href={item.url} onClick={handleLinkClick}>
                  <item.icon />
                  <span>{item.title}</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
          )})}
        </SidebarMenu>
  )
}
