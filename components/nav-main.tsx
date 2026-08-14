"use client"

import { type LucideIcon } from "lucide-react"
import Link from "next/link"
import { useIsMobile } from '@/hooks/use-mobile'
import { usePathname, useSelectedLayoutSegment } from 'next/navigation'
import {
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
} from '@/components/ui/header/sidebar'
import { Separator } from '@/components/ui/header/separator'

export function NavMain({
  items,
}: {
  items: {
    title: string
    url: string
    icon: LucideIcon
    segment?: string | null
  }[]
}) {
  const { setOpenMobile } = useSidebar()
  const isMobile = useIsMobile()
  const segment = useSelectedLayoutSegment()
  const pathName = usePathname()

  const handleLinkClick = () => {
    // Close mobile sidebar when a link is clicked
    if (isMobile) {
      setOpenMobile(false)
    }
  }

   // Check if the current path matches the item's URL
  const isActive = (item: { url: string; segment?: string | null }) => {
    if (item.url === "#") return false
    
    // If item has a segment, match against it
    if (item.segment !== undefined) {
      return segment === item.segment
    }
    
    // Fallback: exact URL match
    return pathName === item.url
  }

  return (
      <SidebarMenu className="flex flex-col">
        <Separator orientation="horizontal" className="w-[80%] ml-[7%] my-[4%] invisible" />
        {items.map((item, index) => {
          const active = isActive(item)
          const isLast = index === items.length - 1
          return (
            <SidebarMenuItem key={item.title} className="my-1 flex-1">
              <SidebarMenuButton asChild tooltip={item.title} isActive={active}>
                <Link href={item.url} onClick={handleLinkClick}>
                  <item.icon />
                  <span className="text-base">{item.title}</span>
                </Link>
              </SidebarMenuButton>
              <Separator orientation="horizontal" className={`w-[80%] ml-[7%] my-[4%] ${isLast ? 'invisible' : ''}`} />
            </SidebarMenuItem>
        )})}
      </SidebarMenu>
  )
}
